import type { Layer } from "@deck.gl/core";
import {
  CollisionFilterExtension,
  type CollisionFilterExtensionProps,
  PathStyleExtension,
  type PathStyleExtensionProps,
} from "@deck.gl/extensions";
import {
  ArcLayer,
  GeoJsonLayer,
  IconLayer,
  PathLayer,
  PolygonLayer,
  ScatterplotLayer,
  TextLayer,
} from "@deck.gl/layers";
import type { Feature } from "geojson";
import { getSymbolKeyForNode, type SymbolAtlasResult } from "@/components/map/symbolAtlas";
import { INFRA_CORRIDORS } from "@/data/corridors";
import { ECONOMIC_FLOWS } from "@/data/flows";
import { ECONOMIC_NODES } from "@/data/nodes";
import { RESOURCE_BELTS } from "@/data/resourceBelts";
import { MAJOR_RIVERS, type RiverLine } from "@/data/rivers";
import { stateMacroByCode } from "@/data/stateMacroMetrics";
import { STATE_PROFILES } from "@/data/states";
import { TOURISM_SITES } from "@/data/tourism";
import type { LoadedBoundaries } from "@/lib/boundaryConfig";
import { getConnectedHighlights, nodeById, type SelectedEntity } from "@/lib/graphIndex";
import type {
  BasemapMode,
  EconomicFlow,
  EconomicNode,
  EduSubFilter,
  FlowDisplayMode,
  InfraCorridor,
  LayerState,
  LensPreset,
  ResourceBelt,
  SectorGroup,
  StateShadingMode,
  TourismSite,
  TourismSubFilter,
} from "@/lib/schemas";
import type { ThemeMode } from "@/lib/store";

export interface StateLabelItem {
  name: string;
  code: string;
  coordinates: [number, number];
}

export interface LayerBuildContext {
  theme: ThemeMode;
  basemapMode?: BasemapMode;
  lens?: LensPreset;
  layers: LayerState;
  sectorFilter: SectorGroup;
  eduSubFilter?: EduSubFilter;
  tourismSubFilter?: TourismSubFilter;
  stateShading: StateShadingMode;
  flowMode: FlowDisplayMode;
  viewportZoom: number;
  timelineEnabled: boolean;
  timelineYear: number;
  showCatalystHalos: boolean;
  showModeledFlows: boolean;
  showAllTiers?: boolean;
  selected: SelectedEntity | null;
  hovered: SelectedEntity | null;
  schematicHoveredNodeId: string | null;
  boundaries?: LoadedBoundaries | null;
  stateLabels?: StateLabelItem[];
  storyHighlightNodeIds?: Set<string>;
  storyHighlightFlowIds?: Set<string>;
  storyHighlightCorridorIds?: Set<string>;
  symbolAtlas: SymbolAtlasResult;
  onSelect: (entity: SelectedEntity) => void;
  onHover: (entity: SelectedEntity | null, info: { x: number; y: number; label?: string }) => void;
}

type FlowCurveItem = EconomicFlow & {
  path: [number, number][];
  sourceCoords: [number, number];
  targetCoords: [number, number];
};

const flowPathCache = new Map<string, [number, number][]>();

const GRATICULE_LINES: Array<{ name: string; coordinates: [number, number][]; tropic?: boolean }> =
  [
    {
      name: "70E",
      coordinates: [
        [70, 5],
        [70, 38],
      ],
    },
    {
      name: "80E",
      coordinates: [
        [80, 5],
        [80, 38],
      ],
    },
    {
      name: "90E",
      coordinates: [
        [90, 5],
        [90, 38],
      ],
    },
    {
      name: "10N",
      coordinates: [
        [65, 10],
        [98, 10],
      ],
    },
    {
      name: "20N",
      coordinates: [
        [65, 20],
        [98, 20],
      ],
    },
    {
      name: "Tropic of Cancer",
      coordinates: [
        [66, 23.43],
        [97, 23.43],
      ],
      tropic: true,
    },
    {
      name: "30N",
      coordinates: [
        [65, 30],
        [98, 30],
      ],
    },
  ];

function sampleQuadratic(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  steps = 20,
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    pts.push([
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ]);
  }
  return pts;
}

