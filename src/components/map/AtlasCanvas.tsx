import type { Layer } from "@deck.gl/core";
import { MapLibreOverlay } from "@deck.gl/maplibre";
import { Minus, Plus } from "lucide-react";
import { Map as MapLibreMap, setWorkerUrl } from "maplibre-gl";
import maplibreWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildEditorialBasemapStyle } from "@/components/map/basemapStyle";
import {
  buildAtlasLayers,
  buildFlowPulseLayer,
  type StateLabelItem,
} from "@/components/map/layerBuilders";
import { buildSymbolAtlas } from "@/components/map/symbolAtlas";
import { ECONOMIC_NODES } from "@/data/nodes";
import { stateMacroByCode } from "@/data/stateMacroMetrics";
import { STATE_PROFILES } from "@/data/states";
import { STORIES } from "@/data/stories";
import {
  BOUNDARY_SOURCE_CONFIG,
  type LoadedBoundaries,
  loadBoundaryFeatures,
  loadDistrictFeatures,
} from "@/lib/boundaryConfig";
import { nodeById, type SelectedEntity } from "@/lib/graphIndex";
import { INDIA_DEFAULT_CAMERA, useAtlasStore } from "@/lib/store";

// MapLibre v6 cannot discover its worker after Vite bundles the library.
setWorkerUrl(maplibreWorkerUrl);

/** Short, source-backed telemetry shown beside the cursor on hover. */
function getTelemetryLines(entity: SelectedEntity): string[] {
  if (entity.kind === "state") {
    const profile = STATE_PROFILES[entity.id];
    const macro = stateMacroByCode.get(entity.id);
    const lines: string[] = [];
    if (profile?.gdpSharePct) lines.push(`GSDP share ${profile.gdpSharePct.toFixed(1)}%`);
    if (macro) {
      lines.push(`Density ${macro.population_density_sqkm}/km²`);
      lines.push(`Urban ${macro.urbanization_pct.toFixed(1)}%`);
      lines.push(`Connectivity 2030 ${macro.connectivity_2030}`);
    }
    return lines.slice(0, 4);
  }
  if (entity.kind === "node") {
    const node = nodeById.get(entity.id);
    if (!node) return [];
    return [
      `${node.pillar} · ${node.stateCode}`,
      `Rank weight ${node.metrics.rankWeight}`,
      node.metrics.capacityLabel,
    ].filter((value): value is string => Boolean(value));
  }
  return [];
}

