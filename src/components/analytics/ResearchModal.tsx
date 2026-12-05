import { Download, FlaskConical, X } from "lucide-react";
import { useMemo, useState } from "react";
import { INDICATORS } from "@/data/indicators";
import { stateMacroByCode } from "@/data/stateMacroMetrics";
import {
  computeCompositeIndex,
  getCorrelation,
  getCrossSection,
  LIVABILITY_WEIGHTS,
} from "@/lib/indicators";
import { useAtlasStore } from "@/lib/store";

type Tab = "correlation" | "index";

const GROUP_ORDER = [
  "Population",
  "Economy",
  "Industry",
  "Infrastructure",
  "Resources",
  "Skills",
] as const;

function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number>>) {
  const cell = (v: string | number) => {
    const s = String(v);
    return s.includes(",") || s.includes('"') || s.includes("\n")
      ? `"${s.replace(/"/g, '""')}"`
      : s;
  };
  const csv = [headers.map(cell).join(","), ...rows.map((r) => r.map(cell).join(","))].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ResearchModal() {
  const researchOpen = useAtlasStore((s) => s.researchOpen);
  const setResearchOpen = useAtlasStore((s) => s.setResearchOpen);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [tab, setTab] = useState<Tab>("correlation");
  const [metricA, setMetricA] = useState("population_density_sqkm");
  const [metricB, setMetricB] = useState("industry_gva_pct");
  const [weights, setWeights] = useState<Record<string, number>>({ ...LIVABILITY_WEIGHTS });
  const [limit, setLimit] = useState(12);

  const correlation = useMemo(() => getCorrelation(metricA, metricB), [metricA, metricB]);
  const pointsA = useMemo(() => getCrossSection(metricA), [metricA]);
  const pointsB = useMemo(() => getCrossSection(metricB), [metricB]);
  const composite = useMemo(() => computeCompositeIndex(weights), [weights]);

  if (!researchOpen) return null;

  const bById = new Map(pointsB.map((p) => [p.geographyId, p.value]));
  const pairs = pointsA
    .map((p) => ({ ...p, y: bById.get(p.geographyId) }))
    .filter((p): p is typeof p & { y: number } => p.y !== undefined);
  const xs = pairs.map((p) => p.value);
  const ys = pairs.map((p) => p.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);
  const plot = { left: 52, top: 16, width: 480, height: 220 };
  const sx = (v: number) =>
    plot.left + (xMax === xMin ? 0.5 : (v - xMin) / (xMax - xMin)) * plot.width;
  const sy = (v: number) =>
    plot.top + plot.height - (yMax === yMin ? 0.5 : (v - yMin) / (yMax - yMin)) * plot.height;

  const inspect = (geographyId: string, name: string) => {
    const profile = stateMacroByCode.get(geographyId);
    setSelected({ kind: "state", id: geographyId, name });
    if (profile) flyTo({ lng: profile.centroid.lng, lat: profile.centroid.lat, zoom: 5.8 });
    setResearchOpen(false);
  };

  const groupedIndicators = GROUP_ORDER.map((group) => ({
    group,
    items: INDICATORS.filter((i) => i.group === group),
  }));

  const weightSum = Object.values(weights).reduce((a, b) => a + b, 0);
  const weightEntries = Object.entries(LIVABILITY_WEIGHTS);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[2px]"
      onClick={() => setResearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Research workbench"
    >
      <div
        className="editorial-panel thin-scroll max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-[var(--bg-panel-solid)] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[var(--border-panel)] pb-3">
          <div>
            <div className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Analyst Workbench
            </div>
            <h2 className="font-serif-editorial mt-0.5 text-xl font-semibold text-[var(--text-primary)]">
              Test relationships, not just inspect pins
            </h2>
            <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-[var(--text-secondary)]">
              All figures are state-level observations from public sources. Rank correlations are
              descriptive: they do not establish causation, and unequal state sizes can confound
              results.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setResearchOpen(false)}
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Close research workbench"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex gap-1" role="tablist" aria-label="Research tools">
          {(
            [
              { id: "correlation", label: "Correlation explorer" },
              { id: "index", label: "Livability index" },
            ] as Array<{ id: Tab; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                tab === item.id
                  ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "correlation" && (
          <section className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { id: metricA, label: "X axis", set: setMetricA },
                { id: metricB, label: "Y axis", set: setMetricB },
              ].map((select) => (
                <label
                  key={select.label}
                  className="block text-[11px] text-[var(--text-secondary)]"
                >
                  <span className="mb-1 block font-semibold text-[var(--text-primary)]">
                    {select.label}
                  </span>
                  <select
                    value={select.id}
                    onChange={(e) => select.set(e.target.value)}
                    className="w-full rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-2 py-1.5 text-[11px] text-[var(--text-primary)]"
                  >
                    {groupedIndicators.map((group) => (
                      <optgroup key={group.group} label={group.group}>
                        {group.items.map((indicator) => (
                          <option key={indicator.id} value={indicator.id}>
                            {indicator.label} ({indicator.unit})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>
              ))}
            </div>

            {correlation && (
              <div className="flex flex-wrap items-center gap-3 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2">
                <span className="font-mono-tabular text-sm font-semibold text-[var(--text-primary)]">
                  ρ = {correlation.spearman.toFixed(2)}
                </span>
                <span className="font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                  Pearson r = {correlation.pearson.toFixed(2)} · n = {correlation.n}
                </span>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  {correlation.directionLabel}
                </span>
              </div>
            )}

            <svg
              viewBox={`0 0 ${plot.left + plot.width + 16} ${plot.top + plot.height + 40}`}
              className="w-full rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
              role="img"
              aria-label="Scatterplot of the two selected indicators across Indian states"
            >
              <line
                x1={plot.left}
                y1={plot.top}
                x2={plot.left}
                y2={plot.top + plot.height}
                stroke="var(--border-hairline)"
              />
              <line
                x1={plot.left}
                y1={plot.top + plot.height}
                x2={plot.left + plot.width}
                y2={plot.top + plot.height}
                stroke="var(--border-hairline)"
              />
              {pairs.map((p) => (
                <g
                  key={p.geographyId}
                  onClick={() => inspect(p.geographyId, p.name)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      inspect(p.geographyId, p.name);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Inspect ${p.name} on the map`}
                  className="cursor-pointer"
                >
                  <circle
                    cx={sx(p.value)}
                    cy={sy(p.y)}
                    r={5}
                    fill="var(--pillar-industry)"
                    opacity={0.75}
                  />
                  <title>{`${p.name}: ${p.value.toFixed(2)} vs ${p.y.toFixed(2)}`}</title>
                </g>
              ))}
              <text
                x={plot.left}
                y={plot.top + plot.height + 18}
                fontSize="10"
                fill="var(--text-muted)"
              >
                {indicatorLabel(metricA)} · min {formatValue(xMin)} → max {formatValue(xMax)}
              </text>
              <text x={plot.left} y={12} fontSize="10" fill="var(--text-muted)">
                {indicatorLabel(metricB)}
              </text>
            </svg>

            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[var(--text-muted)]">
                Click a point to open that state on the map.
              </span>
              <button
                type="button"
                onClick={() =>
                  downloadCsv(
                    `india-correlation-${metricA}-vs-${metricB}.csv`,
                    ["state", "region", metricA, metricB, "year_a", "source_a", "status_a"],
                    pairs.map((p) => [
                      p.name,
                      p.region,
                      p.value,
                      p.y,
                      p.year,
                      p.sourceId,
                      p.status,
                    ]),
                  )
                }
                className="flex items-center gap-1 rounded border border-[var(--border-hairline)] px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              >
                <Download className="h-3 w-3" /> Export CSV
              </button>
            </div>
          </section>
        )}

        {tab === "index" && (
          <section className="mt-4 space-y-3">
            <div className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">How this is computed.</strong>{" "}
              {composite.formula}. Inverted metrics (water stress, cold-chain deficit) are flipped
              before z-scoring. Weights are yours to change — nothing here is a published official
              index. Healthcare, education quality and environmental exposure are only partially
              represented.
            </div>

            <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
              {weightEntries.map(([metricId, baseWeight]) => (
                <label key={metricId} className="block text-[10px] text-[var(--text-secondary)]">
                  <span className="flex items-center justify-between gap-2">
                    <span>{indicatorLabel(metricId)}</span>
                    <span className="font-mono-tabular text-[var(--text-primary)]">
                      {Math.round((weights[metricId] ?? 0) * 100)}%
                    </span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={0.4}
                    step={0.02}
                    value={weights[metricId] ?? 0}
                    onChange={(e) =>
                      setWeights((w) => ({ ...w, [metricId]: Number(e.target.value) }))
                    }
                    aria-label={`Weight for ${indicatorLabel(metricId)}`}
                    className="mt-1 w-full accent-[var(--pillar-industry)]"
                  />
                  <span className="sr-only">Default weight {Math.round(baseWeight * 100)}%</span>
                </label>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
              <span>
                Total weight: {Math.round(weightSum * 100)}%{" "}
                {weightSum === 0 && "— add at least one weight to rank states"}
              </span>
              <button
                type="button"
                onClick={() => setWeights({ ...LIVABILITY_WEIGHTS })}
                className="rounded border border-[var(--border-hairline)] px-2 py-1 hover:bg-[var(--bg-hover)]"
              >
                Reset weights
              </button>
            </div>

            <div className="overflow-x-auto rounded border border-[var(--border-hairline)]">
              <table className="w-full text-[11px]">
                <thead className="bg-[var(--bg-subtle)] text-left text-[10px] text-[var(--text-muted)]">
                  <tr>
                    <th className="px-2 py-1.5">#</th>
                    <th className="px-2 py-1.5">State</th>
                    <th className="px-2 py-1.5">Region</th>
                    <th className="px-2 py-1.5">Score</th>
                    <th className="px-2 py-1.5">Strongest component</th>
                  </tr>
                </thead>
                <tbody>
                  {composite.rows.slice(0, limit).map((row, i) => {
                    const [topMetric, topZ] = Object.entries(row.components).sort(
                      (a, b) => b[1] - a[1],
                    )[0] ?? ["—", 0];
                    return (
                      <tr
                        key={row.geographyId}
                        onClick={() => inspect(row.geographyId, row.name)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            inspect(row.geographyId, row.name);
                          }
                        }}
                        tabIndex={0}
                        aria-label={`Inspect ${row.name} on the map`}
                        className="cursor-pointer border-t border-[var(--border-hairline)] hover:bg-[var(--bg-hover)]"
                      >
                        <td className="px-2 py-1.5 font-mono-tabular text-[var(--text-muted)]">
                          {i + 1}
                        </td>
                        <td className="px-2 py-1.5 font-medium text-[var(--text-primary)]">
                          {row.name}
                        </td>
                        <td className="px-2 py-1.5 text-[var(--text-secondary)]">{row.region}</td>
                        <td className="px-2 py-1.5 font-mono-tabular text-[var(--text-primary)]">
                          {row.score}
                        </td>
                        <td className="px-2 py-1.5 text-[var(--text-secondary)]">
                          {indicatorLabel(topMetric)} ({Number(topZ).toFixed(1)} σ)
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setLimit(limit === 12 ? composite.rows.length : 12)}
                className="rounded border border-[var(--border-hairline)] px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              >
                {limit === 12 ? "Show all states" : "Show top 12"}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadCsv(
                    "india-livability-proxy.csv",
                    ["state", "region", "score", ...Object.keys(weights)],
                    composite.rows.map((row) => [
                      row.name,
                      row.region,
                      row.score,
                      ...Object.keys(weights).map((m) => row.components[m] ?? ""),
                    ]),
                  )
                }
                className="flex items-center gap-1 rounded border border-[var(--border-hairline)] px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              >
                <Download className="h-3 w-3" /> Export CSV
              </button>
            </div>
          </section>
        )}

        <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-panel)] pt-3 text-[10px] text-[var(--text-muted)]">
          <FlaskConical className="h-3.5 w-3.5" />
          Derived analytics are reproducible from the indicator registry; open Methodology for the
          source list.
        </div>
      </div>
    </div>
  );
}

function indicatorLabel(id: string): string {
  return INDICATORS.find((i) => i.id === id)?.shortLabel ?? id;
}

function formatValue(value: number): string {
  if (Math.abs(value) >= 1e7) return `${(value / 1e7).toFixed(1)} cr`;
  if (Math.abs(value) >= 1e5) return `${(value / 1e5).toFixed(1)} L`;
  return value.toFixed(1);
}

export default ResearchModal;
