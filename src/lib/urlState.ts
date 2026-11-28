import { STATE_PROFILES } from "@/data/states";
import { beltById, briefById, corridorById, nodeById } from "@/lib/graphIndex";
import type {
  FlowDisplayMode,
  LensPreset,
  Perspective,
  SectorGroup,
  StateShadingMode,
} from "@/lib/schemas";
import { type ThemeMode, useAtlasStore } from "@/lib/store";

const VALID_LENSES = new Set<LensPreset>([
  "all",
  "resources",
  "industry_freight",
  "education_talent",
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
]);

const VALID_FLOW_MODES = new Set<FlowDisplayMode>(["off", "static", "pulse"]);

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

  const lens = params.get("lens") as LensPreset | null;
  if (lens && VALID_LENSES.has(lens)) {
    store.setLens(lens);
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
    } else if (kind === "state" && id) {
      store.setSelected({ kind: "state", id, name: STATE_PROFILES[id]?.name ?? id });
    }
  }

  if ([...params.keys()].length > 0) {
    store.dismissLanding();
  }
}

export function syncUrlFromState() {
  if (typeof window === "undefined") return;
  const s = useAtlasStore.getState();
  if (s.showLanding) return;

  const params = new URLSearchParams();
  params.set("view", s.perspective);
  if (s.lens !== "all") params.set("lens", s.lens);
  if (s.sectorFilter !== "all") params.set("sector", s.sectorFilter);
  if (s.stateShading !== "standard") params.set("shading", s.stateShading);
  if (s.flowMode !== "static") params.set("flows", s.flowMode);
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