export function AtlasCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const overlayRef = useRef<MapLibreOverlay | null>(null);
  const staticLayersRef = useRef<Layer[]>([]);
  const [boundaries, setBoundaries] = useState<LoadedBoundaries | null>(null);
  const districtsRequestedRef = useRef(false);
  const [cursorTooltip, setCursorTooltip] = useState<{
    x: number;
    y: number;
    label: string;
    lines: string[];
  } | null>(null);

  const theme = useAtlasStore((s) => s.theme);
  const basemapMode = useAtlasStore((s) => s.basemapMode);
  const lens = useAtlasStore((s) => s.lens);
  const prevBasemapKeyRef = useRef(`${theme}:${basemapMode}`);
  const perspective = useAtlasStore((s) => s.perspective);
  const layers = useAtlasStore((s) => s.layers);
  const sectorFilter = useAtlasStore((s) => s.sectorFilter);
  const eduSubFilter = useAtlasStore((s) => s.eduSubFilter);
  const tourismSubFilter = useAtlasStore((s) => s.tourismSubFilter);
  const stateShading = useAtlasStore((s) => s.stateShading);
  const viewportZoom = useAtlasStore((s) => s.viewportZoom);
  const timelineEnabled = useAtlasStore((s) => s.timelineEnabled);
  const timelineYear = useAtlasStore((s) => s.timelineYear);
  const showCatalystHalos = useAtlasStore((s) => s.showCatalystHalos);
  const showModeledFlows = useAtlasStore((s) => s.showModeledFlows);
  const showAllTiers = useAtlasStore((s) => s.showAllTiers);
  const flowMode = useAtlasStore((s) => s.flowMode);
  const flowScope = useAtlasStore((s) => s.flowScope);
  const flowDomain = useAtlasStore((s) => s.flowDomain);
  const flowTopN = useAtlasStore((s) => s.flowTopN);
  const selected = useAtlasStore((s) => s.selected);
  const hovered = useAtlasStore((s) => s.hovered);
  const schematicHoveredNodeId = useAtlasStore((s) => s.schematicHoveredNodeId);
  const activeStoryId = useAtlasStore((s) => s.activeStoryId);
  const activeChapterIndex = useAtlasStore((s) => s.activeChapterIndex);
  const cameraTarget = useAtlasStore((s) => s.cameraTarget);
  const setBasemapMode = useAtlasStore((s) => s.setBasemapMode);
  const setShowAllTiers = useAtlasStore((s) => s.setShowAllTiers);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const setHovered = useAtlasStore((s) => s.setHovered);
  const setViewportZoom = useAtlasStore((s) => s.setViewportZoom);
  const setCamera = useAtlasStore((s) => s.setCamera);

  const symbolAtlas = useMemo(() => buildSymbolAtlas(theme), [theme]);

  const activeChapter = useMemo(() => {
    if (perspective !== "stories") return null;
    const story = STORIES.find((st) => st.id === activeStoryId) ?? STORIES[0];
    return story?.chapters[activeChapterIndex] ?? story?.chapters[0] ?? null;
  }, [perspective, activeStoryId, activeChapterIndex]);

  const storyHighlightSets = useMemo(() => {
    if (!activeChapter) return null;
    return {
      nodes: new Set(activeChapter.highlightNodeIds),
      flows: new Set(activeChapter.highlightFlowIds),
      corridors: new Set(activeChapter.highlightCorridorIds),
    };
  }, [activeChapter]);

  const stateLabels = useMemo<StateLabelItem[]>(() => {
    if (!boundaries) return [];
    return boundaries.stateLabels.features
      .filter((f) => f.geometry.type === "Point")
      .map((f) => ({
        name: String(f.properties?.name ?? ""),
        code: String(f.properties?.code ?? ""),
        coordinates: (f.geometry as GeoJSON.Point).coordinates as [number, number],
      }));
  }, [boundaries]);

  useEffect(() => {
    let cancelled = false;
    loadBoundaryFeatures()
      .then((data) => {
        if (!cancelled) setBoundaries(data);
      })
      .catch((err) => {
        console.error("Boundary load error:", err);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Lazy-load the 1.5 MB district layer on first arrival at regional zoom
  // (the only zoom at which district borders render). Keeps it off the
  // initial national-view load path entirely.
  useEffect(() => {
    if (!boundaries || viewportZoom < 5.25) return;
    if (boundaries.indiaDistricts.features.length > 0 || districtsRequestedRef.current) return;
    districtsRequestedRef.current = true;
    let cancelled = false;
    loadDistrictFeatures().then((fc) => {
      if (!cancelled && fc.features.length > 0) {
        setBoundaries((prev) => (prev ? { ...prev, indiaDistricts: fc } : prev));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [boundaries, viewportZoom]);

  // Initialize MapLibre + Deck.gl MapLibreOverlay
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new MapLibreMap({
      container: containerRef.current,
      style: buildEditorialBasemapStyle(theme, basemapMode),
      center: [INDIA_DEFAULT_CAMERA.lng, INDIA_DEFAULT_CAMERA.lat],
      zoom: INDIA_DEFAULT_CAMERA.zoom,
      pitch: INDIA_DEFAULT_CAMERA.pitch,
      bearing: INDIA_DEFAULT_CAMERA.bearing,
      minZoom: 3.3,
      maxZoom: 12.5,
      maxBounds: [
        [56, 2],
        [106, 42],
      ],
      attributionControl: {
        compact: true,
        customAttribution: BOUNDARY_SOURCE_CONFIG.attribution,
      },
    });

    const overlay = new MapLibreOverlay({
      interleaved: false,
      layers: [],
    });
    map.addControl(overlay);

    map.on("zoom", () => {
      setViewportZoom(Number(map.getZoom().toFixed(2)));
    });

    const recordCamera = () => {
      const center = map.getCenter();
      setCamera({
        lng: Number(center.lng.toFixed(2)),
        lat: Number(center.lat.toFixed(2)),
        zoom: Number(map.getZoom().toFixed(2)),
        bearing: Number(map.getBearing().toFixed(2)),
        pitch: Number(map.getPitch().toFixed(2)),
      });
    };
    map.on("moveend", recordCamera);

    map.on("click", (e) => {
      const picked = overlay.pickObject({ x: e.point.x, y: e.point.y, radius: 4 });
      if (!picked?.object) {
        useAtlasStore.getState().setSelected(null);
      }
    });

    mapRef.current = map;
    overlayRef.current = overlay;

    return () => {
      map.off("moveend", recordCamera);
      map.remove();
      mapRef.current = null;
      overlayRef.current = null;
    };
  }, []);

  // Switch ocean background / ArcGIS raster basemap when theme or basemapMode changes
  useEffect(() => {
    const map = mapRef.current;
    const key = `${theme}:${basemapMode}`;
    if (!map || prevBasemapKeyRef.current === key) return;
    prevBasemapKeyRef.current = key;
    map.setStyle(buildEditorialBasemapStyle(theme, basemapMode));
  }, [theme, basemapMode]);

  // Synchronize Deck.gl base + economic layers
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const builtLayers = buildAtlasLayers({
      theme,
      basemapMode,
      lens,
      layers,
      sectorFilter,
      eduSubFilter,
      tourismSubFilter,
      stateShading,
      flowMode,
      flowScope,
      flowDomain,
      flowTopN,
      viewportZoom,
      timelineEnabled,
      timelineYear,
      showCatalystHalos,
      showModeledFlows,
      showAllTiers,
      selected,
      hovered,
      schematicHoveredNodeId,
      boundaries,
      stateLabels,
      storyHighlightNodeIds: storyHighlightSets?.nodes,
      storyHighlightFlowIds: storyHighlightSets?.flows,
      storyHighlightCorridorIds: storyHighlightSets?.corridors,
      symbolAtlas,
      onSelect: (entity) => setSelected(entity),
      onHover: (entity, info) => {
        setHovered(entity);
        if (entity) {
          setCursorTooltip({
            x: info.x,
            y: info.y,
            label: info.label ?? "",
            lines: getTelemetryLines(entity),
          });
        } else {
          setCursorTooltip(null);
        }
      },
    });

    staticLayersRef.current = builtLayers;
    overlay.setProps({ layers: builtLayers });
  }, [
    theme,
    basemapMode,
    lens,
    layers,
    sectorFilter,
    eduSubFilter,
    tourismSubFilter,
    stateShading,
    flowMode,
    flowScope,
    flowDomain,
    flowTopN,
    viewportZoom,
    timelineEnabled,
    timelineYear,
    showCatalystHalos,
    showModeledFlows,
    showAllTiers,
    selected,
    hovered,
    schematicHoveredNodeId,
    boundaries,
    stateLabels,
    storyHighlightSets,
    symbolAtlas,
    setSelected,
    setHovered,
  ]);

  // Optional directional flow pulse loop (only runs when flowMode === "pulse")
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay || flowMode !== "pulse") {
      overlay?.setProps({ layers: staticLayersRef.current });
      return;
    }

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const phase = ((now - start) / 4800) % 1;
      const pulseLayer = buildFlowPulseLayer(
        {
          theme,
          layers,
          sectorFilter,
          showModeledFlows,
          flowMode,
          flowScope,
          flowDomain,
          flowTopN,
          viewportZoom,
          showAllTiers,
          selected,
          hovered,
          storyHighlightFlowIds: storyHighlightSets?.flows,
        },
        phase,
      );
      overlay.setProps({ layers: [...staticLayersRef.current, pulseLayer] });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    flowMode,
    flowScope,
    flowDomain,
    flowTopN,
    theme,
    layers,
    sectorFilter,
    showModeledFlows,
    showAllTiers,
    viewportZoom,
    selected,
    hovered,
    storyHighlightSets,
  ]);

  // Smooth flyTo camera transitions
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !cameraTarget) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    map.flyTo({
      center: [cameraTarget.lng, cameraTarget.lat],
      zoom: cameraTarget.zoom,
      pitch: cameraTarget.pitch ?? map.getPitch(),
      bearing: cameraTarget.bearing ?? 0,
      duration: reduced ? 0 : 950,
      essential: true,
    });
  }, [cameraTarget]);

  // Project story map annotations
  const [annotationPixels, setAnnotationPixels] = useState<
    Array<{ label: string; detail: string; accent: string; x: number; y: number }>
  >([]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !activeChapter || activeChapter.annotations.length === 0) {
      setAnnotationPixels([]);
      return;
    }

    const updatePositions = () => {
      const next = activeChapter.annotations.map((ann) => {
        const pt = map.project([ann.lng, ann.lat]);
        return {
          label: ann.label,
          detail: ann.detail,
          accent: ann.accent,
          x: pt.x,
          y: pt.y,
        };
      });
      setAnnotationPixels(next);
    };

    updatePositions();
    map.on("move", updatePositions);
    map.on("zoom", updatePositions);
    return () => {
      map.off("move", updatePositions);
      map.off("zoom", updatePositions);
    };
  }, [activeChapter]);

  return (
    <div className="relative h-full w-full select-none">
      <section
        ref={containerRef}
        className="h-full w-full"
        style={{ cursor: hovered ? "pointer" : "grab" }}
        aria-label="Interactive economic flow map of India"
      />

      {perspective === "stories" &&
        annotationPixels.map((ann) => (
          <div
            key={`${ann.label}-${ann.detail}`}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full pb-2"
            style={{ left: ann.x, top: ann.y }}
          >
            <div className="editorial-panel rounded px-2.5 py-1.5 text-left">
              <div className="text-[11px] font-semibold tracking-tight text-[var(--text-primary)]">
                {ann.label}
              </div>
              <div className="text-[10px] text-[var(--text-muted)]">{ann.detail}</div>
            </div>
          </div>
        ))}

      {perspective === "atlas" && (
        <div className="pointer-events-none fixed top-20 left-3 z-20 hidden flex-col gap-1.5 sm:top-16 sm:left-4 md:flex">
          {/* Quick 1-click Basemap Switch */}
          <fieldset
            className="editorial-panel pointer-events-auto inline-flex items-center rounded-full p-0.5"
            aria-label="Basemap style"
          >
            {(
              [
                ["editorial", "Map"],
                ["topo", "Topo"],
                ["satellite", "Sat"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setBasemapMode(mode)}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                  basemapMode === mode
                    ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
                title={`Switch to ${label} basemap`}
              >
                {label}
              </button>
            ))}
          </fieldset>

          {/* Zoom + Node Tier Control */}
          <div className="editorial-panel pointer-events-auto inline-flex w-fit items-center gap-0.5 rounded-full px-1 py-0.5">
            <button
              type="button"
              onClick={() => mapRef.current?.zoomOut({ duration: 240 })}
              className="rounded-full p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              aria-label="Zoom out"
              title="Zoom out"
            >
              <Minus className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => mapRef.current?.zoomIn({ duration: 240 })}
              className="rounded-full p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              aria-label="Zoom in"
              title="Zoom in"
            >
              <Plus className="h-3 w-3" />
            </button>
            <span className="h-3.5 w-px bg-[var(--border-hairline)]" />
            <button
              type="button"
              onClick={() => setShowAllTiers(!showAllTiers)}
              className={`font-mono-tabular rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${
                showAllTiers
                  ? "bg-[var(--pillar-industry)] text-white"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
              title={
                showAllTiers
                  ? `Showing all ${ECONOMIC_NODES.length} hubs at every zoom level (click for Auto-zoom tiers)`
                  : `Auto-hiding secondary hubs at national zoom (click to show all ${ECONOMIC_NODES.length} hubs)`
              }
            >
              {showAllTiers
                ? "All Hubs"
                : viewportZoom < 5.15
                  ? "Tier 1 · +Zoom"
                  : viewportZoom < 7.2
                    ? "Tier 1–2"
                    : "All Tiers"}
            </button>
          </div>
        </div>
      )}

      {cursorTooltip && (
        <div
          className="pointer-events-none fixed z-30 max-w-[240px] rounded border border-[var(--border-panel)] bg-[var(--bg-panel-solid)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] shadow-sm"
          style={{
            left: Math.min(cursorTooltip.x + 14, window.innerWidth - 260),
            top: Math.max(cursorTooltip.y - 32, 12),
          }}
        >
          {cursorTooltip.label && (
            <div className="font-semibold text-[var(--text-primary)]">{cursorTooltip.label}</div>
          )}
          {(cursorTooltip.lines?.length ?? 0) > 0 && (
            <div className="font-mono-tabular mt-0.5 space-y-0.5 text-[10px] text-[var(--text-secondary)]">
              {(cursorTooltip.lines ?? []).map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