export function getSmoothFlowPath(flow: EconomicFlow): [number, number][] {
  const cached = flowPathCache.get(flow.id);
  if (cached) return cached;

  const src = nodeById.get(flow.sourceId);
  const tgt = nodeById.get(flow.targetId);
  if (!src || !tgt) return [];

  const start: [number, number] = [src.lng, src.lat];
  const end: [number, number] = [tgt.lng, tgt.lat];

  if (flow.waypoints && flow.waypoints.length > 0) {
    const anchors = [start, ...flow.waypoints, end];
    const smooth: [number, number][] = [];
    for (let i = 0; i < anchors.length - 1; i++) {
      const a = anchors[i];
      const b = anchors[i + 1];
      const ctrl: [number, number] = [
        (a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.055,
        (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.055,
      ];
      smooth.push(...sampleQuadratic(a, ctrl, b, 10).slice(i === 0 ? 0 : 1));
    }
    flowPathCache.set(flow.id, smooth);
    return smooth;
  }

  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const curveScale = flow.flowType === "talent_to_cluster" ? 0.14 : 0.1;
  const ctrl: [number, number] = [
    (start[0] + end[0]) / 2 - dy * curveScale,
    (start[1] + end[1]) / 2 + dx * curveScale,
  ];
  const path = sampleQuadratic(start, ctrl, end, 22);
  flowPathCache.set(flow.id, path);
  return path;
}

function getBeltColor(
  belt: ResourceBelt,
  isDark: boolean,
  alpha: number,
): [number, number, number, number] {
  switch (belt.beltType) {
    case "mineral_energy":
      return isDark ? [184, 118, 66, alpha] : [168, 92, 42, alpha];
    case "cotton_sugar":
      return isDark ? [186, 152, 86, alpha] : [182, 134, 48, alpha];
    case "plantation_spice":
      return isDark ? [86, 152, 114, alpha] : [46, 111, 64, alpha];
    case "horticulture":
      return isDark ? [116, 168, 118, alpha] : [74, 136, 78, alpha];
    case "tourism_circuit":
      return isDark ? [196, 118, 166, alpha] : [164, 52, 114, alpha];
    default:
      return isDark ? [111, 163, 122, alpha] : [56, 122, 74, alpha];
  }
}

export function getFlowColor(
  flow: EconomicFlow,
  isDark: boolean,
  alpha: number,
): [number, number, number, number] {
  switch (flow.flowType) {
    case "resource_to_industry":
      return isDark ? [111, 163, 122, alpha] : [46, 111, 64, alpha];
    case "goods_to_gateway":
      return isDark ? [228, 108, 138, alpha] : [153, 15, 61, alpha];
    case "talent_to_cluster":
      return isDark ? [60, 168, 158, alpha] : [13, 118, 128, alpha];
    case "capital_hq_link":
      return isDark ? [98, 139, 224, alpha] : [15, 84, 153, alpha];
  }
}

function getCorridorColor(
  corr: InfraCorridor,
  isDark: boolean,
  alpha: number,
): [number, number, number, number] {
  if (corr.era === "pipeline_2030" || corr.status !== "operational") {
    return isDark ? [234, 179, 8, alpha] : [181, 98, 10, alpha];
  }
  if (corr.era === "foundation") {
    return isDark ? [120, 128, 140, alpha] : [115, 106, 98, alpha];
  }
  return isDark ? [178, 186, 198, alpha] : [64, 58, 54, alpha];
}

function isNodeLayerEnabled(node: EconomicNode, layers: LayerState): boolean {
  if (node.pillar === "resources") return layers.resourceHubs;
  if (node.pillar === "industry") {
    return node.category === "it_gcc_hub" ? layers.itGccHubs : layers.industryClusters;
  }
  if (node.pillar === "education") return layers.educationInstitutes;
  return layers.cityGateways;
}

function isFlowLayerEnabled(flow: EconomicFlow, layers: LayerState): boolean {
  switch (flow.flowType) {
    case "resource_to_industry":
      return layers.flowResourceToIndustry;
    case "goods_to_gateway":
      return layers.flowGoodsToGateway;
    case "talent_to_cluster":
      return layers.flowTalentToCluster;
    case "capital_hq_link":
      return layers.flowCapitalHq;
  }
}

function isCorridorVisible(corr: InfraCorridor, ctx: LayerBuildContext): boolean {
  if (corr.era === "foundation" && !ctx.layers.corridorsRailFoundation) return false;
  if (corr.era === "expansion" && !ctx.layers.corridorsExpresswaysDfc) return false;
  if (corr.era === "pipeline_2030" && !ctx.layers.corridorsPipeline2030) return false;

  if (ctx.timelineEnabled && corr.commissionedYear !== null) {
    return corr.commissionedYear <= ctx.timelineYear;
  }
  return true;
}

function matchesSectorGroup(node: EconomicNode, sectorFilter: SectorGroup): boolean {
  if (sectorFilter === "all") return true;
  if (node.sectorGroup === sectorFilter) return true;
  return node.category === "city_cluster" || node.category === "seaport";
}

function samplePathPosition(path: [number, number][], t: number): [number, number] {
  if (path.length === 0) return [0, 0];
  if (path.length === 1) return path[0];
  const scaled = Math.max(0, Math.min(1, t)) * (path.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const a = path[idx];
  const b = path[Math.min(path.length - 1, idx + 1)];
  return [a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac];
}

export function buildFlowPulseLayer(
  ctx: Pick<LayerBuildContext, "theme" | "layers" | "sectorFilter" | "showModeledFlows">,
  phase: number,
): Layer {
  const isDark = ctx.theme === "dark";
  const visibleFlows = ECONOMIC_FLOWS.filter((f) => {
    if (!isFlowLayerEnabled(f, ctx.layers)) return false;
    if (!ctx.showModeledFlows && f.provenance.confidence === "modeled") return false;
    if (ctx.sectorFilter !== "all") {
      const s = nodeById.get(f.sourceId);
      const t = nodeById.get(f.targetId);
      if (!s || !t) return false;
      if (s.sectorGroup !== ctx.sectorFilter && t.sectorGroup !== ctx.sectorFilter) return false;
    }
    return true;
  });

  const pulses: Array<{
    pos: [number, number];
    color: [number, number, number, number];
    radius: number;
  }> = [];
  for (let i = 0; i < visibleFlows.length; i++) {
    const flow = visibleFlows[i];
    const path = getSmoothFlowPath(flow);
    if (path.length < 2) continue;
    const color = getFlowColor(flow, isDark, 235);
    const seed = (i * 0.23) % 1;
    for (let p = 0; p < 2; p++) {
      const progress = (phase + seed + p * 0.5) % 1;
      pulses.push({
        pos: samplePathPosition(path, progress),
        color,
        radius: 2.5 + Math.sqrt(flow.weight) * 0.14,
      });
    }
  }

  return new ScatterplotLayer({
    id: "economic-flow-pulses",
    data: pulses,
    pickable: false,
    radiusUnits: "pixels",
    getPosition: (d) => d.pos,
    getFillColor: (d) => d.color,
    getRadius: (d) => d.radius,
  });
}

function getStateBaseColor(
  code: string,
  stateShading: StateShadingMode,
  isDark: boolean,
  isSelected: boolean,
): [number, number, number, number] {
  if (isSelected) {
    return isDark ? [48, 58, 72, 255] : [255, 224, 198, 255];
  }

  const profile = STATE_PROFILES[code];

  if (stateShading === "gdp_share") {
    const share = profile?.gdpSharePct;
    if (!share) {
      return isDark ? [24, 29, 35, 255] : [252, 240, 229, 255];
    }
    if (share >= 12) return isDark ? [92, 42, 54, 255] : [229, 166, 152, 255];
    if (share >= 8.5) return isDark ? [74, 38, 48, 255] : [241, 194, 178, 255];
    return isDark ? [54, 35, 42, 255] : [248, 218, 204, 255];
  }

  if (stateShading === "credit_cdr") {
    const cdr = profile?.creditDepositRatioPct;
    if (!cdr) {
      return isDark ? [24, 29, 35, 255] : [252, 240, 229, 255];
    }
    if (cdr >= 100) return isDark ? [26, 86, 62, 255] : [118, 188, 152, 255];
    if (cdr >= 75) return isDark ? [32, 70, 64, 255] : [164, 212, 184, 255];
    if (cdr >= 55) return isDark ? [42, 58, 70, 255] : [208, 226, 214, 255];
    return isDark ? [74, 52, 42, 255] : [238, 204, 180, 255];
  }

  if (stateShading === "merch_exports") {
    const exp = profile?.merchExportSharePct;
    if (!exp) {
      return isDark ? [24, 29, 35, 255] : [252, 240, 229, 255];
    }
    if (exp >= 20) return isDark ? [112, 62, 28, 255] : [222, 146, 92, 255];
    if (exp >= 10) return isDark ? [86, 52, 28, 255] : [238, 182, 134, 255];
    return isDark ? [58, 42, 30, 255] : [248, 214, 182, 255];
  }

  if (stateShading === "it_exports") {
    const it = profile?.itExportSharePct;
    if (!it) {
      return isDark ? [24, 29, 35, 255] : [252, 240, 229, 255];
    }
    if (it >= 35) return isDark ? [24, 84, 92, 255] : [134, 198, 204, 255];
    if (it >= 14) return isDark ? [24, 66, 76, 255] : [174, 218, 222, 255];
    return isDark ? [26, 48, 58, 255] : [212, 234, 236, 255];
  }

  if (stateShading === "iti_density") {
    const seats = profile?.itiSeats ?? (profile?.itiCount ? profile.itiCount * 150 : undefined);
    if (!seats) {
      return isDark ? [24, 29, 35, 255] : [252, 240, 229, 255];
    }
    if (seats >= 250000) return isDark ? [48, 66, 116, 255] : [142, 168, 224, 255];
    if (seats >= 120000) return isDark ? [40, 56, 98, 255] : [176, 196, 236, 255];
    if (seats >= 70000) return isDark ? [34, 48, 82, 255] : [206, 218, 242, 255];
    return isDark ? [30, 40, 64, 255] : [228, 234, 245, 255];
  }

  if (stateShading === "sfurti_clusters") {
    const clusters = profile?.sfurtiClusters;
    if (!clusters) {
      return isDark ? [24, 29, 35, 255] : [252, 240, 229, 255];
    }
    if (clusters >= 30) return isDark ? [42, 82, 56, 255] : [132, 186, 146, 255];
    if (clusters >= 15) return isDark ? [34, 66, 48, 255] : [174, 212, 182, 255];
    if (clusters >= 8) return isDark ? [28, 52, 40, 255] : [208, 230, 212, 255];
    return isDark ? [26, 40, 34, 255] : [228, 240, 230, 255];
  }

  if (stateShading === "tourism_visits") {
    if (!profile?.domesticVisitsM && !profile?.foreignVisitsM) {
      return isDark ? [24, 29, 35, 255] : [252, 240, 229, 255];
    }
    const weighted = (profile.domesticVisitsM ?? 0) + (profile.foreignVisitsM ?? 0) * 15;
    if (weighted >= 400) return isDark ? [108, 58, 34, 255] : [224, 154, 102, 255];
    if (weighted >= 220) return isDark ? [86, 52, 34, 255] : [236, 182, 138, 255];
    if (weighted >= 50) return isDark ? [66, 46, 36, 255] : [245, 208, 174, 255];
    return isDark ? [48, 38, 34, 255] : [250, 228, 205, 255];
  }

  const macro = stateMacroByCode.get(code);
  if (stateShading === "re_capacity_gw" && macro) {
    const gw = macro.re_capacity_gw;
    if (gw >= 25) return isDark ? [22, 92, 66, 255] : [104, 184, 142, 255];
    if (gw >= 12) return isDark ? [28, 74, 58, 255] : [152, 208, 176, 255];
    if (gw >= 4) return isDark ? [32, 56, 48, 255] : [196, 228, 208, 255];
    return isDark ? [26, 40, 38, 255] : [228, 240, 232, 255];
  }

  if (stateShading === "water_stress" && macro) {
    const ws = macro.water_stress_index;
    if (ws >= 75) return isDark ? [116, 40, 40, 255] : [224, 134, 124, 255];
    if (ws >= 55) return isDark ? [92, 52, 36, 255] : [238, 176, 146, 255];
    if (ws >= 35) return isDark ? [66, 54, 40, 255] : [246, 212, 184, 255];
    return isDark ? [34, 52, 46, 255] : [224, 236, 226, 255];
  }

  if (stateShading === "cold_deficit" && macro) {
    const def = macro.cold_storage_deficit_pct;
    if (def >= 75) return isDark ? [104, 48, 38, 255] : [228, 152, 132, 255];
    if (def >= 55) return isDark ? [82, 52, 38, 255] : [240, 188, 162, 255];
    if (def >= 35) return isDark ? [58, 48, 40, 255] : [246, 216, 194, 255];
    return isDark ? [34, 50, 44, 255] : [228, 238, 228, 255];
  }

  if (stateShading === "connectivity_2030" && macro) {
    const c = macro.connectivity_2030;
    if (c >= 85) return isDark ? [32, 66, 108, 255] : [136, 174, 224, 255];
    if (c >= 72) return isDark ? [30, 56, 88, 255] : [174, 200, 236, 255];
    if (c >= 58) return isDark ? [28, 46, 70, 255] : [206, 222, 242, 255];
    return isDark ? [26, 38, 54, 255] : [230, 236, 244, 255];
  }

  if (stateShading === "value_engine" && profile) {
    switch (profile.valueEngine) {
      case "finance_services_industry":
        return isDark ? [34, 48, 72, 255] : [223, 232, 245, 255];
      case "manufacturing_exports":
        return isDark ? [68, 36, 48, 255] : [245, 217, 222, 255];
      case "tech_rnd_services":
        return isDark ? [28, 54, 58, 255] : [218, 239, 240, 255];
      case "minerals_heavy_industry":
        return isDark ? [62, 46, 30, 255] : [245, 227, 202, 255];
      case "plantations_gateways":
        return isDark ? [34, 56, 44, 255] : [224, 240, 227, 255];
      case "agri_emerging_industry":
        return isDark ? [44, 54, 40, 255] : [237, 243, 225, 255];
      default:
        return isDark ? [27, 32, 38, 255] : [255, 243, 232, 255];
    }
  }

  return isDark ? [27, 32, 38, 255] : [255, 243, 232, 255];
}

export function matchesTourismFilters(
  site: TourismSite,
  layers: LayerState,
  subFilter: TourismSubFilter,
): boolean {
  const cats = [site.category, ...(site.alsoInCategories ?? [])];
  if (subFilter !== "all") {
    if (subFilter === "treks_nature") {
      return cats.includes("trekking_trail") || cats.includes("wildlife_nature");
    }
    return cats.includes(subFilter);
  }
  return cats.some((c) => {
    switch (c) {
      case "cultural_royal":
        return layers.tourismCulturalRoyal;
      case "ayurveda_wellness":
        return layers.tourismAyurvedaWellness;
      case "unesco_heritage":
        return layers.tourismUnesco;
      case "trekking_trail":
      case "wildlife_nature":
        return layers.tourismTreksNature;
      case "jyotirlinga":
        return layers.tourismJyotirlingas;
      case "char_dham":
        return layers.tourismCharDham;
      case "scriptural_pilgrimage":
        return layers.tourismScriptural;
      case "shakti_peetha":
        return layers.tourismShaktiPeethas;
      default:
        return true;
    }
  });
}

export function matchesEduSubFilter(n: EconomicNode, filter: EduSubFilter): boolean {
  if (filter === "all") return true;
  if (n.eduKind) return n.eduKind === filter;
  if (filter === "iit") return /\bIIT\b/.test(n.name);
  if (filter === "iim") return /\bIIM\b/.test(n.name);
  if (filter === "iti_nsti") return n.category === "skilling_hub";
  if (filter === "university_nit") {
    return (
      (n.category === "premier_institute" || n.category === "university_cluster") &&
      !/\bIIT\b/.test(n.name) &&
      !/\bIIM\b/.test(n.name)
    );
  }
  return true;
}

export function buildAtlasLayers(ctx: LayerBuildContext): Layer[] {
  const isDark = ctx.theme === "dark";
  const focusEntity = ctx.selected ?? ctx.hovered;
  const connected = getConnectedHighlights(focusEntity);

  const hasStoryFilter =
    Boolean(ctx.storyHighlightNodeIds?.size) ||
    Boolean(ctx.storyHighlightFlowIds?.size) ||
    Boolean(ctx.storyHighlightCorridorIds?.size);

  const spotlightActive = Boolean(focusEntity) || hasStoryFilter || ctx.sectorFilter !== "all";

  const isNodeFocused = (id: string) => {
    if (
      connected.nodeIds.has(id) ||
      ctx.storyHighlightNodeIds?.has(id) ||
      ctx.schematicHoveredNodeId === id
    ) {
      return true;
    }
    if (ctx.sectorFilter !== "all") {
      const n = nodeById.get(id);
      return Boolean(n && n.sectorGroup === ctx.sectorFilter);
    }
    return false;
  };

  const isFlowFocused = (id: string) => {
    if (connected.flowIds.has(id) || ctx.storyHighlightFlowIds?.has(id)) return true;
    if (ctx.sectorFilter !== "all") {
      const flow = ECONOMIC_FLOWS.find((f) => f.id === id);
      if (!flow) return false;
      const src = nodeById.get(flow.sourceId);
      const tgt = nodeById.get(flow.targetId);
      return src?.sectorGroup === ctx.sectorFilter || tgt?.sectorGroup === ctx.sectorFilter;
    }
    return false;
  };

  const isCorridorFocused = (id: string) =>
    connected.corridorIds.has(id) || Boolean(ctx.storyHighlightCorridorIds?.has(id));

  const isBeltFocused = (id: string) => connected.beltIds.has(id);

  const selectedStateCode =
    ctx.selected?.kind === "state"
      ? ctx.selected.id
      : ctx.hovered?.kind === "state"
        ? ctx.hovered.id
        : null;

  const deckLayers: Layer[] = [];

  // 0A. Subtle Graticule & Tropic of Cancer
  deckLayers.push(
    new PathLayer<
      (typeof GRATICULE_LINES)[number],
      PathStyleExtensionProps<(typeof GRATICULE_LINES)[number]>
    >({
      id: "editorial-graticule",
      data: GRATICULE_LINES,
      pickable: false,
      widthUnits: "pixels",
      getPath: (d) => d.coordinates,
      getWidth: (d) => (d.tropic ? 0.9 : 0.5),
      getColor: (d) =>
        isDark
          ? d.tropic
            ? [110, 125, 140, 85]
            : [60, 72, 85, 55]
          : d.tropic
            ? [150, 125, 108, 105]
            : [175, 165, 155, 65],
      extensions: [new PathStyleExtension({ dash: true })],
      dashUnits: "pixels",
      getDashArray: (d) => (d.tropic ? [5, 4] : [1, 0]),
    }),
  );

  // 0B. Regional Neighbors & Clickable India State Base Polygons
  const isRasterBasemap = Boolean(ctx.basemapMode && ctx.basemapMode !== "editorial");
  if (ctx.boundaries) {
    if (!isRasterBasemap) {
      deckLayers.push(
        new GeoJsonLayer({
          id: "backdrop-countries-deck",
          data: ctx.boundaries.regionalBackdrop,
          pickable: false,
          stroked: true,
          filled: true,
          lineWidthUnits: "pixels",
          getFillColor: isDark ? [20, 24, 29, 255] : [241, 223, 206, 255],
          getLineColor: isDark ? [42, 50, 60, 180] : [208, 188, 170, 200],
          getLineWidth: 0.75,
        }),
      );
    }
    deckLayers.push(
      new GeoJsonLayer({
        id: "india-land-deck",
        data: ctx.boundaries.indiaStates,
        pickable: true,
        stroked: false,
        filled: true,
        getFillColor: (feat: Feature) => {
          const code = String(feat.properties?.code ?? "");
          const isSel = Boolean(selectedStateCode && code === selectedStateCode);
          if (isRasterBasemap) {
            if (ctx.stateShading === "standard") {
              return isSel ? [255, 255, 255, 45] : [0, 0, 0, 0];
            }
            const c = getStateBaseColor(code, ctx.stateShading, isDark, isSel);
            return [c[0], c[1], c[2], isSel ? 150 : 105];
          }
          return getStateBaseColor(code, ctx.stateShading, isDark, isSel);
        },
        updateTriggers: {
          getFillColor: [isDark, selectedStateCode, ctx.stateShading, ctx.basemapMode],
        },
        onHover: (info) => {
          const feat = info.object as Feature | undefined;
          const code = String(feat?.properties?.code ?? "");
          const name = String(feat?.properties?.name ?? "");
          ctx.onHover(code ? { kind: "state", id: code, name } : null, {
            x: info.x,
            y: info.y,
            label: name ? `${name} · Click for state profile` : undefined,
          });
        },
        onClick: (info) => {
          const feat = info.object as Feature | undefined;
          const code = String(feat?.properties?.code ?? "");
          const name = String(feat?.properties?.name ?? "");
          if (code) ctx.onSelect({ kind: "state", id: code, name });
        },
      }),
    );
  }

  // 1. Resource & Crop Belts (soft tonal polygons)
  if (ctx.layers.resourceBelts) {
    deckLayers.push(
      new PolygonLayer<ResourceBelt>({
        id: "resource-belts",
        data: RESOURCE_BELTS.filter((b) => b.beltType !== "tourism_circuit"),
        pickable: true,
        stroked: true,
        filled: true,
        lineWidthMinPixels: 1,
        getPolygon: (d) => d.coordinates,
        getFillColor: (d) => {
          const focused = isBeltFocused(d.id);
          const baseAlpha = isDark ? 42 : 42;
          const alpha = spotlightActive ? (focused ? 72 : 22) : baseAlpha;
          return getBeltColor(d, isDark, alpha);
        },
        getLineColor: (d) => {
          const focused = isBeltFocused(d.id);
          return getBeltColor(d, isDark, focused ? 215 : 120);
        },
        getLineWidth: (d) => (isBeltFocused(d.id) ? 1.8 : 0.8),
        lineWidthUnits: "pixels",
        updateTriggers: {
          getFillColor: [isDark, spotlightActive, ctx.selected?.id, ctx.hovered?.id],
          getLineColor: [isDark, spotlightActive, ctx.selected?.id, ctx.hovered?.id],
          getLineWidth: [ctx.selected?.id, ctx.hovered?.id],
        },
        onHover: (info) => {
          const obj = info.object as ResourceBelt | undefined;
          ctx.onHover(obj ? { kind: "belt", id: obj.id } : null, {
            x: info.x,
            y: info.y,
            label: obj ? `${obj.name} (${obj.commodities.slice(0, 2).join(", ")})` : undefined,
          });
        },
        onClick: (info) => {
          const obj = info.object as ResourceBelt | undefined;
          if (obj) ctx.onSelect({ kind: "belt", id: obj.id });
        },
      }),
    );
  }

  // 1A. Tourism & Hospitality Value Circuits (soft editorial zones, zero pin clutter)
  if (ctx.layers.tourismCircuits) {
    deckLayers.push(
      new PolygonLayer<ResourceBelt>({
        id: "tourism-circuits-deck",
        data: RESOURCE_BELTS.filter((b) => b.beltType === "tourism_circuit"),
        pickable: true,
        stroked: true,
        filled: true,
        lineWidthMinPixels: 1,
        getPolygon: (d) => d.coordinates,
        getFillColor: (d) => {
          const focused = isBeltFocused(d.id);
          const alpha = spotlightActive ? (focused ? 84 : 24) : 48;
          return getBeltColor(d, isDark, alpha);
        },
        getLineColor: (d) => {
          const focused = isBeltFocused(d.id);
          return getBeltColor(d, isDark, focused ? 225 : 145);
        },
        getLineWidth: (d) => (isBeltFocused(d.id) ? 2.0 : 1.0),
        lineWidthUnits: "pixels",
        updateTriggers: {
          getFillColor: [isDark, spotlightActive, ctx.selected?.id, ctx.hovered?.id],
          getLineColor: [isDark, spotlightActive, ctx.selected?.id, ctx.hovered?.id],
          getLineWidth: [ctx.selected?.id, ctx.hovered?.id],
        },
        onHover: (info) => {
          const obj = info.object as ResourceBelt | undefined;
          ctx.onHover(obj ? { kind: "belt", id: obj.id } : null, {
            x: info.x,
            y: info.y,
            label: obj ? `${obj.name} · ${obj.keyOutputLabel}` : undefined,
          });
        },
        onClick: (info) => {
          const obj = info.object as ResourceBelt | undefined;
          if (obj) ctx.onSelect({ kind: "belt", id: obj.id });
        },
      }),
    );
  }

  // 1B. Major Indian Rivers (Physical Cartography Reference)
  if (ctx.layers.rivers) {
    deckLayers.push(
      new PathLayer<RiverLine>({
        id: "major-rivers-deck",
        data: MAJOR_RIVERS,
        pickable: false,
        widthUnits: "pixels",
        jointRounded: true,
        capRounded: true,
        getPath: (d) => d.coordinates,
        getWidth: ctx.viewportZoom < 5.2 ? 1.0 : 1.4,
        getColor: isDark ? [56, 94, 122, 165] : [132, 168, 190, 175],
      }),
    );
  }

  // 1C. Crisp State & International Boundaries drawn ABOVE translucent resource fills & rivers
  if (ctx.boundaries) {
    deckLayers.push(
      new GeoJsonLayer({
        id: "india-state-borders-deck",
        data: ctx.boundaries.indiaInnerBorders,
        pickable: false,
        stroked: true,
        filled: false,
        lineWidthUnits: "pixels",
        getLineColor: isDark ? [68, 78, 92, 225] : [162, 141, 124, 215],
        getLineWidth: ctx.viewportZoom < 5.5 ? 0.95 : 1.3,
      }),
      new GeoJsonLayer({
        id: "india-outer-border-deck",
        data: ctx.boundaries.indiaOuterBorder,
        pickable: false,
        stroked: true,
        filled: false,
        lineWidthUnits: "pixels",
        getLineColor: isDark ? [136, 148, 164, 245] : [58, 49, 43, 240],
        getLineWidth: ctx.viewportZoom < 5.5 ? 1.75 : 2.3,
      }),
    );
  }

  // 1D. Subtle State Names
  if (
    ctx.stateLabels &&
    ctx.stateLabels.length > 0 &&
    ctx.viewportZoom >= 4.2 &&
    ctx.viewportZoom < 8.4
  ) {
    deckLayers.push(
      new TextLayer<StateLabelItem, CollisionFilterExtensionProps<StateLabelItem>>({
        id: "india-state-labels-deck",
        data: ctx.stateLabels,
        pickable: false,
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        fontWeight: 500,
        sizeUnits: "pixels",
        characterSet: "auto",
        getPosition: (d) => d.coordinates,
        getText: (d) => d.name,
        getSize: ctx.viewportZoom < 5.2 ? 9 : 10.5,
        getColor: isDark ? [126, 134, 145, 165] : [126, 112, 100, 175],
        outlineWidth: 2,
        outlineColor: isDark ? [27, 32, 38, 210] : [255, 243, 232, 220],
        extensions: [new CollisionFilterExtension()],
        collisionEnabled: true,
        collisionGroup: "node-labels",
        getCollisionPriority: () => -50,
      }),
    );
  }

  // 2. Gateway Catalyst Halos
  if (ctx.timelineEnabled && ctx.showCatalystHalos) {
    const catalystNodes = ECONOMIC_NODES.filter(
      (n) =>
        Boolean(n.metrics.catalystRadiusKm) &&
        (n.commissionedYear === null ||
          (n.commissionedYear >= 2018 && n.commissionedYear <= ctx.timelineYear)),
    );

    deckLayers.push(
      new ScatterplotLayer<EconomicNode>({
        id: "catalyst-halos",
        data: catalystNodes,
        pickable: false,
        stroked: true,
        filled: true,
        radiusUnits: "meters",
        getPosition: (d) => [d.lng, d.lat],
        getRadius: (d) => (d.metrics.catalystRadiusKm ?? 35) * 1000,
        getFillColor: isDark ? [234, 179, 8, 28] : [181, 98, 10, 26],
        getLineColor: isDark ? [234, 179, 8, 155] : [181, 98, 10, 145],
        lineWidthMinPixels: 1.3,
        updateTriggers: {
          data: [ctx.timelineYear, ctx.timelineEnabled],
          getFillColor: [isDark],
          getLineColor: [isDark],
        },
      }),
    );
  }

  // 3. Infrastructure Corridors
  const visibleCorridors = INFRA_CORRIDORS.filter((c) => isCorridorVisible(c, ctx));
  deckLayers.push(
    new PathLayer<InfraCorridor, PathStyleExtensionProps<InfraCorridor>>({
      id: "infra-corridors",
      data: visibleCorridors,
      pickable: true,
      widthUnits: "pixels",
      jointRounded: true,
      capRounded: true,
      getPath: (d) => d.coordinates,
      getWidth: (d) => {
        if (isCorridorFocused(d.id)) return 4.2;
        return d.era === "foundation" ? 1.8 : 2.6;
      },
      getColor: (d) => {
        const focused = isCorridorFocused(d.id);
        const alpha = spotlightActive ? (focused ? 245 : 100) : 185;
        return getCorridorColor(d, isDark, alpha);
      },
      extensions: [new PathStyleExtension({ dash: true, dashMode: "path" })],
      dashUnits: "pixels",
      dashJustified: true,
      getDashArray: (d) => {
        if (d.status === "under_construction") return [8, 5];
        if (d.status === "planned") return [3, 5];
        return [1, 0];
      },
      updateTriggers: {
        getColor: [
          isDark,
          spotlightActive,
          ctx.selected?.id,
          ctx.hovered?.id,
          ctx.storyHighlightCorridorIds,
        ],
        getWidth: [ctx.selected?.id, ctx.hovered?.id, ctx.storyHighlightCorridorIds],
      },
      onHover: (info) => {
        const obj = info.object as InfraCorridor | undefined;
        ctx.onHover(obj ? { kind: "corridor", id: obj.id } : null, {
          x: info.x,
          y: info.y,
          label: obj
            ? `${obj.name} (${obj.status.replace(/_/g, " ")}${obj.commissionedYear ? `, ${obj.commissionedYear}` : ""})`
            : undefined,
        });
      },
      onClick: (info) => {
        const obj = info.object as InfraCorridor | undefined;
        if (obj) ctx.onSelect({ kind: "corridor", id: obj.id });
      },
    }),
  );

  // 4. Macro Bundled Economic Flows
  const visibleFlows: FlowCurveItem[] = ECONOMIC_FLOWS.filter((f) => {
    if (!isFlowLayerEnabled(f, ctx.layers)) return false;
    if (!ctx.showModeledFlows && f.provenance.confidence === "modeled") return false;
    const focused = isFlowFocused(f.id);
    if (!focused && !ctx.showAllTiers && ctx.viewportZoom < 5.3 && f.weight < 65) {
      return false;
    }
    return true;
  }).map((f) => {
    const src = nodeById.get(f.sourceId);
    const tgt = nodeById.get(f.targetId);
    return {
      ...f,
      path: getSmoothFlowPath(f),
      sourceCoords: src ? [src.lng, src.lat] : [0, 0],
      targetCoords: tgt ? [tgt.lng, tgt.lat] : [0, 0],
    };
  });

  if (ctx.flowMode !== "off") {
    deckLayers.push(
      new PathLayer<FlowCurveItem, PathStyleExtensionProps<FlowCurveItem>>({
        id: "economic-flows-macro",
        data: visibleFlows,
        pickable: false,
        widthUnits: "pixels",
        jointRounded: true,
        capRounded: true,
        getPath: (d) => d.path,
        getWidth: (d) => {
          const base = 1.2 + Math.sqrt(d.weight) * 0.28;
          return isFlowFocused(d.id) ? base * 1.45 : base;
        },
        getColor: (d) => {
          const focused = isFlowFocused(d.id);
          const alpha = spotlightActive ? (focused ? 235 : 85) : 165;
          return getFlowColor(d, isDark, alpha);
        },
        extensions: [new PathStyleExtension({ dash: true, dashMode: "path" })],
        dashUnits: "pixels",
        getDashArray: (d) => (d.provenance.confidence === "modeled" ? [6, 4] : [1, 0]),
        updateTriggers: {
          getColor: [
            isDark,
            spotlightActive,
            ctx.sectorFilter,
            ctx.selected?.id,
            ctx.hovered?.id,
            ctx.storyHighlightFlowIds,
          ],
          getWidth: [
            ctx.sectorFilter,
            ctx.selected?.id,
            ctx.hovered?.id,
            ctx.storyHighlightFlowIds,
          ],
        },
      }),
    );
  }

  if (spotlightActive) {
    const highlightedFlows = visibleFlows.filter((f) => isFlowFocused(f.id));
    if (highlightedFlows.length > 0) {
      deckLayers.push(
        new ArcLayer<FlowCurveItem>({
          id: "economic-flows-spotlight-arcs",
          data: highlightedFlows,
          pickable: false,
          widthUnits: "pixels",
          getSourcePosition: (d) => d.sourceCoords,
          getTargetPosition: (d) => d.targetCoords,
          getSourceColor: (d) => getFlowColor(d, isDark, 215),
          getTargetColor: (d) => getFlowColor(d, isDark, 245),
          getWidth: (d) => 1.5 + Math.sqrt(d.weight) * 0.25,
          getHeight: 0.28,
          greatCircle: false,
        }),
      );
    }
  }

  // 5. Semantic-zoom gated Economic Nodes
  const eduFilter = ctx.eduSubFilter ?? "all";
  const maxZoomTier = ctx.showAllTiers
    ? 3
    : ctx.viewportZoom < 5.15
      ? 1
      : ctx.viewportZoom < 7.2
        ? 2
        : 3;
  const visibleNodes = ECONOMIC_NODES.filter((n) => {
    if (n.status !== "operational" && ctx.timelineEnabled && n.commissionedYear !== null) {
      if (n.commissionedYear > ctx.timelineYear) return false;
    }
    if (n.pillar === "education" && eduFilter !== "all" && !matchesEduSubFilter(n, eduFilter)) {
      return false;
    }
    const enabled =
      isNodeLayerEnabled(n, ctx.layers) ||
      (ctx.timelineEnabled && n.status !== "operational") ||
      (ctx.sectorFilter !== "all" && matchesSectorGroup(n, ctx.sectorFilter));
    if (!enabled) return false;
    if (n.pillar === "education" && eduFilter !== "all" && matchesEduSubFilter(n, eduFilter)) {
      return true;
    }
    return n.zoomTier <= maxZoomTier || isNodeFocused(n.id);
  });

  const beaconNodes = visibleNodes.filter(
    (n) =>
      ctx.selected?.id === n.id ||
      ctx.hovered?.id === n.id ||
      ctx.schematicHoveredNodeId === n.id ||
      Boolean(ctx.storyHighlightNodeIds?.has(n.id)),
  );

  if (beaconNodes.length > 0) {
    deckLayers.push(
      new ScatterplotLayer<EconomicNode>({
        id: "node-spotlight-beacons",
        data: beaconNodes,
        pickable: false,
        stroked: true,
        filled: true,
        radiusUnits: "pixels",
        getPosition: (d) => [d.lng, d.lat],
        getRadius: (d) =>
          ctx.selected?.id === d.id || ctx.schematicHoveredNodeId === d.id ? 19 : 14,
        getFillColor: isDark ? [242, 241, 236, 28] : [28, 26, 25, 18],
        getLineColor: isDark ? [242, 241, 236, 210] : [28, 26, 25, 195],
        lineWidthMinPixels: 1.5,
      }),
    );
  }

  deckLayers.push(
    new IconLayer<EconomicNode>({
      id: "economic-nodes-symbols",
      data: visibleNodes,
      pickable: true,
      iconAtlas: ctx.symbolAtlas.imageUrl,
      iconMapping: ctx.symbolAtlas.mapping,
      sizeUnits: "pixels",
      billboard: true,
      getIcon: (d) => getSymbolKeyForNode(d),
      getPosition: (d) => [d.lng, d.lat],
      getSize: (d) => {
        const base = 18 + (Math.sqrt(d.metrics.rankWeight) - 7) * 3.2;
        const clamped = Math.max(17, Math.min(30, base));
        return isNodeFocused(d.id) ? clamped * 1.18 : clamped;
      },
      getColor: (d) => {
        if (!spotlightActive) return [255, 255, 255, 255];
        return isNodeFocused(d.id) ? [255, 255, 255, 255] : [255, 255, 255, 130];
      },
      updateTriggers: {
        getSize: [
          ctx.sectorFilter,
          ctx.selected?.id,
          ctx.hovered?.id,
          ctx.schematicHoveredNodeId,
          ctx.storyHighlightNodeIds,
        ],
        getColor: [
          spotlightActive,
          ctx.sectorFilter,
          ctx.selected?.id,
          ctx.hovered?.id,
          ctx.schematicHoveredNodeId,
          ctx.storyHighlightNodeIds,
        ],
      },
      onHover: (info) => {
        const obj = info.object as EconomicNode | undefined;
        ctx.onHover(obj ? { kind: "node", id: obj.id } : null, {
          x: info.x,
          y: info.y,
          label: obj ? `${obj.name} · ${obj.regionLabel}` : undefined,
        });
      },
      onClick: (info) => {
        const obj = info.object as EconomicNode | undefined;
        if (obj) ctx.onSelect({ kind: "node", id: obj.id });
      },
    }),
  );

  // 6. Direct Rank-Prioritized Labels (CollisionFilterExtension)
  const labelNodes = visibleNodes.filter(
    (n) => n.metrics.rankWeight >= 84 || isNodeFocused(n.id) || ctx.viewportZoom >= 6.3,
  );

  deckLayers.push(
    new TextLayer<EconomicNode, CollisionFilterExtensionProps<EconomicNode>>({
      id: "economic-node-labels",
      data: labelNodes,
      pickable: false,
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
      fontWeight: 500,
      sizeUnits: "pixels",
      getPosition: (d) => [d.lng, d.lat],
      getText: (d) => {
        const short = d.name.split("(")[0]?.trim() ?? d.name;
        return short.length > 26 ? `${short.slice(0, 24)}...` : short;
      },
      getSize: (d) => (isNodeFocused(d.id) ? 12 : 10.5),
      getPixelOffset: [0, 14],
      getTextAnchor: "middle",
      getAlignmentBaseline: "top",
      getColor: (d) => {
        if (isDark) {
          return isNodeFocused(d.id) || !spotlightActive
            ? [242, 241, 236, 235]
            : [180, 178, 170, 140];
        }
        return isNodeFocused(d.id) || !spotlightActive ? [28, 26, 25, 240] : [100, 92, 85, 145];
      },
      outlineWidth: 3,
      outlineColor: isDark ? [27, 32, 38, 235] : [255, 243, 232, 235],
      extensions: [new CollisionFilterExtension()],
      collisionEnabled: true,
      collisionGroup: "node-labels",
      getCollisionPriority: (d) => (isNodeFocused(d.id) ? 1000 : d.metrics.rankWeight),
      updateTriggers: {
        getColor: [
          isDark,
          spotlightActive,
          ctx.sectorFilter,
          ctx.selected?.id,
          ctx.hovered?.id,
          ctx.storyHighlightNodeIds,
        ],
        getSize: [ctx.sectorFilter, ctx.selected?.id, ctx.hovered?.id, ctx.storyHighlightNodeIds],
      },
    }),
  );

  // 7. Cultural, Heritage & Pilgrimage Tourism Points (when tourismCircuits is enabled)
  if (ctx.layers.tourismCircuits) {
    const tourismSub = ctx.tourismSubFilter ?? "all";
    const isDedicatedTourismView =
      ctx.lens === "tourism" ||
      tourismSub !== "all" ||
      Boolean(ctx.showAllTiers) ||
      ctx.viewportZoom >= 5.3;
    const visibleTourism = isDedicatedTourismView
      ? TOURISM_SITES.filter((site) => matchesTourismFilters(site, ctx.layers, tourismSub))
      : [];
    if (visibleTourism.length > 0) {
      deckLayers.push(
        new ScatterplotLayer<TourismSite>({
          id: "tourism-sites-points",
          data: visibleTourism,
          pickable: true,
          stroked: true,
          filled: true,
          radiusUnits: "pixels",
          getPosition: (d) => [d.lng, d.lat],
          getRadius: (d) =>
            ctx.selected?.kind === "tourism" && ctx.selected.id === d.id
              ? 8.5
              : ctx.viewportZoom >= 6
                ? 5.5
                : 4.5,
          getFillColor: (d) => {
            if (ctx.selected?.kind === "tourism" && ctx.selected.id === d.id) {
              return [217, 119, 6, 255];
            }
            if (
              d.category === "shakti_peetha" ||
              d.category === "jyotirlinga" ||
              d.category === "char_dham" ||
              d.category === "scriptural_pilgrimage"
            ) {
              return [194, 89, 43, 220];
            }
            if (d.category === "unesco_heritage" || d.category === "cultural_royal") {
              return [180, 130, 32, 220];
            }
            return [46, 125, 91, 215];
          },
          getLineColor: isDark ? [20, 24, 29, 230] : [255, 250, 244, 235],
          lineWidthMinPixels: 1.2,
          updateTriggers: {
            getRadius: [ctx.selected?.kind, ctx.selected?.id, ctx.viewportZoom],
            getFillColor: [ctx.selected?.kind, ctx.selected?.id],
          },
          onHover: (info) => {
            const obj = info.object as TourismSite | undefined;
            ctx.onHover(obj ? { kind: "tourism", id: obj.id } : null, {
              x: info.x,
              y: info.y,
              label: obj ? `${obj.name} · ${obj.circuitTag}` : undefined,
            });
          },
          onClick: (info) => {
            const obj = info.object as TourismSite | undefined;
            if (obj) ctx.onSelect({ kind: "tourism", id: obj.id });
          },
        }),
      );

      if (ctx.viewportZoom >= 5.8 || tourismSub !== "all") {
        deckLayers.push(
          new TextLayer<TourismSite, CollisionFilterExtensionProps<TourismSite>>({
            id: "tourism-sites-labels",
            data: visibleTourism,
            pickable: false,
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontWeight: 500,
            sizeUnits: "pixels",
            getPosition: (d) => [d.lng, d.lat],
            getText: (d) => d.name,
            getSize: 10,
            getPixelOffset: [0, 11],
            getTextAnchor: "middle",
            getAlignmentBaseline: "top",
            getColor: isDark ? [245, 224, 188, 220] : [98, 60, 24, 225],
            outlineWidth: 2.5,
            outlineColor: isDark ? [27, 32, 38, 235] : [255, 243, 232, 235],
            extensions: [new CollisionFilterExtension()],
            collisionEnabled: true,
            collisionGroup: "tourism-labels",
            getCollisionPriority: (d) =>
              ctx.selected?.kind === "tourism" && ctx.selected.id === d.id ? 500 : 10,
          }),
        );
      }
    }
  }

  return deckLayers;
}
