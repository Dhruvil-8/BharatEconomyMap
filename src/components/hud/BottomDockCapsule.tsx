import { Clock, Compass, Layers, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { INFRA_CORRIDORS } from "@/data/corridors";
import { ECONOMIC_NODES } from "@/data/nodes";
import { STATE_PROFILES } from "@/data/states";
import { nodesByStateCode } from "@/lib/graphIndex";
import type {
  FlowDisplayMode,
  LayerState,
  LensPreset,
  SectorGroup,
  StateShadingMode,
} from "@/lib/schemas";
import { useAtlasStore } from "@/lib/store";

const LENS_OPTIONS: Array<{ id: LensPreset; label: string }> = [
  { id: "all", label: "All Flows" },
  { id: "resources", label: "Resources & Agri" },
  { id: "industry_freight", label: "Industry" },
  { id: "education_talent", label: "Education & Talent" },
  { id: "tourism_skills", label: "Skills & Tourism" },
  { id: "infra_evolution", label: "Infra" },
];

const SECTOR_OPTIONS: Array<{ id: SectorGroup; label: string }> = [
  { id: "all", label: "All Sectors" },
  { id: "auto_engineering", label: "Auto & Engineering" },
  { id: "semicon_electronics", label: "Semicon & Electronics" },
  { id: "pharma_biotech", label: "Pharma & Biotech" },
  { id: "steel_minerals", label: "Steel & Minerals" },
  { id: "it_gcc", label: "IT, R&D & GCCs" },
  { id: "textiles", label: "Textiles & Apparel" },
  { id: "agri_plantations", label: "Agri, Tea & Spices" },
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
    title: "Agriculture & Natural Resources",
    swatchClass: "rounded-full bg-[var(--pillar-resources)]",
    items: [
      { key: "resourceBelts", label: "Crop, Plantation & Mineral Belts" },
      { key: "resourceHubs", label: "Primary Extraction & Mandi Hubs" },
      { key: "flowResourceToIndustry", label: "Input Flows -> Industry" },
    ],
  },
  {
    title: "Industry Clusters & Anchor Firms",
    swatchClass: "rounded-[2px] bg-[var(--pillar-industry)]",
    items: [
      { key: "industryClusters", label: "Manufacturing Clusters" },
      { key: "itGccHubs", label: "IT, R&D & GCC Hubs" },
      { key: "flowGoodsToGateway", label: "Goods & Exports -> Gateways" },
    ],
  },
  {
    title: "Top Education, Skills & Tourism",
    swatchClass: "bg-[var(--pillar-education)] [clip-path:polygon(50%_0%,100%_100%,0%_100%)]",
    items: [
      { key: "educationInstitutes", label: "IITs, IIMs, BITS, AIIMS, NITs" },
      { key: "flowTalentToCluster", label: "Campus & ITI Workforce Pipelines" },
      { key: "tourismCircuits", label: "Tourism & Hospitality Value Circuits" },
    ],
  },
  {
    title: "City Clusters, Ports & Rivers",
    swatchClass: "rounded-full border-2 border-[var(--pillar-city)] bg-transparent",
    items: [
      { key: "cityGateways", label: "Metros, Seaports & Cargo Airports" },
      { key: "flowCapitalHq", label: "Corporate HQ & Capital Linkages" },
      { key: "rivers", label: "Major Indian Rivers" },
    ],
  },
  {
    title: "Infrastructure Backbone",
    swatchClass: "h-1! w-3.5! rounded-none bg-[var(--pillar-pipeline)]",
    items: [
      { key: "corridorsRailFoundation", label: "Rail Trunks & Golden Quad" },
      { key: "corridorsExpresswaysDfc", label: "DFCs, Expressways & Waterways" },
      { key: "corridorsPipeline2030", label: "2030 Industrial Corridors" },
    ],
  },
];

type PopoverKind = "layers" | "directory" | null;
type DirectoryTab = "states" | "industry" | "education" | "gateways";
type EduSubFilter = "all" | "iit" | "iim" | "other";

