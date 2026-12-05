import { STATE_PROFILES } from "@/data/states";
import { beltById, briefById, corridorById, nodeById, tourismById } from "@/lib/graphIndex";
import type {
  BasemapMode,
  EduSubFilter,
  FlowDisplayMode,
  FlowDomainFilter,
  FlowScope,
  LensPreset,
  Perspective,
  SectorGroup,
  StateShadingMode,
  TourismSubFilter,
} from "@/lib/schemas";
import { INDIA_DEFAULT_CAMERA, type ThemeMode, useAtlasStore } from "@/lib/store";

const VALID_LENSES = new Set<LensPreset>([
  "all",
  "resources",
  "industry_freight",
  "education_talent",
  "skills",
  "tourism",
  "tourism_skills",
  "infra_evolution",
]);

const VALID_SHADING = new Set<StateShadingMode>([
  "standard",
  "value_engine",
  "gdp_share",
  "credit_cdr",
  "merch_exports",
  "it_exports",
  "iti_density",
  "sfurti_clusters",
  "tourism_visits",
  "re_capacity_gw",
  "water_stress",
  "cold_deficit",
  "connectivity_2030",
]);

const VALID_FLOW_MODES = new Set<FlowDisplayMode>(["off", "static", "pulse"]);
const VALID_FLOW_SCOPES = new Set<FlowScope>(["selected", "explore"]);
const VALID_FLOW_DOMAINS = new Set<FlowDomainFilter>([
  "all",
  "resource_to_industry",
  "goods_to_gateway",
  "talent_to_cluster",
  "capital_hq_link",
]);

const VALID_SECTORS = new Set<SectorGroup>([
  "all",
  "auto_engineering",
  "semicon_electronics",
  "pharma_biotech",
  "steel_minerals",
  "it_gcc",
  "textiles",
  "agri_plantations",
]);

const VALID_BASEMAPS = new Set<BasemapMode>(["editorial", "terrain", "satellite"]);
const VALID_EDU_FILTERS = new Set<EduSubFilter>([
  "all",
  "iit",
  "iim",
  "university_nit",
  "iti_nsti",
]);
const VALID_TOURISM_FILTERS = new Set<TourismSubFilter>([
  "all",
  "cultural_royal",
  "ayurveda_wellness",
  "unesco_heritage",
  "treks_nature",
  "jyotirlinga",
  "char_dham",
  "scriptural_pilgrimage",
  "shakti_peetha",
]);

export function hydrateStateFromUrl() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const store = useAtlasStore.getState();

  const theme = params.get("theme");
  if (theme === "dark" || theme === "light") {
    store.setTheme(theme as ThemeMode);
  }

  const perspective = params.get("view");
  if (perspective === "atlas" || perspective === "briefs" || perspective === "stories") {
    store.setPerspective(perspective as Perspective);
  }

  const briefId = params.get("brief") ?? params.get("briefId");
  if (briefId && briefById.has(briefId)) {
    store.openBrief(briefId);
  }

  const basemap = params.get("basemap") as BasemapMode | null;
  if (basemap && VALID_BASEMAPS.has(basemap)) {
    store.setBasemapMode(basemap);
  }

  const lens = params.get("lens") as LensPreset | null;
  if (lens && VALID_LENSES.has(lens)) {
    store.setLens(lens);
  }

  const edu = params.get("edu") as EduSubFilter | null;
  if (edu && VALID_EDU_FILTERS.has(edu)) {
    store.setEduSubFilter(edu);
  }

  const tour = params.get("tour") as TourismSubFilter | null;
  if (tour && VALID_TOURISM_FILTERS.has(tour)) {
    store.setTourismSubFilter(tour);
  }

  if (params.get("tiers") === "all") {
    store.setShowAllTiers(true);
  }

  if (params.get("3d") === "1") {
    store.setSpatial3DOpen(true);
  }

  if (params.get("research") === "1") {
    store.setResearchOpen(true);
  }

  const sector = params.get("sector") as SectorGroup | null;
  if (sector && VALID_SECTORS.has(sector)) {
    store.setSectorFilter(sector);
  }

  const shading = params.get("shading") as StateShadingMode | null;
  if (shading && VALID_SHADING.has(shading)) {
    store.setStateShading(shading);
  }

  const flowMode = params.get("flows") as FlowDisplayMode | null;
  if (flowMode && VALID_FLOW_MODES.has(flowMode)) {
    store.setFlowMode(flowMode);
  }

  const flowScope = params.get("fscope") as FlowScope | null;
  if (flowScope && VALID_FLOW_SCOPES.has(flowScope)) {
    store.setFlowScope(flowScope);
  }

  const flowDomain = params.get("fdomain") as FlowDomainFilter | null;
  if (flowDomain && VALID_FLOW_DOMAINS.has(flowDomain)) {
    store.setFlowDomain(flowDomain);
  }

  const flowTopN = Number(params.get("ftop"));
  if (Number.isFinite(flowTopN) && flowTopN >= 1 && flowTopN <= 50) {
    store.setFlowTopN(flowTopN);
  }

  if (params.get("halos") === "0") store.setShowCatalystHalos(false);
  if (params.get("modeled") === "0") store.setShowModeledFlows(false);

  const compare = params.get("compare");
  if (compare) {
    const ids = compare
      .split(",")
      .map((id) => id.trim())
      .filter((id) => nodeById.has(id))
      .slice(0, 3);
    if (ids.length > 0) store.setCompareNodes(ids);
  }

  const timeline = params.get("timeline");
  if (timeline === "1") {
    store.setTimelineEnabled(true);
  }

  const yearRaw = Number(params.get("year"));
  if (!Number.isNaN(yearRaw) && yearRaw >= 2005 && yearRaw <= 2030) {
    store.setTimelineYear(yearRaw);
  }

  const story = params.get("story");
  const chapter = Number(params.get("ch") ?? "0");
  if (story) {
    store.setStoryChapter(story, Number.isNaN(chapter) ? 0 : chapter);
  }

  const cameraParam = params.get("c");
  if (cameraParam) {
    const [lng, lat, zoom, bearing, pitch] = cameraParam.split(",").map(Number);
    const valid =
      [lng, lat, zoom, bearing, pitch].every(Number.isFinite) &&
      lng >= 56 &&
      lng <= 106 &&
      lat >= 2 &&
      lat <= 42 &&
      zoom >= 3.3 &&
      zoom <= 12.5;
    if (valid) {
      const camera = { lng, lat, zoom, bearing, pitch };
      store.setCamera(camera);
      store.flyTo(camera);
    }
  }

  const sel = params.get("sel");
  if (sel) {
    const [kind, id] = sel.split(":");
    if (kind === "node" && id && nodeById.has(id)) {
      store.setSelected({ kind: "node", id });
      const node = nodeById.get(id);
      if (node) store.flyTo({ lng: node.lng, lat: node.lat, zoom: 6.2, pitch: 26 });
    } else if (kind === "corridor" && id && corridorById.has(id)) {
      store.setSelected({ kind: "corridor", id });
    } else if (kind === "belt" && id && beltById.has(id)) {
      store.setSelected({ kind: "belt", id });
    } else if (kind === "tourism" && id && tourismById.has(id)) {
      store.setSelected({ kind: "tourism", id });
      const site = tourismById.get(id);
      if (site) store.flyTo({ lng: site.lng, lat: site.lat, zoom: 6.4, pitch: 24 });
    } else if (kind === "state" && id) {
      store.setSelected({ kind: "state", id, name: STATE_PROFILES[id]?.name ?? id });
    }
  }
}

