import { describe, expect, it } from "vitest";
import { buildEditorialBasemapStyle } from "@/components/map/basemapStyle";
import {
  buildAtlasLayers,
  buildFlowPulseLayer,
  selectVisibleFlows,
} from "@/components/map/layerBuilders";
import type { SymbolAtlasResult } from "@/components/map/symbolAtlas";
import type { LoadedBoundaries } from "@/lib/boundaryConfig";
import { ALL_LAYERS_ON, layersForLens } from "@/lib/store";

const MOCK_BOUNDARIES: LoadedBoundaries = {
  indiaStates: { type: "FeatureCollection", features: [] },
  indiaDistricts: { type: "FeatureCollection", features: [] },
  regionalBackdrop: { type: "FeatureCollection", features: [] },
  stateLabels: { type: "FeatureCollection", features: [] },
  indiaOuterBorder: {
    type: "MultiLineString",
    coordinates: [
      [
        [72.8, 19.0],
        [77.2, 28.6],
      ],
    ],
  },
  indiaInnerBorders: {
    type: "MultiLineString",
    coordinates: [
      [
        [74.0, 20.0],
        [78.0, 22.0],
      ],
    ],
  },
};

const MOCK_ATLAS: SymbolAtlasResult = {
  imageUrl: "data:image/png;base64,iVBORw0KGgo=",
  mapping: {
    resource: { x: 0, y: 0, width: 128, height: 128, mask: false, anchorY: 64 },
    industry_mfg: { x: 128, y: 0, width: 128, height: 128, mask: false, anchorY: 64 },
    industry_it: { x: 256, y: 0, width: 128, height: 128, mask: false, anchorY: 64 },
    education: { x: 384, y: 0, width: 128, height: 128, mask: false, anchorY: 64 },
    city: { x: 512, y: 0, width: 128, height: 128, mask: false, anchorY: 64 },
    gateway: { x: 640, y: 0, width: 128, height: 128, mask: false, anchorY: 64 },
    pipeline_node: { x: 768, y: 0, width: 128, height: 128, mask: false, anchorY: 64 },
  },
};