const SHADING_OPTIONS: Array<{ id: StateShadingMode; label: string; legend: string }> = [
  { id: "standard", label: "Standard", legend: "" },
  {
    id: "value_engine",
    label: "Economic Engine",
    legend: "Shading: Industrial & Innovation Concentration",
  },
  {
    id: "gdp_share",
    label: "GDP Share (Top 6)",
    legend: "Shading: FY25 GSDP Share (MH 13.7% -> WB 5.7%)",
  },
  {
    id: "merch_exports",
    label: "Merch Exports",
    legend: "Shading: Merchandise Exports Share (GJ 27.5% -> UP 4.5%)",
  },
  {
    id: "credit_cdr",
    label: "Bank Credit (CDR)",
    legend: "Shading: RBI Credit-to-Deposit Ratio (AP 151%, TN 115%, TG 112% vs JH 39%, OD 48%)",
  },
  {
    id: "it_exports",
    label: "IT Exports",
    legend: "Shading: STPI Software & IT/ITeS Exports (KA 45.2% -> HR 3.5%)",
  },
  {
    id: "iti_density",
    label: "ITI Workforce",
    legend: "Shading: MSDE/DGT ITI Network (UP 4.22L seats, MH 1.87L, BR 1.67L, RJ 1.28L)",
  },
  {
    id: "sfurti_clusters",
    label: "MSME SFURTI",
    legend: "Shading: Functional SFURTI Artisan Clusters (UP 43, OD 40, MP 36, AS 33, MN 19)",
  },
  {
    id: "tourism_visits",
    label: "Tourism Value",
    legend: "Shading: Tourism Visits (UP 647M dom, MH #1 Foreign 3.71M, TN 307M, KA 305M)",
  },
];

const FLOW_MODES: Array<{ id: FlowDisplayMode; label: string }> = [
  { id: "off", label: "Off" },
  { id: "static", label: "Lines" },
  { id: "pulse", label: "Pulse" },
];

