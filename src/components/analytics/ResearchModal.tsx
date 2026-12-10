import { Download, FlaskConical, X } from "lucide-react";
import { useMemo, useState } from "react";
import { INDICATORS } from "@/data/indicators";
import { DATASET_RELEASE, SOURCES } from "@/data/sources";
import { STATE_MACRO_PROFILES, stateMacroByCode } from "@/data/stateMacroMetrics";
import { STATE_PROFILES } from "@/data/states";
import { downloadCsv } from "@/lib/download";
import {
  getCorrelation,
  getCrossSection,
  getMetricSeries,
  getRankDivergence,
  getSeriesCagr,
} from "@/lib/indicators";
import { useAtlasStore } from "@/lib/store";

type WorkbenchTab = "correlation" | "trend";
const TREND_METRICS = [
  "Per Capita NSDP (current prices)",
  "Net State Domestic Product (current prices)",
] as const;

const GROUP_ORDER = [
  "Population",
  "Economy",
  "Industry",
  "Infrastructure",
  "Resources",
  "Skills",
] as const;

function ResearchModal() {
  const researchOpen = useAtlasStore((s) => s.researchOpen);
  const setResearchOpen = useAtlasStore((s) => s.setResearchOpen);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [metricA, setMetricA] = useState("population_density_sqkm");
  const [metricB, setMetricB] = useState("industry_gva_pct");
  const [tab, setTab] = useState<WorkbenchTab>("correlation");
  const [trendStateCode, setTrendStateCode] = useState("MH");
  const [trendMetric, setTrendMetric] = useState<string>(TREND_METRICS[0]);
  const [region, setRegion] = useState("All India");
  const [copiedCite, setCopiedCite] = useState(false);

  const regionFilter = region === "All India" ? undefined : region;
  const correlation = useMemo(
    () => getCorrelation(metricA, metricB, regionFilter),
    [metricA, metricB, regionFilter],
  );
  const divergent = useMemo(
    () => getRankDivergence(metricA, metricB, regionFilter, 5),
    [metricA, metricB, regionFilter],
  );
  const trendSeries = useMemo(
    () => getMetricSeries("state", trendStateCode, trendMetric),
    [trendStateCode, trendMetric],
  );
  const trendCagr = useMemo(() => getSeriesCagr(trendSeries), [trendSeries]);
  const pointsA = useMemo(() => getCrossSection(metricA), [metricA]);
  const pointsB = useMemo(() => getCrossSection(metricB), [metricB]);

  if (!researchOpen) return null;

  const bById = new Map(pointsB.map((p) => [p.geographyId, p.value]));
  const pairs = pointsA
    .map((p) => ({ ...p, y: bById.get(p.geographyId) }))
    .filter(
      (p): p is typeof p & { y: number } =>
        p.y !== undefined && (regionFilter === undefined || p.region === regionFilter),
    );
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

  // Peer regions with enough states for a meaningful within-region correlation.
  const regionOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of STATE_MACRO_PROFILES) counts.set(p.region, (counts.get(p.region) ?? 0) + 1);
    return ["All India", ...[...counts.entries()].filter(([, n]) => n >= 5).map(([name]) => name)];
  }, []);

  const trendValues = trendSeries.map((o) => o.value);
  const trendMin = trendValues.length ? Math.min(...trendValues) : 0;
  const trendMax = trendValues.length ? Math.max(...trendValues) : 1;
  const trendPlot = { left: 64, top: 16, width: 480, height: 200 };
  const trendX = (i: number) =>
    trendPlot.left +
    (trendSeries.length <= 1 ? 0.5 : i / (trendSeries.length - 1)) * trendPlot.width;
  const trendY = (v: number) =>
    trendPlot.top +
    trendPlot.height -
    (trendMax === trendMin ? 0.5 : (v - trendMin) / (trendMax - trendMin)) * trendPlot.height;
  const trendUnit = trendSeries[0]?.unit ?? "";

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
              { id: "trend", label: "State trend (2016-25)" },
            ] as Array<{ id: WorkbenchTab; label: string }>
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
            <div className="grid gap-3 sm:grid-cols-3">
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
              <label className="block text-[11px] text-[var(--text-secondary)]">
                <span className="mb-1 block font-semibold text-[var(--text-primary)]">
                  Peer group
                </span>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-2 py-1.5 text-[11px] text-[var(--text-primary)]"
                >
                  {regionOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {correlation && (
              <div className="space-y-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tabular text-sm font-semibold text-[var(--text-primary)]">
                    ρ = {correlation.spearman.toFixed(2)}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                    Pearson r = {correlation.pearson.toFixed(2)} · n = {correlation.n}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                    95% CI [{correlation.spearmanCiLo.toFixed(2)},{" "}
                    {correlation.spearmanCiHi.toFixed(2)}] · p≈
                    {correlation.pValueApprox < 0.001
                      ? "<0.001"
                      : correlation.pValueApprox.toFixed(3)}
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    {correlation.directionLabel}
                    {region !== "All India" ? ` · within ${region}` : ""}
                  </span>
                </div>
                {[metricA, metricB].map((metricId) => {
                  const indicator = INDICATORS.find((i) => i.id === metricId);
                  if (!indicator) return null;
                  const source = SOURCES[indicator.sourceId];
                  return (
                    <div key={metricId} className="text-[10px] text-[var(--text-muted)]">
                      <span className="font-medium text-[var(--text-secondary)]">
                        {indicator.shortLabel}
                      </span>{" "}
                      ({indicator.unit}) — {source?.title ?? indicator.sourceId} ·{" "}
                      {indicator.asOfYear} · {indicator.status}
                      {indicator.note ? ` · ${indicator.note}` : ""}
                    </div>
                  );
                })}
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

            {divergent.length > 0 && (
              <div>
                <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  Most divergent states (rank gap between metrics)
                </h3>
                <div className="overflow-x-auto rounded-lg border border-[var(--border-panel)]">
                  <table className="w-full border-collapse text-left text-[11px]">
                    <thead className="border-b border-[var(--border-panel)] bg-[var(--bg-subtle)]">
                      <tr>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">State</th>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">
                          Rank · {indicatorLabel(metricA)}
                        </th>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">
                          Rank · {indicatorLabel(metricB)}
                        </th>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">Gap</th>
                      </tr>
                    </thead>
                    <tbody>
                      {divergent.map((row) => (
                        <tr
                          key={row.geographyId}
                          className="border-t border-[var(--border-hairline)]"
                        >
                          <td className="px-3 py-1.5">
                            <button
                              type="button"
                              onClick={() => inspect(row.geographyId, row.name)}
                              className="font-medium text-[var(--pillar-city)] hover:underline"
                            >
                              {row.name}
                            </button>
                          </td>
                          <td className="font-mono-tabular px-3 py-1.5 text-[var(--text-primary)]">
                            {Math.round(row.rankA)}
                          </td>
                          <td className="font-mono-tabular px-3 py-1.5 text-[var(--text-primary)]">
                            {Math.round(row.rankB)}
                          </td>
                          <td className="font-mono-tabular px-3 py-1.5 text-[var(--text-primary)]">
                            {Math.round(row.gap)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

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
              <button
                type="button"
                disabled={!correlation}
                onClick={() => {
                  const indA = INDICATORS.find((i) => i.id === metricA);
                  const indB = INDICATORS.find((i) => i.id === metricB);
                  const text = `Bharat Economy Map (dataset ${DATASET_RELEASE.version}): ${indicatorLabel(metricA)} vs ${indicatorLabel(metricB)} across ${correlation?.n ?? pairs.length} Indian states${region !== "All India" ? ` (${region} peer group)` : ""}; Spearman ρ=${correlation?.spearman.toFixed(2)}, 95% CI [${correlation?.spearmanCiLo.toFixed(2)}, ${correlation?.spearmanCiHi.toFixed(2)}], approx p=${correlation ? (correlation.pValueApprox < 0.001 ? "<0.001" : correlation.pValueApprox.toFixed(3)) : "n/a"}. Sources: ${SOURCES[indA?.sourceId ?? ""]?.title ?? metricA}; ${SOURCES[indB?.sourceId ?? ""]?.title ?? metricB}. ${window.location.href}`;
                  navigator.clipboard?.writeText(text).catch(() => {});
                  setCopiedCite(true);
                  setTimeout(() => setCopiedCite(false), 1800);
                }}
                className="rounded border border-[var(--border-hairline)] px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] disabled:opacity-40"
              >
                {copiedCite ? "Copied" : "Copy citation"}
              </button>
            </div>
          </section>
        )}

        {tab === "trend" && (
          <section className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-[11px] text-[var(--text-secondary)]">
                <span className="mb-1 block font-semibold text-[var(--text-primary)]">State</span>
                <select
                  value={trendStateCode}
                  onChange={(e) => setTrendStateCode(e.target.value)}
                  className="w-full rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-2 py-1.5 text-[11px] text-[var(--text-primary)]"
                >
                  {Object.values(STATE_PROFILES)
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </label>
              <label className="block text-[11px] text-[var(--text-secondary)]">
                <span className="mb-1 block font-semibold text-[var(--text-primary)]">Series</span>
                <select
                  value={trendMetric}
                  onChange={(e) => setTrendMetric(e.target.value)}
                  className="w-full rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-2 py-1.5 text-[11px] text-[var(--text-primary)]"
                >
                  {TREND_METRICS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {trendSeries.length >= 2 ? (
              <>
                <div className="flex flex-wrap items-center gap-3 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2">
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    {STATE_PROFILES[trendStateCode]?.name ?? trendStateCode} · {trendMetric} (
                    {trendUnit})
                  </span>
                  {trendCagr && (
                    <span className="font-mono-tabular text-[11px] font-semibold text-[var(--text-primary)]">
                      CAGR {trendCagr.fromPeriod}→{trendCagr.toPeriod}:{" "}
                      {trendCagr.cagrPct.toFixed(1)}%/yr (derived)
                    </span>
                  )}
                </div>
                <svg
                  viewBox="0 0 560 240"
                  className="w-full rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                  role="img"
                  aria-label={`Trend of ${trendMetric} for ${STATE_PROFILES[trendStateCode]?.name ?? trendStateCode}`}
                >
                  <polyline
                    points={trendSeries
                      .map((o, i) => `${trendX(i).toFixed(1)},${trendY(o.value).toFixed(1)}`)
                      .join(" ")}
                    fill="none"
                    stroke="var(--pillar-city)"
                    strokeWidth="2"
                  />
                  {trendSeries.map((o, i) => (
                    <g key={o.id}>
                      <circle cx={trendX(i)} cy={trendY(o.value)} r="3" fill="var(--pillar-city)">
                        <title>{`${o.period}: ${o.value.toLocaleString("en-IN")} ${o.unit}`}</title>
                      </circle>
                      <text
                        x={trendX(i)}
                        y={trendPlot.top + trendPlot.height + 16}
                        textAnchor="middle"
                        fontSize="9"
                        fill="var(--text-muted)"
                      >
                        {o.period}
                      </text>
                    </g>
                  ))}
                  <text x={trendPlot.left} y={12} fontSize="10" fill="var(--text-muted)">
                    {trendMetric} · Economic Survey 2025-26 ({trendUnit})
                  </text>
                </svg>
                <div className="overflow-x-auto rounded-lg border border-[var(--border-panel)]">
                  <table className="w-full border-collapse text-left text-[11px]">
                    <thead className="border-b border-[var(--border-panel)] bg-[var(--bg-subtle)]">
                      <tr>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">Period</th>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">Value</th>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">Unit</th>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">
                          YoY % (derived)
                        </th>
                        <th className="px-3 py-2 font-semibold text-[var(--text-muted)]">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {trendSeries.map((o, i) => (
                        <tr key={o.id} className="border-t border-[var(--border-hairline)]">
                          <td className="font-mono-tabular px-3 py-1.5 text-[var(--text-primary)]">
                            {o.period}
                          </td>
                          <td className="font-mono-tabular px-3 py-1.5 text-[var(--text-primary)]">
                            {o.value.toLocaleString("en-IN")}
                          </td>
                          <td className="px-3 py-1.5 text-[var(--text-secondary)]">{o.unit}</td>
                          <td className="font-mono-tabular px-3 py-1.5 text-[var(--text-secondary)]">
                            {i > 0 && trendSeries[i - 1].value > 0
                              ? `${(((o.value - trendSeries[i - 1].value) / trendSeries[i - 1].value) * 100).toFixed(1)}%`
                              : "—"}
                          </td>
                          <td className="px-3 py-1.5 text-[var(--text-secondary)]">{o.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      downloadCsv(
                        `india-trend-${trendStateCode}-${trendMetric.toLowerCase().includes("per capita") ? "pcnsdp" : "nsdp"}.csv`,
                        ["state", "period", "metric", "value", "unit", "status", "evidence_id"],
                        trendSeries.map((o) => [
                          trendStateCode,
                          o.period,
                          o.metric,
                          o.value,
                          o.unit,
                          o.status,
                          o.evidenceId,
                        ]),
                      )
                    }
                    className="flex items-center gap-1 rounded border border-[var(--border-hairline)] px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                  >
                    <Download className="h-3 w-3" /> Export CSV
                  </button>
                </div>
              </>
            ) : (
              <p className="rounded border border-dashed border-[var(--border-hairline)] p-3 text-[11px] text-[var(--text-muted)]">
                No Economic Survey series is published for this state/metric (NA in source table).
                Pick another state — most publish all nine years.
              </p>
            )}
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
