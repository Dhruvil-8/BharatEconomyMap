import { Clock, Compass, Layers, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { memo, useEffect, useMemo, useState } from "react";
import { matchesEduSubFilter, matchesTourismFilters } from "@/components/map/layerBuilders";
import { INFRA_CORRIDORS } from "@/data/corridors";
import { ECONOMIC_NODES } from "@/data/nodes";
import { stateMacroByCode } from "@/data/stateMacroMetrics";
import { STATE_PROFILES } from "@/data/states";
import { TOURISM_SITES } from "@/data/tourism";
import { nodesByStateCode } from "@/lib/graphIndex";
import type {
  BasemapMode,
  EduSubFilter,
  FlowDisplayMode,
  FlowDomainFilter,
  FlowScope,
  LayerState,
  LensPreset,
  SectorGroup,
  TourismSubFilter,
} from "@/lib/schemas";
import { ALL_LAYERS_ON, useAtlasStore } from "@/lib/store";
import { rampCss, SHADING_GROUPS } from "@/lib/visualTokens";

const LENS_OPTIONS: Array<{ id: LensPreset; label: string }> = [
  { id: "all", label: "Overview" },
  { id: "resources", label: "Resources & Agri" },
  { id: "industry_freight", label: "Industry" },
  { id: "infra_evolution", label: "Infra" },
  { id: "education_talent", label: "Education & Talent" },
  { id: "tourism", label: "Tourism & Heritage" },
];

const SECTOR_OPTIONS: Array<{ id: SectorGroup; label: string; short: string }> = [
  { id: "all", label: "All Sectors", short: "All" },
  { id: "auto_engineering", label: "Auto & Engineering", short: "Auto" },
  { id: "semicon_electronics", label: "Semicon & Electronics", short: "Semicon" },
  { id: "pharma_biotech", label: "Pharma & Biotech", short: "Pharma" },
  { id: "steel_minerals", label: "Steel & Minerals", short: "Steel" },
  { id: "it_gcc", label: "IT, R&D & GCCs", short: "IT / GCC" },
  { id: "textiles", label: "Textiles & Apparel", short: "Textiles" },
  { id: "agri_plantations", label: "Agri, Tea & Spices", short: "Agri" },
];

const MILESTONES = [
  { year: 2005, label: "2005", note: "Legacy Rail Trunks & Early Golden Quad" },
  { year: 2015, label: "2015", note: "Golden Quad & Early Industrial Corridors" },
  { year: 2025, label: "2025", note: "WDFC, EDFC & Samruddhi Live" },
  { year: 2030, label: "2030", note: "Vadhavan Port, DME, CBIC & ECIC" },
];

const LAYER_GROUPS: Array<{
  title: string;
  swatchClass: string;
  items: Array<{ key: keyof LayerState; label: string }>;
}> = [
  {
    title: "Agriculture & Resources",
    swatchClass: "rounded-full bg-[var(--pillar-resources)]",
    items: [
      { key: "resourceBelts", label: "Crop & Mineral Belts" },
      { key: "resourceHubs", label: "Mandi & Ore Hubs" },
      { key: "flowResourceToIndustry", label: "Input Flows" },
    ],
  },
  {
    title: "Industry & Exports",
    swatchClass: "rounded-[2px] bg-[var(--pillar-industry)]",
    items: [
      { key: "industryClusters", label: "Manufacturing" },
      { key: "itGccHubs", label: "IT & GCCs" },
      { key: "flowGoodsToGateway", label: "Export Flows" },
    ],
  },
  {
    title: "Education & Skills",
    swatchClass: "bg-[var(--pillar-education)] [clip-path:polygon(50%_0%,100%_100%,0%_100%)]",
    items: [
      { key: "educationInstitutes", label: "Campuses & ITIs" },
      { key: "flowTalentToCluster", label: "Talent Flows" },
    ],
  },
  {
    title: "Tourism & Heritage (150)",
    swatchClass: "rounded-full bg-amber-600",
    items: [
      { key: "tourismCircuits", label: "Master Layer" },
      { key: "tourismCulturalRoyal", label: "Royal (15)" },
      { key: "tourismAyurvedaWellness", label: "Ayurveda (10)" },
      { key: "tourismUnesco", label: "UNESCO" },
      { key: "tourismTreksNature", label: "Treks & Wild" },
      { key: "tourismJyotirlingas", label: "Jyotirlingas" },
      { key: "tourismCharDham", label: "Char Dham" },
      { key: "tourismScriptural", label: "Scriptural" },
      { key: "tourismShaktiPeethas", label: "51 Shakti Peethas" },
    ],
  },
  {
    title: "Gateways, Rivers & Infra",
    swatchClass: "rounded-full border-2 border-[var(--pillar-city)] bg-transparent",
    items: [
      { key: "cityGateways", label: "Cities & Ports" },
      { key: "flowCapitalHq", label: "Capital HQs" },
      { key: "rivers", label: "Rivers" },
      { key: "corridorsRailFoundation", label: "Rail & GQ" },
      { key: "corridorsExpresswaysDfc", label: "DFC & Expr" },
      { key: "corridorsPipeline2030", label: "2030 Pipeline" },
    ],
  },
];

type PopoverKind = "layers" | "directory" | null;
type ControlTab = "layers" | "filters" | "map";
type DirectoryTab = "states" | "industry" | "education" | "gateways" | "tourism";

const BASEMAP_OPTIONS: Array<{ id: BasemapMode; label: string }> = [
  { id: "editorial", label: "Editorial" },
  { id: "topo", label: "Topo" },
  { id: "satellite", label: "Satellite" },
];

const EDU_SUBFILTER_OPTIONS: Array<{ id: EduSubFilter; label: string }> = [
  { id: "all", label: "All Campuses" },
  { id: "iit", label: "IITs (23)" },
  { id: "iim", label: "IIMs (21)" },
  { id: "university_nit", label: "Univs / NITs" },
  { id: "iti_nsti", label: "ITIs / NSTIs" },
];

const TOURISM_SUBFILTER_OPTIONS: Array<{ id: TourismSubFilter; label: string }> = [
  { id: "all", label: "All (150)" },
  { id: "cultural_royal", label: "Royal & Culture" },
  { id: "ayurveda_wellness", label: "Ayurveda & Yoga" },
  { id: "unesco_heritage", label: "UNESCO" },
  { id: "treks_nature", label: "Treks & Wildlife" },
  { id: "jyotirlinga", label: "Jyotirlingas" },
  { id: "char_dham", label: "Char Dham" },
  { id: "scriptural_pilgrimage", label: "Scriptural" },
  { id: "shakti_peetha", label: "51 Shakti Peethas" },
];

const ALL_SHADING_ITEMS = SHADING_GROUPS.flatMap((g) => g.items);

const FLOW_MODES: Array<{ id: FlowDisplayMode; label: string }> = [
  { id: "off", label: "Off" },
  { id: "static", label: "Lines" },
  { id: "pulse", label: "Pulse" },
];

const FLOW_SCOPES: Array<{ id: FlowScope; label: string; title: string }> = [
  {
    id: "selected",
    label: "Inspect",
    title: "Only relationships of the entity you are inspecting",
  },
  { id: "explore", label: "Overview", title: "Show the strongest flows across India" },
];

const FLOW_DOMAINS: Array<{ id: FlowDomainFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "resource_to_industry", label: "Inputs" },
  { id: "goods_to_gateway", label: "Freight" },
  { id: "talent_to_cluster", label: "Talent" },
  { id: "capital_hq_link", label: "Capital" },
];

