import { ArrowUpDown, Download, Map as MapIcon, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ECONOMIC_NODES } from "@/data/nodes";
import { DATASET_RELEASE, SOURCES } from "@/data/sources";
import { STATE_MACRO_PROFILES, stateMacroByCode } from "@/data/stateMacroMetrics";
import { TOURISM_SITES } from "@/data/tourism";
import type { StateMacroProfile, StateShadingMode } from "@/lib/schemas";
import { useAtlasStore } from "@/lib/store";

type AnalyticsTab = "states" | "compare" | "hubs" | "tourism";
type StateSortKey =
  | "state_name"
  | "gsdp_lakh_cr"
  | "per_capita_income_inr"
  | "exports_usd_bn"
  | "re_capacity_gw"
  | "msme_udyam_lakh"
  | "industry_gva_pct"
  | "operational_itis"
  | "cold_storage_deficit_pct"
  | "water_stress_index"
  | "connectivity_2030"
  | "population_density_sqkm";

type NodeSortKey = "name" | "stateCode" | "pillar" | "rankWeight";
type TourismSortKey = "name" | "stateName" | "category" | "circuitTag";

const REGIONS: Array<StateMacroProfile["region"] | "All"> = [
  "All",
  "North",
  "West",
  "South",
  "East",
  "Central",
  "Northeast",
  "Islands",
];