export function syncUrlFromState() {
  if (typeof window === "undefined") return;
  const s = useAtlasStore.getState();

  const params = new URLSearchParams();
  params.set("view", s.perspective);
  if (s.lens !== "all") params.set("lens", s.lens);
  if (s.basemapMode !== "terrain") params.set("basemap", s.basemapMode);
  if (s.sectorFilter !== "all") params.set("sector", s.sectorFilter);
  if (s.eduSubFilter !== "all") params.set("edu", s.eduSubFilter);
  if (s.tourismSubFilter !== "all") params.set("tour", s.tourismSubFilter);
  if (s.showAllTiers) params.set("tiers", "all");
  if (s.spatial3DOpen) params.set("3d", "1");
  if (s.researchOpen) params.set("research", "1");
  if (s.stateShading !== "standard") params.set("shading", s.stateShading);
  if (s.flowMode !== "static") params.set("flows", s.flowMode);
  if (s.flowScope !== "selected") params.set("fscope", s.flowScope);
  if (s.flowDomain !== "all") params.set("fdomain", s.flowDomain);
  if (s.flowTopN !== 15) params.set("ftop", String(s.flowTopN));
  if (!s.showCatalystHalos) params.set("halos", "0");
  if (!s.showModeledFlows) params.set("modeled", "0");
  if (s.compareNodeIds.length > 0) params.set("compare", s.compareNodeIds.join(","));
  const c = s.camera;
  if (
    Math.abs(c.lng - INDIA_DEFAULT_CAMERA.lng) > 0.01 ||
    Math.abs(c.lat - INDIA_DEFAULT_CAMERA.lat) > 0.01 ||
    Math.abs(c.zoom - INDIA_DEFAULT_CAMERA.zoom) > 0.01 ||
    Math.abs((c.bearing ?? 0) - INDIA_DEFAULT_CAMERA.bearing) > 0.5 ||
    Math.abs((c.pitch ?? 0) - INDIA_DEFAULT_CAMERA.pitch) > 0.5
  ) {
    params.set(
      "c",
      [c.lng, c.lat, c.zoom, c.bearing ?? 0, c.pitch ?? 0]
        .map((v) => String(Number(v.toFixed(2))))
        .join(","),
    );
  }
  if (s.theme !== "light") params.set("theme", s.theme);
  if (s.timelineEnabled) {
    params.set("timeline", "1");
    params.set("year", String(s.timelineYear));
  }
  if (s.perspective === "stories") {
    params.set("story", s.activeStoryId);
    params.set("ch", String(s.activeChapterIndex));
  }
  if (s.perspective === "briefs") {
    params.set("brief", s.activeBriefId);
  }
  if (s.selected) {
    params.set("sel", `${s.selected.kind}:${s.selected.id}`);
  }

  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, "", nextUrl);
}