function BottomDockCapsuleImpl() {
  const perspective = useAtlasStore((s) => s.perspective);
  const theme = useAtlasStore((s) => s.theme);
  const lens = useAtlasStore((s) => s.lens);
  const basemapMode = useAtlasStore((s) => s.basemapMode);
  const sectorFilter = useAtlasStore((s) => s.sectorFilter);
  const eduSubFilter = useAtlasStore((s) => s.eduSubFilter);
  const tourismSubFilter = useAtlasStore((s) => s.tourismSubFilter);
  const stateShading = useAtlasStore((s) => s.stateShading);
  const layers = useAtlasStore((s) => s.layers);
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

  const setLens = useAtlasStore((s) => s.setLens);
  const setBasemapMode = useAtlasStore((s) => s.setBasemapMode);
  const setSectorFilter = useAtlasStore((s) => s.setSectorFilter);
  const setEduSubFilter = useAtlasStore((s) => s.setEduSubFilter);
  const setTourismSubFilter = useAtlasStore((s) => s.setTourismSubFilter);
  const setStateShading = useAtlasStore((s) => s.setStateShading);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);
  const setLayers = useAtlasStore((s) => s.setLayers);
  const resetLayersAndFilters = useAtlasStore((s) => s.resetLayersAndFilters);
  const setTimelineEnabled = useAtlasStore((s) => s.setTimelineEnabled);
  const setTimelineYear = useAtlasStore((s) => s.setTimelineYear);
  const setShowCatalystHalos = useAtlasStore((s) => s.setShowCatalystHalos);
  const setShowModeledFlows = useAtlasStore((s) => s.setShowModeledFlows);
  const setShowAllTiers = useAtlasStore((s) => s.setShowAllTiers);
  const setFlowMode = useAtlasStore((s) => s.setFlowMode);
  const setFlowScope = useAtlasStore((s) => s.setFlowScope);
  const setFlowDomain = useAtlasStore((s) => s.setFlowDomain);
  const setFlowTopN = useAtlasStore((s) => s.setFlowTopN);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [openPopover, setOpenPopover] = useState<PopoverKind>(null);
  const [controlTab, setControlTab] = useState<ControlTab>("filters");
  const [dirTab, setDirTab] = useState<DirectoryTab>("states");
  const [dirQuery, setDirQuery] = useState("");

  useEffect(() => {
    if (!openPopover) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPopover(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPopover]);

  const directoryNodes = useMemo(() => {
    const q = dirQuery.trim().toLowerCase();
    const matchesQ = (name: string, extra: string) =>
      !q || name.toLowerCase().includes(q) || extra.toLowerCase().includes(q);

    if (dirTab === "industry") {
      return ECONOMIC_NODES.filter(
        (n) =>
          n.pillar === "industry" &&
          matchesQ(n.name, `${n.stateCode} ${n.sector} ${n.regionLabel}`),
      ).sort((a, b) => b.metrics.rankWeight - a.metrics.rankWeight);
    }
    if (dirTab === "education") {
      return ECONOMIC_NODES.filter(
        (n) =>
          n.pillar === "education" &&
          matchesEduSubFilter(n, eduSubFilter) &&
          matchesQ(n.name, `${n.stateCode} ${n.regionLabel}`),
      ).sort((a, b) => b.metrics.rankWeight - a.metrics.rankWeight);
    }
    if (dirTab === "gateways") {
      return ECONOMIC_NODES.filter(
        (n) => n.pillar === "city_gateway" && matchesQ(n.name, `${n.stateCode} ${n.regionLabel}`),
      ).sort((a, b) => b.metrics.rankWeight - a.metrics.rankWeight);
    }
    return [];
  }, [dirTab, eduSubFilter, dirQuery]);

  const directoryTourism = useMemo(() => {
    if (dirTab !== "tourism") return [];
    const q = dirQuery.trim().toLowerCase();
    return TOURISM_SITES.filter((t) => {
      if (!matchesTourismFilters(t, ALL_LAYERS_ON, tourismSubFilter)) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.stateName.toLowerCase().includes(q) ||
        t.circuitTag.toLowerCase().includes(q)
      );
    });
  }, [dirTab, tourismSubFilter, dirQuery]);

  const directoryStates = useMemo(() => {
    const q = dirQuery.trim().toLowerCase();
    return Object.values(STATE_PROFILES)
      .filter(
        (st) =>
          !q ||
          st.name.toLowerCase().includes(q) ||
          st.code.toLowerCase().includes(q) ||
          st.economicRole.toLowerCase().includes(q),
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [dirQuery]);

  if (perspective !== "atlas") return null;

  const activeCorridors = INFRA_CORRIDORS.filter(
    (c) => c.commissionedYear === null || c.commissionedYear <= timelineYear,
  ).length;
  const activeGateways = ECONOMIC_NODES.filter(
    (n) =>
      n.status !== "operational" &&
      n.commissionedYear !== null &&
      n.commissionedYear <= timelineYear,
  ).length;
  const currentMilestone =
    MILESTONES.find((m) => timelineYear <= m.year) ?? MILESTONES[MILESTONES.length - 1];
  const activeShadingOption = ALL_SHADING_ITEMS.find((s) => s.id === stateShading);

  const hasActiveFilter =
    sectorFilter !== "all" ||
    eduSubFilter !== "all" ||
    tourismSubFilter !== "all" ||
    stateShading !== "standard" ||
    basemapMode !== "editorial" ||
    showAllTiers;

  const toggleGroupAll = (items: Array<{ key: keyof LayerState }>) => {
    const allOn = items.every((it) => layers[it.key]);
    const patch: Partial<LayerState> = {};
    for (const it of items) {
      patch[it.key] = !allOn;
    }
    setLayers(patch);
  };

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-3 z-20 flex flex-col items-center px-3 transition-all sm:bottom-4 ${
        selected ? "lg:pr-[436px]" : ""
      }`}
    >
      {/* Active Filter Summary Strip (Always visible when any filter/shading/basemap is active) */}
      {hasActiveFilter && (
        <div className="editorial-panel pointer-events-auto mb-1.5 flex max-w-[95vw] flex-wrap items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[10px]">
          <span className="px-1 font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Active:
          </span>
          {basemapMode !== "editorial" && (
            <button
              type="button"
              onClick={() => setBasemapMode("editorial")}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
            >
              <span>Basemap: {basemapMode === "topo" ? "Topo" : "Satellite"}</span>
              <X className="h-2.5 w-2.5 text-[var(--text-muted)]" />
            </button>
          )}
          {stateShading !== "standard" && activeShadingOption && (
            <button
              type="button"
              onClick={() => setStateShading("standard")}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--pillar-industry)]/40 bg-[var(--pillar-industry)]/10 px-2 py-0.5 font-medium text-[var(--pillar-industry)] hover:bg-[var(--pillar-industry)]/15"
            >
              <span>Shading: {activeShadingOption.label}</span>
              <X className="h-2.5 w-2.5" />
            </button>
          )}
          {sectorFilter !== "all" && (
            <button
              type="button"
              onClick={() => setSectorFilter("all")}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--pillar-industry)]/40 bg-[var(--pillar-industry)]/10 px-2 py-0.5 font-medium text-[var(--pillar-industry)] hover:bg-[var(--pillar-industry)]/15"
            >
              <span>
                Sector: {SECTOR_OPTIONS.find((s) => s.id === sectorFilter)?.short ?? sectorFilter}
              </span>
              <X className="h-2.5 w-2.5" />
            </button>
          )}
          {eduSubFilter !== "all" && (
            <button
              type="button"
              onClick={() => setEduSubFilter("all")}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--pillar-education)]/40 bg-[var(--pillar-education)]/10 px-2 py-0.5 font-medium text-[var(--pillar-education)] hover:bg-[var(--pillar-education)]/15"
            >
              <span>
                Edu:{" "}
                {EDU_SUBFILTER_OPTIONS.find((e) => e.id === eduSubFilter)?.label ?? eduSubFilter}
              </span>
              <X className="h-2.5 w-2.5" />
            </button>
          )}
          {tourismSubFilter !== "all" && (
            <button
              type="button"
              onClick={() => setTourismSubFilter("all")}
              className="inline-flex items-center gap-1 rounded-full border border-amber-600/40 bg-amber-600/10 px-2 py-0.5 font-medium text-amber-700 hover:bg-amber-600/15 dark:text-amber-400"
            >
              <span>
                Tourism:{" "}
                {TOURISM_SUBFILTER_OPTIONS.find((t) => t.id === tourismSubFilter)?.label ??
                  tourismSubFilter}
              </span>
              <X className="h-2.5 w-2.5" />
            </button>
          )}
          {showAllTiers && (
            <button
              type="button"
              onClick={() => setShowAllTiers(false)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
            >
              <span>All {ECONOMIC_NODES.length} Hubs</span>
              <X className="h-2.5 w-2.5 text-[var(--text-muted)]" />
            </button>
          )}
          <button
            type="button"
            onClick={resetLayersAndFilters}
            className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            title="Clear all filters and reset layers"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            <span>Reset</span>
          </button>
        </div>
      )}

      {/* Context-sensitive 1-click Sub-Filter Bar */}
      {lens === "industry_freight" && (
        <div className="editorial-panel pointer-events-auto mb-1.5 flex max-w-[95vw] flex-wrap items-center justify-center gap-1 rounded-full px-2.5 py-1">
          <span className="px-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Sector:
          </span>
          {SECTOR_OPTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSectorFilter(sec.id)}
              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                sectorFilter === sec.id
                  ? "border-[var(--pillar-industry)] bg-[var(--pillar-industry)] text-white"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              {sec.short}
            </button>
          ))}
        </div>
      )}

      {lens === "education_talent" && (
        <div className="editorial-panel pointer-events-auto mb-1.5 flex flex-wrap items-center justify-center gap-1 rounded-full px-2.5 py-1">
          <span className="px-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Institutes:
          </span>
          {EDU_SUBFILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setEduSubFilter(opt.id)}
              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                eduSubFilter === opt.id
                  ? "border-[var(--pillar-education)] bg-[var(--pillar-education)] text-white"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {lens === "tourism" && (
        <div className="editorial-panel pointer-events-auto mb-1.5 flex max-w-[95vw] flex-wrap items-center justify-center gap-1 rounded-full px-2.5 py-1">
          <span className="px-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Circuits:
          </span>
          {TOURISM_SUBFILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTourismSubFilter(opt.id)}
              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                tourismSubFilter === opt.id
                  ? "border-amber-600 bg-amber-600 text-white"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* Compact Color-Scale & Tourism Legend Strip */}
      {((activeShadingOption && activeShadingOption.id !== "standard") || lens === "tourism") && (
        <div className="editorial-panel pointer-events-auto mb-1.5 flex max-w-[95vw] flex-wrap items-center justify-center gap-3 rounded-full px-3 py-1 text-[10px] font-medium text-[var(--text-secondary)]">
          {activeShadingOption && activeShadingOption.id !== "standard" && (
            <div className="flex items-center gap-2">
              {activeShadingOption.thresholds && (
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  <span className="mr-1 text-[9px] text-[var(--text-muted)]">Low</span>
                  {rampCss(activeShadingOption, theme).map((c) => (
                    <span
                      key={c}
                      className="inline-block h-2.5 w-3 first:rounded-l last:rounded-r"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <span className="ml-1 text-[9px] text-[var(--text-muted)]">High</span>
                </div>
              )}
              <span>{activeShadingOption.legend}</span>
            </div>
          )}
          {lens === "tourism" && (
            <div className="flex items-center gap-2.5 text-[10px]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#c2592b]" />
                Sacred / Pilgrimage
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#b48220]" />
                UNESCO &amp; Royal
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#2e7d5b]" />
                Wellness &amp; Treks
              </span>
            </div>
          )}
        </div>
      )}

      {/* Simplified 3-Tab Layers, Filters & Map Popover */}
      {openPopover === "layers" && (
        <div className="editorial-panel pointer-events-auto mb-2 w-[400px] max-w-[94vw] overflow-hidden rounded-xl">
          <div className="flex items-center justify-between border-b border-[var(--border-panel)] px-3.5 py-2">
            <div className="flex items-center gap-1">
              {(
                [
                  ["filters", "Filters"],
                  ["layers", "Layers"],
                  ["map", "Map & Shading"],
                ] as Array<[ControlTab, string]>
              ).map(([tid, tlabel]) => (
                <button
                  key={tid}
                  type="button"
                  onClick={() => setControlTab(tid)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    controlTab === tid
                      ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tlabel}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetLayersAndFilters}
                className="rounded px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                title="Reset all filters and layers"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
                aria-label="Close layers and filters menu"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="thin-scroll max-h-[52vh] space-y-3 overflow-y-auto p-3.5">
            {controlTab === "filters" && (
              <>
                <div className="flex items-center justify-between rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-3 py-2">
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--text-primary)]">
                      Show All {ECONOMIC_NODES.length} Economic Hubs
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      Bypass zoom-tier hiding at national view
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={showAllTiers}
                    onChange={() => setShowAllTiers(!showAllTiers)}
                    className="h-3.5 w-3.5 accent-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Industry Sector
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {SECTOR_OPTIONS.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setSectorFilter(sec.id)}
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                          sectorFilter === sec.id
                            ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                            : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                        }`}
                      >
                        {sec.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[var(--border-panel)] pt-2.5">
                  <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Education &amp; Skilling
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {EDU_SUBFILTER_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setEduSubFilter(opt.id)}
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                          eduSubFilter === opt.id
                            ? "border-[var(--pillar-education)] bg-[var(--pillar-education)] text-white"
                            : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[var(--border-panel)] pt-2.5">
                  <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Tourism &amp; Heritage Circuit
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {TOURISM_SUBFILTER_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTourismSubFilter(opt.id)}
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                          tourismSubFilter === opt.id
                            ? "border-amber-600 bg-amber-600 text-white"
                            : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[var(--border-panel)] pt-2">
                  <label className="flex cursor-pointer items-center justify-between text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                    <span>Show modeled estimates (dashed arcs)</span>
                    <input
                      type="checkbox"
                      checked={showModeledFlows}
                      onChange={() => setShowModeledFlows(!showModeledFlows)}
                      className="h-3 w-3 accent-[var(--text-primary)]"
                    />
                  </label>
                </div>
              </>
            )}

            {controlTab === "layers" && (
              <div className="space-y-2.5">
                {LAYER_GROUPS.map((group) => {
                  const allOn = group.items.every((it) => layers[it.key]);
                  return (
                    <div
                      key={group.title}
                      className="rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)]/50 p-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleGroupAll(group.items)}
                        className="mb-1.5 flex w-full items-center justify-between text-left"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-block h-2.5 w-2.5 shrink-0 ${group.swatchClass}`}
                          />
                          <span className="text-[11px] font-semibold text-[var(--text-primary)]">
                            {group.title}
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-[var(--text-muted)]">
                          {allOn ? "All On" : "Toggle All"}
                        </span>
                      </button>
                      <div className="flex flex-wrap gap-1">
                        {group.items.map((item) => (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => toggleLayer(item.key)}
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              layers[item.key]
                                ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                                : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {controlTab === "map" && (
              <>
                <div>
                  <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Basemap Style
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {BASEMAP_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBasemapMode(opt.id)}
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                          basemapMode === opt.id
                            ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                            : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {SHADING_GROUPS.map((grp) => (
                  <div key={grp.group} className="border-t border-[var(--border-panel)] pt-2.5">
                    <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      {grp.group}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {grp.items.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setStateShading(opt.id)}
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                            stateShading === opt.id
                              ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                              : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {openPopover === "directory" && (
        <div className="editorial-panel pointer-events-auto mb-2 w-[450px] max-w-[94vw] overflow-hidden rounded-xl">
          <div className="flex items-center justify-between border-b border-[var(--border-panel)] px-3.5 py-2.5">
            <span className="text-xs font-semibold text-[var(--text-primary)]">
              Explore India Directory
            </span>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2 h-3 w-3 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={dirQuery}
                  onChange={(e) => setDirQuery(e.target.value)}
                  placeholder="Quick filter..."
                  className="w-32 rounded-full border border-[var(--border-panel)] bg-[var(--bg-subtle)] py-0.5 pr-2 pl-6 text-[11px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:w-40"
                />
              </div>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
                aria-label="Close explore directory"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 border-b border-[var(--border-panel)] bg-[var(--bg-subtle)] px-3 py-1.5">
            {(
              [
                ["states", "States (36)"],
                ["industry", "Industry"],
                ["education", "Education"],
                ["gateways", "Ports & Cities"],
                ["tourism", "Tourism (150)"],
              ] as Array<[DirectoryTab, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setDirTab(id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  dirTab === id
                    ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {dirTab === "education" && (
            <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border-panel)] px-3 py-1.5">
              {EDU_SUBFILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setEduSubFilter(opt.id)}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                    eduSubFilter === opt.id
                      ? "border-[var(--pillar-education)] bg-[var(--pillar-education)] text-white"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {dirTab === "tourism" && (
            <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border-panel)] px-3 py-1.5">
              {TOURISM_SUBFILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTourismSubFilter(opt.id)}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                    tourismSubFilter === opt.id
                      ? "border-amber-600 bg-amber-600 text-white"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          <div className="thin-scroll max-h-[48vh] divide-y divide-[var(--border-panel)] overflow-y-auto">
            {dirTab === "states" &&
              directoryStates.map((st) => {
                const firstNode = (nodesByStateCode.get(st.code) ?? [])[0];
                const macro = stateMacroByCode.get(st.code);
                return (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => {
                      setSelected({ kind: "state", id: st.code, name: st.name });
                      if (firstNode) {
                        flyTo({ lng: firstNode.lng, lat: firstNode.lat, zoom: 5.7, pitch: 22 });
                      } else if (macro) {
                        flyTo({
                          lng: macro.centroid.lng,
                          lat: macro.centroid.lat,
                          zoom: 6.2,
                          pitch: 22,
                        });
                      }
                      setOpenPopover(null);
                    }}
                    className="flex w-full items-start justify-between gap-2 px-3.5 py-2 text-left transition-colors hover:bg-[var(--bg-hover)]"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--text-primary)]">
                        {st.name}
                      </div>
                      <div className="truncate text-[11px] text-[var(--text-muted)]">
                        {st.economicRole}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {macro && (
                        <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                          ₹{macro.gsdp_lakh_cr.toFixed(1)}L Cr
                        </span>
                      )}
                      <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                        {st.code}
                      </span>
                    </div>
                  </button>
                );
              })}

            {dirTab === "tourism" &&
              directoryTourism.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    if (lens !== "tourism") setLens("tourism");
                    setSelected({ kind: "tourism", id: t.id });
                    flyTo({ lng: t.lng, lat: t.lat, zoom: 6.6, pitch: 24 });
                    setOpenPopover(null);
                  }}
                  className="flex w-full items-start justify-between gap-2 px-3.5 py-2 text-left transition-colors hover:bg-[var(--bg-hover)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                      {t.name}
                    </div>
                    <div className="truncate text-[11px] text-[var(--text-muted)]">
                      {t.circuitTag} · {t.districtOrRegion}
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
                    {t.stateName}
                  </span>
                </button>
              ))}

            {dirTab !== "states" &&
              dirTab !== "tourism" &&
              directoryNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setSelected({ kind: "node", id: node.id });
                    flyTo({ lng: node.lng, lat: node.lat, zoom: 6.4, pitch: 24 });
                    setOpenPopover(null);
                  }}
                  className="flex w-full items-start justify-between gap-2 px-3.5 py-2 text-left transition-colors hover:bg-[var(--bg-hover)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                      {node.name}
                    </div>
                    <div className="truncate text-[11px] text-[var(--text-muted)]">
                      {node.anchorOrganizations?.slice(0, 3).join(", ") ?? node.regionLabel}
                    </div>
                  </div>
                  <span className="font-mono-tabular shrink-0 text-[10px] text-[var(--text-muted)]">
                    {node.stateCode}
                  </span>
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Unified Bottom Floating Capsule */}
      <div className="editorial-panel pointer-events-auto max-w-[96vw] overflow-hidden rounded-2xl">
        {/* Integrated Timeline Shelf (when Infra Timeline active) */}
        {timelineEnabled && (
          <div className="border-b border-[var(--border-panel)] bg-[var(--bg-subtle)]/75 px-4 py-2.5">
            <div className="mb-1 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  Infra Evolution
                </span>
                <span className="font-mono-tabular rounded bg-[var(--pillar-pipeline)]/15 px-1.5 py-0.5 text-[11px] font-semibold text-[var(--pillar-pipeline)]">
                  {timelineYear}
                </span>
                <span className="hidden text-[11px] text-[var(--text-secondary)] sm:inline">
                  {currentMilestone.note}
                </span>
              </div>

              <label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={showCatalystHalos}
                  onChange={() => setShowCatalystHalos(!showCatalystHalos)}
                  className="h-3 w-3 accent-[var(--pillar-pipeline)]"
                />
                <span>25–50 km halos</span>
              </label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="range"
                min={2005}
                max={2030}
                step={1}
                value={timelineYear}
                onChange={(e) => setTimelineYear(Number(e.target.value))}
                aria-label="Infrastructure evolution year"
                className="w-full cursor-pointer accent-[var(--pillar-pipeline)]"
              />
              <div className="flex shrink-0 items-center gap-1">
                {MILESTONES.map((m) => (
                  <button
                    key={m.year}
                    type="button"
                    onClick={() => setTimelineYear(m.year)}
                    className={`font-mono-tabular rounded px-1.5 py-0.5 text-[10px] transition-colors ${
                      timelineYear === m.year
                        ? "bg-[var(--text-primary)] font-semibold text-[var(--bg-panel-solid)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <span className="font-mono-tabular hidden shrink-0 text-[10px] text-[var(--text-muted)] md:inline">
                {activeCorridors}/{INFRA_CORRIDORS.length} · +{activeGateways} gateways
              </span>
            </div>
          </div>
        )}

        {/* Primary Capsule Row */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1.5 sm:gap-2 sm:px-3">
          {/* Quick Lens Pills */}
          <div className="flex items-center gap-0.5 overflow-x-auto">
            {LENS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLens(opt.id)}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  lens === opt.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-[var(--border-hairline)] sm:inline-block" />

          {/* Action Controls inside same Capsule */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setOpenPopover(openPopover === "directory" ? null : "directory")}
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                openPopover === "directory"
                  ? "border-[var(--text-primary)] bg-[var(--bg-hover)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Explore</span>
            </button>

            <button
              type="button"
              onClick={() => setOpenPopover(openPopover === "layers" ? null : "layers")}
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                openPopover === "layers" || hasActiveFilter
                  ? "border-[var(--pillar-industry)] bg-[var(--pillar-industry)]/10 text-[var(--pillar-industry)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{hasActiveFilter ? "Filtered" : "Layers & Filters"}</span>
            </button>

            <fieldset
              className="inline-flex items-center rounded-full border border-[var(--border-hairline)] p-0.5"
              aria-label="Economic flow display mode"
              title="Toggle economic flow lines: Off, static Lines, or animated Pulse"
            >
              <span className="hidden px-1.5 text-[10px] font-medium text-[var(--text-muted)] sm:inline">
                Flows
              </span>
              {FLOW_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setFlowMode(m.id)}
                  aria-pressed={flowMode === m.id}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${
                    flowMode === m.id
                      ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </fieldset>

            <button
              type="button"
              onClick={() => setTimelineEnabled(!timelineEnabled)}
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                timelineEnabled
                  ? "border-[var(--pillar-pipeline)] bg-[var(--pillar-pipeline)]/12 text-[var(--pillar-pipeline)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
              title="Toggle 2005–2030 infrastructure timeline"
            >
              <Clock className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {timelineEnabled ? `${timelineYear}` : "Timeline"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpenPopover(openPopover === "layers" ? null : "layers")}
              className="hidden items-center gap-1 rounded-full border border-[var(--border-hairline)] px-2 py-1 text-[10px] text-[var(--text-muted)] hover:bg-[var(--bg-hover)] sm:inline-flex"
              title="Open Map Style & Legend"
              aria-label="Map style and legend"
            >
              <Layers className="h-3 w-3" />
            </button>
          </div>
        </div>

        {flowMode !== "off" && (
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-[var(--border-hairline)] px-3 py-1.5 text-[10px]">
            <span className="font-medium text-[var(--text-muted)]">Show flows for</span>
            <fieldset
              className="inline-flex items-center rounded-full border border-[var(--border-hairline)] p-0.5"
              aria-label="Flow scope"
            >
              {FLOW_SCOPES.map((scope) => (
                <button
                  key={scope.id}
                  type="button"
                  onClick={() => setFlowScope(scope.id)}
                  title={scope.title}
                  aria-pressed={flowScope === scope.id}
                  className={`rounded-full px-2 py-0.5 font-medium transition-colors ${
                    flowScope === scope.id
                      ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {scope.label}
                </button>
              ))}
            </fieldset>
            <span className="text-[var(--text-muted)]">
              {flowScope === "selected"
                ? selected
                  ? "relationships of the selected entity"
                  : "select a hub, state or corridor to reveal its links"
                : "strongest links across India"}
            </span>
            {flowScope === "explore" && (
              <>
                <fieldset
                  className="inline-flex flex-wrap items-center gap-0.5 rounded-full border border-[var(--border-hairline)] p-0.5"
                  aria-label="Flow domain"
                >
                  {FLOW_DOMAINS.map((domain) => (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => setFlowDomain(domain.id)}
                      aria-pressed={flowDomain === domain.id}
                      className={`rounded-full px-1.5 py-0.5 transition-colors ${
                        flowDomain === domain.id
                          ? "bg-[var(--bg-hover)] text-[var(--text-primary)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {domain.label}
                    </button>
                  ))}
                </fieldset>
                <label className="flex items-center gap-1 text-[var(--text-muted)]">
                  Top
                  <select
                    value={flowTopN}
                    onChange={(e) => setFlowTopN(Number(e.target.value))}
                    aria-label="Number of flows to show"
                    className="rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-1 py-0.5 text-[10px] text-[var(--text-primary)]"
                  >
                    {[10, 15, 25, 50].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export const BottomDockCapsule = memo(BottomDockCapsuleImpl);