describe("Editorial basemap & Deck.gl layer builders", () => {
  it("builds deduplicated FT light and Obsidian dark MapLibre styles, plus Esri Topo & Satellite", () => {
    const light = buildEditorialBasemapStyle("light");
    const dark = buildEditorialBasemapStyle("dark");
    const topo = buildEditorialBasemapStyle("light", "topo");
    const satellite = buildEditorialBasemapStyle("dark", "satellite");
    expect(light.glyphs).toBeUndefined();
    expect(dark.glyphs).toBeUndefined();
    expect(light.layers.map((l) => l.id)).toEqual(["ocean-background"]);
    expect(topo.layers.map((l) => l.id)).toEqual(["ocean-background", "arcgis-terrain-layer"]);
    const topoSource = topo.sources["arcgis-terrain"] as { tiles?: string[] };
    expect(topoSource.tiles?.[0]).toContain("World_Topo_Map");
    expect(satellite.layers.map((l) => l.id)).toEqual([
      "ocean-background",
      "arcgis-satellite-layer",
    ]);
  });

  it("produces boundaries, rivers, semantic zoom layers, sector filters, and flow pulses cleanly", () => {
    const baseLayers = buildAtlasLayers({
      theme: "light",
      layers: ALL_LAYERS_ON,
      sectorFilter: "all",
      stateShading: "standard",
      flowMode: "static",
      flowScope: "selected",
      flowDomain: "all",
      flowTopN: 15,
      viewportZoom: 4.3,
      timelineEnabled: false,
      timelineYear: 2025,
      showCatalystHalos: true,
      showModeledFlows: true,
      selected: null,
      hovered: null,
      schematicHoveredNodeId: null,
      boundaries: MOCK_BOUNDARIES,
      symbolAtlas: MOCK_ATLAS,
      onSelect: () => {},
      onHover: () => {},
    });

    expect(baseLayers.find((l) => l.id === "india-land-deck")).toBeDefined();
    expect(baseLayers.find((l) => l.id === "tourism-circuits-deck")).toBeUndefined();
    expect(baseLayers.find((l) => l.id === "major-rivers-deck")).toBeDefined();
    expect(baseLayers.find((l) => l.id === "india-state-borders-deck")).toBeDefined();
    expect(baseLayers.find((l) => l.id === "india-outer-border-deck")).toBeDefined();
    expect(baseLayers.find((l) => l.id === "economic-nodes-symbols")).toBeDefined();

    const spotlightState = buildAtlasLayers({
      theme: "dark",
      layers: layersForLens("industry_freight"),
      sectorFilter: "auto_engineering",
      stateShading: "gdp_share",
      flowMode: "static",
      flowScope: "selected",
      flowDomain: "all",
      flowTopN: 15,
      viewportZoom: 8.5,
      timelineEnabled: true,
      timelineYear: 2030,
      showCatalystHalos: true,
      showModeledFlows: true,
      selected: { kind: "state", id: "TN", name: "Tamil Nadu" },
      hovered: null,
      schematicHoveredNodeId: null,
      boundaries: MOCK_BOUNDARIES,
      symbolAtlas: MOCK_ATLAS,
      onSelect: () => {},
      onHover: () => {},
    });

    expect(spotlightState.find((l) => l.id === "economic-flows-spotlight-arcs")).toBeDefined();
    expect(spotlightState.find((l) => l.id === "economic-flows-macro")).toBeDefined();
    expect(spotlightState.find((l) => l.id === "catalyst-halos")).toBeDefined();

    const pulse = buildFlowPulseLayer(
      {
        theme: "light",
        layers: ALL_LAYERS_ON,
        sectorFilter: "all",
        showModeledFlows: true,
        flowMode: "pulse",
        flowScope: "selected",
        flowDomain: "all",
        flowTopN: 15,
        viewportZoom: 4.3,
        showAllTiers: false,
        selected: null,
        hovered: null,
      },
      0.35,
    );
    expect(pulse.id).toBe("economic-flow-pulses");

    const tourismLayers = buildAtlasLayers({
      theme: "light",
      lens: "tourism",
      layers: layersForLens("tourism"),
      sectorFilter: "all",
      tourismSubFilter: "shakti_peetha",
      stateShading: "re_capacity_gw",
      flowMode: "static",
      flowScope: "selected",
      flowDomain: "all",
      flowTopN: 15,
      viewportZoom: 4.3,
      timelineEnabled: false,
      timelineYear: 2025,
      showCatalystHalos: false,
      showModeledFlows: true,
      selected: null,
      hovered: null,
      schematicHoveredNodeId: null,
      boundaries: MOCK_BOUNDARIES,
      symbolAtlas: MOCK_ATLAS,
      onSelect: () => {},
      onHover: () => {},
    });
    expect(tourismLayers.find((l) => l.id === "tourism-sites-points")).toBeDefined();
  });

  it("keeps the map quiet until a user asks for relationships", () => {
    const base = {
      layers: ALL_LAYERS_ON,
      sectorFilter: "all" as const,
      showModeledFlows: true,
      flowMode: "static" as const,
      flowScope: "selected" as const,
      flowDomain: "all" as const,
      flowTopN: 15,
      viewportZoom: 8,
      showAllTiers: true,
      hovered: null,
    };

    expect(selectVisibleFlows({ ...base, selected: null })).toHaveLength(0);

    const nodeId = "ind_bengaluru_tech_aero";
    const scoped = selectVisibleFlows({ ...base, selected: { kind: "node", id: nodeId } });
    expect(scoped.length).toBeGreaterThan(0);
    expect(scoped.every((f) => f.sourceId === nodeId || f.targetId === nodeId)).toBe(true);

    const overview = selectVisibleFlows({
      ...base,
      selected: null,
      flowScope: "explore",
      flowDomain: "goods_to_gateway",
      flowTopN: 5,
    });
    expect(overview.length).toBeGreaterThan(0);
    expect(overview.length).toBeLessThanOrEqual(5);
    expect(overview.every((f) => f.flowType === "goods_to_gateway")).toBe(true);

    expect(selectVisibleFlows({ ...base, selected: null, flowMode: "off" })).toHaveLength(0);
  });
});
