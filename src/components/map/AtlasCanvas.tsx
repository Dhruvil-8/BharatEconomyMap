import type { Layer } from "@deck.gl/core";
import { MapLibreOverlay } from "@deck.gl/maplibre";
import { Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildEditorialBasemapStyle } from "@/components/map/basemapStyle";
import {
  buildAtlasLayers,
  buildFlowPulseLayer,
  type StateLabelItem,
} from "@/components/map/layerBuilders";
import { buildSymbolAtlas } from "@/components/map/symbolAtlas";
import { STORIES } from "@/data/stories";
import {
  BOUNDARY_SOURCE_CONFIG,
  type LoadedBoundaries,
  loadBoundaryFeatures,
} from "@/lib/boundaryConfig";
import { getBriefBundle } from "@/lib/graphIndex";
import { INDIA_DEFAULT_CAMERA, useAtlasStore } from "@/lib/store";

export function AtlasCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const overlayRef = useRef<MapLibreOverlay | null>(null);
  const staticLayersRef = useRef<Layer[]>([]);
  const [boundaries, setBoundaries] = useState<LoadedBoundaries | null>(null);
  const [cursorTooltip, setCursorTooltip] = useState<{
    x: number;
    y: number;
    label: string;
  } | null>(null);

  const theme = useAtlasStore((s) => s.theme);
  const prevThemeRef = useRef(theme);
  const perspective = useAtlasStore((s) => s.perspective);
  const layers = useAtlasStore((s) => s.layers);
  const sectorFilter = useAtlasStore((s) => s.sectorFilter);
  const stateShading = useAtlasStore((s) => s.stateShading);
  const viewportZoom = useAtlasStore((s) => s.viewportZoom);
  const timelineEnabled = useAtlasStore((s) => s.timelineEnabled);
  const timelineYear = useAtlasStore((s) => s.timelineYear);
  const showCatalystHalos = useAtlasStore((s) => s.showCatalystHalos);
  const showModeledFlows = useAtlasStore((s) => s.showModeledFlows);
  const flowMode = useAtlasStore((s) => s.flowMode);
  const selected = useAtlasStore((s) => s.selected);
  const hovered = useAtlasStore((s) => s.hovered);
  const schematicHoveredNodeId = useAtlasStore((s) => s.schematicHoveredNodeId);
  const activeBriefId = useAtlasStore((s) => s.activeBriefId);
  const activeStoryId = useAtlasStore((s) => s.activeStoryId);
  const activeChapterIndex = useAtlasStore((s) => s.activeChapterIndex);
  const cameraTarget = useAtlasStore((s) => s.cameraTarget);

  const setSelected = useAtlasStore((s) => s.setSelected);
  const setHovered = useAtlasStore((s) => s.setHovered);
  const setViewportZoom = useAtlasStore((s) => s.setViewportZoom);

  const symbolAtlas = useMemo(() => buildSymbolAtlas(theme), [theme]);

  const activeChapter = useMemo(() => {
    if (perspective !== "stories") return null;
    const story = STORIES.find((st) => st.id === activeStoryId) ?? STORIES[0];
    return story?.chapters[activeChapterIndex] ?? story?.chapters[0] ?? null;
  }, [perspective, activeStoryId, activeChapterIndex]);

  const storyHighlightSets = useMemo(() => {
    if (perspective === "briefs") {
      const bundle = getBriefBundle(activeBriefId);
      if (!bundle) return null;
      const nodeIds = new Set<string>([
        ...bundle.brief.primaryNodeIds,
        ...bundle.brief.gatewayNodeIds,
        ...bundle.connectedFlows.flatMap((f) => [f.sourceId, f.targetId]),
      ]);
      return {
        nodes: nodeIds,
        flows: new Set(bundle.connectedFlows.map((f) => f.id)),
        corridors: new Set(bundle.brief.corridorIds),
      };
    }
    if (!activeChapter) return null;
    return {
      nodes: new Set(activeChapter.highlightNodeIds),
      flows: new Set(activeChapter.highlightFlowIds),
      corridors: new Set(activeChapter.highlightCorridorIds),
    };
  }, [perspective, activeBriefId, activeChapter]);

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

  // Initialize MapLibre + Deck.gl MapLibreOverlay
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new MapLibreMap({
      container: containerRef.current,
      style: buildEditorialBasemapStyle(theme),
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

    map.on("click", (e) => {
      const picked = overlay.pickObject({ x: e.point.x, y: e.point.y, radius: 4 });
      if (!picked?.object) {
        useAtlasStore.getState().setSelected(null);
      }
    });

    mapRef.current = map;
    overlayRef.current = overlay;

    return () => {
      map.remove();
      mapRef.current = null;
      overlayRef.current = null;
    };
  }, []);

  // Switch ocean background only when theme changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    map.setStyle(buildEditorialBasemapStyle(theme));
  }, [theme]);

  // Synchronize Deck.gl base + economic layers
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const builtLayers = buildAtlasLayers({
      theme,
      layers,
      sectorFilter,
      stateShading,
      flowMode,
      viewportZoom,
      timelineEnabled,
      timelineYear,
      showCatalystHalos,
      showModeledFlows,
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
        if (entity && info.label) {
          setCursorTooltip({ x: info.x, y: info.y, label: info.label });
        } else {
          setCursorTooltip(null);
        }
      },
    });

    staticLayersRef.current = builtLayers;
    overlay.setProps({ layers: builtLayers });
  }, [
    theme,
    layers,
    sectorFilter,
    stateShading,
    flowMode,
    viewportZoom,
    timelineEnabled,
    timelineYear,
    showCatalystHalos,
    showModeledFlows,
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
        { theme, layers, sectorFilter, showModeledFlows },
        phase,
      );
      overlay.setProps({ layers: [...staticLayersRef.current, pulseLayer] });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [flowMode, theme, layers, sectorFilter, showModeledFlows]);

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

      {cursorTooltip && (
        <div
          className="pointer-events-none fixed z-30 rounded border border-[var(--border-panel)] bg-[var(--bg-panel-solid)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] shadow-sm"
          style={{
            left: Math.min(cursorTooltip.x + 14, window.innerWidth - 260),
            top: Math.max(cursorTooltip.y - 32, 12),
          }}
        >
          {cursorTooltip.label}
        </div>
      )}
    </div>
  );
}