function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number>>) {
  const escapeCell = (v: string | number) => {
    const s = String(v);
    if (s.includes(",") || s.includes('"') || s.includes("\n")) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  const csv = [
    headers.map(escapeCell).join(","),
    ...rows.map((r) => r.map(escapeCell).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadJson(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function NationalAnalyticsModal() {
  const setAnalyticsOpen = useAtlasStore((s) => s.setAnalyticsOpen);
  const setPerspective = useAtlasStore((s) => s.setPerspective);
  const setStateShading = useAtlasStore((s) => s.setStateShading);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [tab, setTab] = useState<AnalyticsTab>("states");
  const [compareCodes, setCompareCodes] = useState<string[]>(["MH", "TN", "GJ"]);
  const [query, setQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<StateMacroProfile["region"] | "All">("All");

  const [stateSort, setStateSort] = useState<{ key: StateSortKey; dir: "asc" | "desc" }>({
    key: "gsdp_lakh_cr",
    dir: "desc",
  });
  const [nodeSort, setNodeSort] = useState<{ key: NodeSortKey; dir: "asc" | "desc" }>({
    key: "rankWeight",
    dir: "desc",
  });
  const [tourismSort, setTourismSort] = useState<{ key: TourismSortKey; dir: "asc" | "desc" }>({
    key: "name",
    dir: "asc",
  });

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = STATE_MACRO_PROFILES.filter((s) => {
      if (regionFilter !== "All" && s.region !== regionFilter) return false;
      if (!q) return true;
      return (
        s.state_name.toLowerCase().includes(q) ||
        s.state_code.toLowerCase().includes(q) ||
        s.flagship_sector.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      const av = a[stateSort.key];
      const bv = b[stateSort.key];
      if (typeof av === "string" && typeof bv === "string") {
        return stateSort.dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return stateSort.dir === "asc" ? Number(av) - Number(bv) : Number(bv) - Number(av);
    });
  }, [query, regionFilter, stateSort]);

  const filteredNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ECONOMIC_NODES.filter((n) => {
      if (!q) return true;
      return (
        n.name.toLowerCase().includes(q) ||
        n.stateCode.toLowerCase().includes(q) ||
        n.sector.toLowerCase().includes(q) ||
        n.regionLabel.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (nodeSort.key === "rankWeight") {
        return nodeSort.dir === "asc"
          ? a.metrics.rankWeight - b.metrics.rankWeight
          : b.metrics.rankWeight - a.metrics.rankWeight;
      }
      const av = String(a[nodeSort.key]);
      const bv = String(b[nodeSort.key]);
      return nodeSort.dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });
  }, [query, nodeSort]);

  const filteredTourism = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = TOURISM_SITES.filter((t) => {
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.stateName.toLowerCase().includes(q) ||
        t.circuitTag.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      const av = String(a[tourismSort.key]);
      const bv = String(b[tourismSort.key]);
      return tourismSort.dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });
  }, [query, tourismSort]);

  const toggleStateSort = (key: StateSortKey) => {
    setStateSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "desc" ? "asc" : "desc" }
        : { key, dir: key === "state_name" ? "asc" : "desc" },
    );
  };

  const toggleNodeSort = (key: NodeSortKey) => {
    setNodeSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "desc" ? "asc" : "desc" }
        : { key, dir: key === "rankWeight" ? "desc" : "asc" },
    );
  };

  const toggleTourismSort = (key: TourismSortKey) => {
    setTourismSort((prev) =>
      prev.key === key ? { key, dir: prev.dir === "desc" ? "asc" : "desc" } : { key, dir: "asc" },
    );
  };

  const handleExportCsv = () => {
    if (tab === "states") {
      downloadCsv(
        "bharat-36-states-macro-metrics.csv",
        [
          "Code",
          "State/UT",
          "Region",
          "GSDP (Lakh Cr)",
          "Per Capita NSDP (INR)",
          "Exports (USD Bn)",
          "RE Capacity (GW)",
          "MSMEs (Lakh)",
          "Agri GVA %",
          "Industry GVA %",
          "Services GVA %",
          "Operational ITIs",
          "Cold Deficit %",
          "Water Stress",
          "Connectivity 2024",
          "Connectivity 2030",
          "Density (/sq km)",
          "Urbanization %",
          "Flagship Sector",
        ],
        filteredStates.map((s) => [
          s.state_code,
          s.state_name,
          s.region,
          s.gsdp_lakh_cr,
          s.per_capita_income_inr,
          s.exports_usd_bn,
          s.re_capacity_gw,
          s.msme_udyam_lakh,
          s.agri_gva_pct,
          s.industry_gva_pct,
          s.services_gva_pct,
          s.operational_itis,
          s.cold_storage_deficit_pct,
          s.water_stress_index,
          s.connectivity_2024,
          s.connectivity_2030,
          s.population_density_sqkm,
          s.urbanization_pct,
          s.flagship_sector,
        ]),
      );
    } else if (tab === "hubs") {
      downloadCsv(
        "bharat-economic-nodes.csv",
        ["ID", "Name", "Pillar", "Category", "State", "Region", "Status", "RankWeight", "Sector"],
        filteredNodes.map((n) => [
          n.id,
          n.name,
          n.pillar,
          n.category,
          n.stateCode,
          n.regionLabel,
          n.status,
          n.metrics.rankWeight,
          n.sector,
        ]),
      );
    } else {
      downloadCsv(
        "bharat-tourism-sites.csv",
        [
          "ID",
          "Name",
          "Category",
          "Circuit",
          "State",
          "District/Region",
          "Best Season",
          "Footfall",
        ],
        filteredTourism.map((t) => [
          t.id,
          t.name,
          t.category,
          t.circuitTag,
          t.stateName,
          t.districtOrRegion,
          t.bestSeason,
          t.annualFootfall ?? "",
        ]),
      );
    }
  };

  const handleExportJson = () => {
    const records =
      tab === "states" ? filteredStates : tab === "hubs" ? filteredNodes : filteredTourism;
    const filename =
      tab === "states"
        ? "bharat-36-states-macro-metrics.json"
        : tab === "hubs"
          ? "bharat-economic-nodes.json"
          : "bharat-tourism-sites.json";
    downloadJson(filename, {
      dataset: DATASET_RELEASE,
      exportedAt: new Date().toISOString(),
      recordCount: records.length,
      sources: SOURCES,
      records,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 backdrop-blur-[2px] sm:p-6"
      onClick={() => setAnalyticsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="National Analytics & Sortable CSV Explorer"
    >
      <div
        className="editorial-panel flex h-[86vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[var(--bg-panel-solid)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-panel)] px-4 py-3 sm:px-5">
          <div>
            <h2 className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)]">
              National Analytics &amp; CSV Explorer
            </h2>
            <p className="text-[11px] text-[var(--text-muted)]">
              Sortable macro ledger across 36 States/UTs, {ECONOMIC_NODES.length} economic nodes,
              and {TOURISM_SITES.length} cultural/pilgrimage sites
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setAnalyticsOpen(false)}
              className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              aria-label="Close analytics modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-panel)] bg-[var(--bg-subtle)] px-4 py-2 sm:px-5">
          <div className="flex items-center gap-1">
            {(
              [
                ["states", `36 States & UTs (${filteredStates.length})`],
                ["compare", `Compare States (${compareCodes.length}/3)`],
                ["hubs", `Economic Hubs (${filteredNodes.length})`],
                ["tourism", `Tourism & Heritage (${filteredTourism.length})`],
              ] as Array<[AnalyticsTab, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                  tab === id
                    ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tab === "states" && (
              <div className="flex flex-wrap items-center gap-1">
                {REGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                      regionFilter === r
                        ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                        : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter rows..."
                className="w-44 rounded-full border border-[var(--border-panel)] bg-[var(--bg-panel-solid)] py-1 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:w-56"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="thin-scroll flex-1 overflow-auto">
          {tab === "states" && (
            <table className="w-full border-collapse text-left text-[11px]">
              <thead className="sticky top-0 z-10 border-b border-[var(--border-panel)] bg-[var(--bg-panel-solid)] text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                <tr>
                  {(
                    [
                      ["state_name", "State / UT"],
                      ["gsdp_lakh_cr", "GSDP (L Cr)", "gdp_share"],
                      ["per_capita_income_inr", "NSDP/Cap"],
                      ["exports_usd_bn", "Exports ($B)", "merch_exports"],
                      ["re_capacity_gw", "RE (GW)", "re_capacity_gw"],
                      ["msme_udyam_lakh", "MSME (L)"],
                      ["industry_gva_pct", "Ind GVA%"],
                      ["operational_itis", "ITIs", "iti_density"],
                      ["cold_storage_deficit_pct", "Cold Def%", "cold_deficit"],
                      ["water_stress_index", "Water Stress", "water_stress"],
                      ["connectivity_2030", "Conn 2030", "connectivity_2030"],
                      ["population_density_sqkm", "Density"],
                    ] as Array<[StateSortKey, string, StateShadingMode?]>
                  ).map(([key, label, mapMode]) => (
                    <th key={key} className="px-3 py-2.5 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleStateSort(key)}
                          className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                        >
                          <span>{label}</span>
                          <ArrowUpDown className="h-3 w-3 opacity-60" />
                        </button>
                        {mapMode && (
                          <button
                            type="button"
                            onClick={() => {
                              setPerspective("atlas");
                              setStateShading(mapMode);
                              setAnalyticsOpen(false);
                            }}
                            title={`Visualize ${label} on map`}
                            aria-label={`Visualize ${label} on map`}
                            className="rounded p-0.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--pillar-industry)]"
                          >
                            <MapIcon className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-panel)]">
                {filteredStates.map((s) => (
                  <tr
                    key={s.state_code}
                    onClick={() => {
                      setPerspective("atlas");
                      setSelected({ kind: "state", id: s.state_code, name: s.state_name });
                      flyTo({ lng: s.centroid.lng, lat: s.centroid.lat, zoom: 5.7, pitch: 20 });
                      setAnalyticsOpen(false);
                    }}
                    className="cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                  >
                    <td className="px-3 py-2 font-medium text-[var(--text-primary)]">
                      <span className="font-mono-tabular mr-1.5 text-[10px] text-[var(--text-muted)]">
                        {s.state_code}
                      </span>
                      {s.state_name}
                    </td>
                    <td className="font-mono-tabular px-3 py-2">{s.gsdp_lakh_cr.toFixed(2)}</td>
                    <td className="font-mono-tabular px-3 py-2">
                      ₹{s.per_capita_income_inr.toLocaleString("en-IN")}
                    </td>
                    <td className="font-mono-tabular px-3 py-2">${s.exports_usd_bn.toFixed(1)}B</td>
                    <td className="font-mono-tabular px-3 py-2">{s.re_capacity_gw.toFixed(1)}</td>
                    <td className="font-mono-tabular px-3 py-2">{s.msme_udyam_lakh.toFixed(1)}</td>
                    <td className="font-mono-tabular px-3 py-2">{s.industry_gva_pct}%</td>
                    <td className="font-mono-tabular px-3 py-2">
                      {s.operational_itis.toLocaleString("en-IN")}
                    </td>
                    <td className="font-mono-tabular px-3 py-2">{s.cold_storage_deficit_pct}%</td>
                    <td className="font-mono-tabular px-3 py-2">{s.water_stress_index}</td>
                    <td className="font-mono-tabular px-3 py-2">
                      {s.connectivity_2024} → {s.connectivity_2030}
                    </td>
                    <td className="font-mono-tabular px-3 py-2">
                      {s.population_density_sqkm.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "compare" && (
            <div className="space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                  Pick up to 3 States/UTs:
                </span>
                {STATE_MACRO_PROFILES.map((s) => {
                  const active = compareCodes.includes(s.state_code);
                  return (
                    <button
                      key={s.state_code}
                      type="button"
                      onClick={() => {
                        setCompareCodes((prev) => {
                          if (prev.includes(s.state_code)) {
                            return prev.length > 1 ? prev.filter((c) => c !== s.state_code) : prev;
                          }
                          if (prev.length >= 3) return [...prev.slice(1), s.state_code];
                          return [...prev, s.state_code];
                        });
                      }}
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                        active
                          ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                          : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                      }`}
                    >
                      {s.state_code}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {compareCodes
                  .map((code) => stateMacroByCode.get(code))
                  .filter((st): st is StateMacroProfile => Boolean(st))
                  .map((st) => (
                    <div
                      key={st.state_code}
                      className="rounded-xl border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3.5 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[10px] font-semibold text-[var(--text-muted)] uppercase">
                            {st.region} · {st.state_code}
                          </div>
                          <div className="font-serif-editorial text-base font-semibold text-[var(--text-primary)]">
                            {st.state_name}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPerspective("atlas");
                            setSelected({ kind: "state", id: st.state_code, name: st.state_name });
                            flyTo({
                              lng: st.centroid.lng,
                              lat: st.centroid.lat,
                              zoom: 5.7,
                              pitch: 20,
                            });
                            setAnalyticsOpen(false);
                          }}
                          className="rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-2 py-0.5 text-[10px] font-medium text-[var(--pillar-city)] hover:bg-[var(--bg-hover)]"
                        >
                          Focus Map
                        </button>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-1.5 text-[11px]">
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">GSDP</div>
                          <div className="font-mono-tabular font-semibold">
                            ₹{st.gsdp_lakh_cr.toFixed(2)}L Cr
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">Per Capita</div>
                          <div className="font-mono-tabular font-semibold">
                            ₹{st.per_capita_income_inr.toLocaleString("en-IN")}
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">Exports</div>
                          <div className="font-mono-tabular font-semibold">
                            ${st.exports_usd_bn.toFixed(1)}B
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">RE Capacity</div>
                          <div className="font-mono-tabular font-semibold">
                            {st.re_capacity_gw.toFixed(1)} GW
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">MSMEs / ITIs</div>
                          <div className="font-mono-tabular font-semibold">
                            {st.msme_udyam_lakh.toFixed(1)}L / {st.operational_itis}
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">
                            Cold Def / Water
                          </div>
                          <div className="font-mono-tabular font-semibold">
                            {st.cold_storage_deficit_pct}% / {st.water_stress_index}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5">
                        <div className="mb-1 flex justify-between text-[10px] text-[var(--text-muted)]">
                          <span>Agri {st.agri_gva_pct}%</span>
                          <span>Ind {st.industry_gva_pct}%</span>
                          <span>Serv {st.services_gva_pct}%</span>
                        </div>
                        <div className="flex h-2 overflow-hidden rounded-full bg-[var(--bg-panel-solid)]">
                          <div
                            style={{ width: `${st.agri_gva_pct}%` }}
                            className="bg-[var(--pillar-resources)]"
                          />
                          <div
                            style={{ width: `${st.industry_gva_pct}%` }}
                            className="bg-[var(--pillar-industry)]"
                          />
                          <div
                            style={{ width: `${st.services_gva_pct}%` }}
                            className="bg-[var(--pillar-city)]"
                          />
                        </div>
                      </div>

                      <div className="mt-2.5 space-y-1 text-[11px]">
                        <div>
                          <span className="text-[var(--text-muted)]">Flagship: </span>
                          <span className="font-medium text-[var(--text-primary)]">
                            {st.flagship_sector}
                          </span>
                        </div>
                        <div>
                          <span className="text-[var(--text-muted)]">Bottleneck: </span>
                          <span className="text-[var(--text-secondary)]">{st.key_bottleneck}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {tab === "hubs" && (
            <table className="w-full border-collapse text-left text-[11px]">
              <thead className="sticky top-0 z-10 border-b border-[var(--border-panel)] bg-[var(--bg-panel-solid)] text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                <tr>
                  {(
                    [
                      ["name", "Node Name"],
                      ["stateCode", "State"],
                      ["pillar", "Pillar"],
                      ["rankWeight", "Rank Weight"],
                    ] as Array<[NodeSortKey, string]>
                  ).map(([key, label]) => (
                    <th key={key} className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleNodeSort(key)}
                        className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                      >
                        <span>{label}</span>
                        <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    </th>
                  ))}
                  <th className="px-3 py-2.5">Region &amp; Sector</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-panel)]">
                {filteredNodes.map((n) => (
                  <tr
                    key={n.id}
                    onClick={() => {
                      setPerspective("atlas");
                      setSelected({ kind: "node", id: n.id });
                      flyTo({ lng: n.lng, lat: n.lat, zoom: 6.4, pitch: 24 });
                      setAnalyticsOpen(false);
                    }}
                    className="cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                  >
                    <td className="px-3 py-2 font-medium text-[var(--text-primary)]">{n.name}</td>
                    <td className="font-mono-tabular px-3 py-2">{n.stateCode}</td>
                    <td className="px-3 py-2 capitalize">{n.pillar.replace("_", " ")}</td>
                    <td className="font-mono-tabular px-3 py-2">{n.metrics.rankWeight}</td>
                    <td className="px-3 py-2 text-[var(--text-secondary)]">
                      {n.regionLabel} · {n.sector.replace(/_/g, " ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "tourism" && (
            <table className="w-full border-collapse text-left text-[11px]">
              <thead className="sticky top-0 z-10 border-b border-[var(--border-panel)] bg-[var(--bg-panel-solid)] text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                <tr>
                  {(
                    [
                      ["name", "Site Name"],
                      ["stateName", "State / Region"],
                      ["category", "Category"],
                      ["circuitTag", "Circuit"],
                    ] as Array<[TourismSortKey, string]>
                  ).map(([key, label]) => (
                    <th key={key} className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleTourismSort(key)}
                        className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                      >
                        <span>{label}</span>
                        <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    </th>
                  ))}
                  <th className="px-3 py-2.5">Best Season</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-panel)]">
                {filteredTourism.map((t) => (
                  <tr
                    key={t.id}
                    onClick={() => {
                      setPerspective("atlas");
                      setSelected({ kind: "tourism", id: t.id });
                      flyTo({ lng: t.lng, lat: t.lat, zoom: 6.4, pitch: 24 });
                      setAnalyticsOpen(false);
                    }}
                    className="cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                  >
                    <td className="px-3 py-2 font-medium text-[var(--text-primary)]">{t.name}</td>
                    <td className="px-3 py-2">{t.stateName}</td>
                    <td className="px-3 py-2 capitalize">{t.category.replace(/_/g, " ")}</td>
                    <td className="px-3 py-2 text-[var(--text-secondary)]">{t.circuitTag}</td>
                    <td className="px-3 py-2 text-[var(--text-muted)]">{t.bestSeason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default NationalAnalyticsModal;