export function BottomDockCapsule() {
  const perspective = useAtlasStore((s) => s.perspective);
  const showLanding = useAtlasStore((s) => s.showLanding);
  const lens = useAtlasStore((s) => s.lens);
  const sectorFilter = useAtlasStore((s) => s.sectorFilter);
  const stateShading = useAtlasStore((s) => s.stateShading);
  const layers = useAtlasStore((s) => s.layers);
  const timelineEnabled = useAtlasStore((s) => s.timelineEnabled);
  const timelineYear = useAtlasStore((s) => s.timelineYear);
  const showCatalystHalos = useAtlasStore((s) => s.showCatalystHalos);
  const showModeledFlows = useAtlasStore((s) => s.showModeledFlows);
  const flowMode = useAtlasStore((s) => s.flowMode);
  const selected = useAtlasStore((s) => s.selected);

  const setLens = useAtlasStore((s) => s.setLens);
  const setSectorFilter = useAtlasStore((s) => s.setSectorFilter);
  const setStateShading = useAtlasStore((s) => s.setStateShading);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);
  const setTimelineEnabled = useAtlasStore((s) => s.setTimelineEnabled);
  const setTimelineYear = useAtlasStore((s) => s.setTimelineYear);
  const setShowCatalystHalos = useAtlasStore((s) => s.setShowCatalystHalos);
  const setShowModeledFlows = useAtlasStore((s) => s.setShowModeledFlows);
  const setFlowMode = useAtlasStore((s) => s.setFlowMode);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [openPopover, setOpenPopover] = useState<PopoverKind>(null);
  const [dirTab, setDirTab] = useState<DirectoryTab>("states");
  const [eduFilter, setEduFilter] = useState<EduSubFilter>("all");

  const directoryNodes = useMemo(() => {
    if (dirTab === "industry") {
      return ECONOMIC_NODES.filter((n) => n.pillar === "industry").sort(
        (a, b) => b.metrics.rankWeight - a.metrics.rankWeight,
      );
    }
    if (dirTab === "education") {
      return ECONOMIC_NODES.filter((n) => {
        if (n.pillar !== "education") return false;
        if (eduFilter === "iit") return n.name.includes("IIT ");
        if (eduFilter === "iim") return n.name.includes("IIM ");
        if (eduFilter === "other") return !n.name.includes("IIT ") && !n.name.includes("IIM ");
        return true;
      }).sort((a, b) => b.metrics.rankWeight - a.metrics.rankWeight);
    }
    if (dirTab === "gateways") {
      return ECONOMIC_NODES.filter((n) => n.pillar === "city_gateway").sort(
        (a, b) => b.metrics.rankWeight - a.metrics.rankWeight,
      );
    }
    return [];
  }, [dirTab, eduFilter]);

  if (perspective !== "atlas" || showLanding) return null;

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
  const activeShadingOption = SHADING_OPTIONS.find((s) => s.id === stateShading);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-3 z-20 flex flex-col items-center px-3 transition-all sm:bottom-4 ${
        selected ? "lg:pr-[436px]" : ""
      }`}
    >
      {/* Compact State Value Shading Legend Chip */}
      {activeShadingOption && activeShadingOption.id !== "standard" && (
        <div className="editorial-panel pointer-events-auto mb-1.5 flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-medium text-[var(--text-secondary)]">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--pillar-industry)]" />
          <span>{activeShadingOption.legend}</span>
        </div>
      )}

      {/* Expandable Popovers (Layers or Directory) */}
      {openPopover === "layers" && (
        <div className="editorial-panel pointer-events-auto mb-2 w-[360px] max-w-[94vw] overflow-hidden rounded-xl">
          <div className="flex items-center justify-between border-b border-[var(--border-panel)] px-3.5 py-2.5">
            <span className="text-xs font-semibold text-[var(--text-primary)]">
              Map Layers &amp; Sector Filter
            </span>
            <button
              type="button"
              onClick={() => setOpenPopover(null)}
              className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
              aria-label="Close layers menu"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="thin-scroll max-h-[54vh] space-y-3 overflow-y-auto p-3.5">
            <div>
              <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                State Value Shading
              </div>
              <div className="flex flex-wrap gap-1">
                {SHADING_OPTIONS.map((opt) => (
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

            <div className="border-t border-[var(--border-panel)] pt-2.5">
              <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Focus by Sector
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

            <div className="space-y-2.5 border-t border-[var(--border-panel)] pt-2.5">
              {LAYER_GROUPS.map((group) => (
                <div key={group.title} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`inline-block h-2.5 w-2.5 shrink-0 ${group.swatchClass}`} />
                    <span className="text-[11px] font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </span>
                  </div>
                  <div className="space-y-0.5 pl-4">
                    {group.items.map((item) => (
                      <label
                        key={item.key}
                        className="flex cursor-pointer items-center gap-2 py-0.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <input
                          type="checkbox"
                          checked={layers[item.key]}
                          onChange={() => toggleLayer(item.key)}
                          className="h-3 w-3 accent-[var(--text-primary)]"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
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
          </div>
        </div>
      )}

      {openPopover === "directory" && (
        <div className="editorial-panel pointer-events-auto mb-2 w-[420px] max-w-[94vw] overflow-hidden rounded-xl">
          <div className="flex items-center justify-between border-b border-[var(--border-panel)] px-3.5 py-2.5">
            <span className="text-xs font-semibold text-[var(--text-primary)]">
              Explore India Directory
            </span>
            <button
              type="button"
              onClick={() => setOpenPopover(null)}
              className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
              aria-label="Close explore directory"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex gap-1 border-b border-[var(--border-panel)] bg-[var(--bg-subtle)] px-3 py-1.5">
            {(
              [
                ["states", "States"],
                ["industry", "Industry & Firms"],
                ["education", "Universities"],
                ["gateways", "Cities & Ports"],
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
            <div className="flex items-center gap-1 border-b border-[var(--border-panel)] px-3 py-1.5">
              {(
                [
                  ["all", "All"],
                  ["iit", "IITs (23)"],
                  ["iim", "IIMs (21)"],
                  ["other", "IISc / BITS / NITs"],
                ] as Array<[EduSubFilter, string]>
              ).map(([fid, flabel]) => (
                <button
                  key={fid}
                  type="button"
                  onClick={() => setEduFilter(fid)}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                    eduFilter === fid
                      ? "border-[var(--pillar-education)] bg-[var(--pillar-education)] text-white"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                  }`}
                >
                  {flabel}
                </button>
              ))}
            </div>
          )}

          <div className="thin-scroll max-h-[50vh] divide-y divide-[var(--border-panel)] overflow-y-auto">
            {dirTab === "states"
              ? Object.values(STATE_PROFILES).map((st) => {
                  const firstNode = (nodesByStateCode.get(st.code) ?? [])[0];
                  return (
                    <button
                      key={st.code}
                      type="button"
                      onClick={() => {
                        setSelected({ kind: "state", id: st.code, name: st.name });
                        if (firstNode) {
                          flyTo({ lng: firstNode.lng, lat: firstNode.lat, zoom: 5.7, pitch: 22 });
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
                          {st.anchorCompanies.slice(0, 3).join(", ")}
                        </div>
                      </div>
                      <span className="font-mono-tabular shrink-0 rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                        {st.code}
                      </span>
                    </button>
                  );
                })
              : directoryNodes.map((node) => (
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
                openPopover === "layers" || sectorFilter !== "all"
                  ? "border-[var(--pillar-industry)] bg-[var(--pillar-industry)]/10 text-[var(--pillar-industry)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{sectorFilter === "all" ? "Layers" : "Filtered"}</span>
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
                      ? m.id === "pulse"
                        ? "bg-[var(--pillar-education)] text-white"
                        : "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </fieldset>

            <button
              type="button"
              onClick={() => setTimelineEnabled(!timelineEnabled)}
              aria-pressed={timelineEnabled}
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                timelineEnabled
                  ? "border-[var(--pillar-pipeline)] bg-[var(--pillar-pipeline)] text-white"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
              title="Toggle Infrastructure Evolution Timeline (2005–2030)"
            >
              <Clock className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Timeline</span>
            </button>

            {sectorFilter !== "all" && (
              <button
                type="button"
                onClick={() => setSectorFilter("all")}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-hover)] px-2 py-1 text-[10px] font-medium text-[var(--text-primary)]"
                title="Clear sector filter"
              >
                <Layers className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
