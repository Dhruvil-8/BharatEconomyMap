import { type IndicatorObservation, observationsByMetric } from "@/data/indicators";
import { METRIC_OBSERVATIONS } from "@/data/observations";
import { stateMacroByCode } from "@/data/stateMacroMetrics";
import { STATE_PROFILES } from "@/data/states";
import type { MetricObservation, StateMacroProfile } from "@/lib/schemas";

export interface CrossSectionPoint {
  geographyId: string;
  name: string;
  region: string;
  value: number;
  year: number;
  status: IndicatorObservation["status"];
  sourceId: string;
}

export function getCrossSection(metricId: string): CrossSectionPoint[] {
  return (observationsByMetric.get(metricId) ?? []).map((observation) => {
    const profile: StateMacroProfile | undefined = stateMacroByCode.get(observation.geographyId);
    return {
      geographyId: observation.geographyId,
      name:
        STATE_PROFILES[observation.geographyId]?.name ??
        profile?.state_name ??
        observation.geographyId,
      region: profile?.region ?? "Unknown",
      value: observation.value,
      year: observation.year,
      status: observation.status,
      sourceId: observation.sourceId,
    };
  });
}

/** Dated observation series for one subject+metric, sorted by period. */
export function getMetricSeries(
  subjectType: MetricObservation["subjectType"],
  subjectId: string,
  metric: string,
): MetricObservation[] {
  return METRIC_OBSERVATIONS.filter(
    (o) => o.subjectType === subjectType && o.subjectId === subjectId && o.metric === metric,
  ).sort((a, b) => a.period.localeCompare(b.period));
}

export interface SeriesCagr {
  fromPeriod: string;
  toPeriod: string;
  years: number;
  cagrPct: number;
}

/** Compound annual growth between the first and last points of a series. */
export function getSeriesCagr(series: MetricObservation[]): SeriesCagr | null {
  if (series.length < 2) return null;
  const startYear = Number(series[0].period.slice(0, 4));
  const endYear = Number(series[series.length - 1].period.slice(0, 4));
  const years = endYear - startYear;
  const first = series[0].value;
  const last = series[series.length - 1].value;
  if (!Number.isFinite(years) || years <= 0 || first <= 0 || last <= 0) return null;
  return {
    fromPeriod: series[0].period,
    toPeriod: series[series.length - 1].period,
    years,
    cagrPct: ((last / first) ** (1 / years) - 1) * 100,
  };
}

function mean(values: number[]): number {
  return values.reduce((a, b) => a + b, 0) / (values.length || 1);
}

export function pearson(xs: number[], ys: number[]): number {
  if (xs.length !== ys.length || xs.length < 2) return 0;
  const mx = mean(xs);
  const my = mean(ys);
  let num = 0;
  let dx2 = 0;
  let dy2 = 0;
  for (let i = 0; i < xs.length; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    num += dx * dy;
    dx2 += dx * dx;
    dy2 += dy * dy;
  }
  const denom = Math.sqrt(dx2 * dy2);
  return denom === 0 ? 0 : num / denom;
}

/** Ranks with average ties, as required for a defensible Spearman coefficient. */
export function rankValues(values: number[]): number[] {
  const order = values.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
  const ranks = new Array<number>(values.length).fill(0);
  let i = 0;
  while (i < order.length) {
    let j = i + 1;
    while (j < order.length && order[j].value === order[i].value) j++;
    const averageRank = (i + j - 1) / 2 + 1;
    for (let k = i; k < j; k++) ranks[order[k].index] = averageRank;
    i = j;
  }
  return ranks;
}

export interface CorrelationResult {
  metricA: string;
  metricB: string;
  n: number;
  pearson: number;
  spearman: number;
  /** Fisher-z 95% CI for spearman (Fieller 1.06/sqrt(n-3) variance approx). */
  spearmanCiLo: number;
  spearmanCiHi: number;
  /** Two-tailed approximate p-value (normal approximation to the t statistic). */
  pValueApprox: number;
  directionLabel: string;
}

/** Standard normal CDF via the Abramowitz-Stegun erf approximation. */
function normalCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * y);
}

export function getCorrelation(
  metricA: string,
  metricB: string,
  region?: string,
): CorrelationResult | null {
  const aAll = getCrossSection(metricA);
  const bAll = getCrossSection(metricB);
  const a = region ? aAll.filter((p) => p.region === region) : aAll;
  const b = region ? bAll.filter((p) => p.region === region) : bAll;
  const byId = new Map(b.map((point) => [point.geographyId, point.value]));
  const pairs = a
    .filter((point) => byId.has(point.geographyId))
    .map((point) => ({ x: point.value, y: byId.get(point.geographyId) as number }));
  if (pairs.length < 3) return null;

  const xs = pairs.map((p) => p.x);
  const ys = pairs.map((p) => p.y);
  const rho = pearson(rankValues(xs), rankValues(ys));
  const n = pairs.length;

  const clampedRho = Math.max(-0.999, Math.min(0.999, rho));
  const z = Math.atanh(clampedRho);
  const se = n > 3 ? 1.06 / Math.sqrt(n - 3) : 0;
  const ciLo = se > 0 ? Math.tanh(z - 1.96 * se) : rho;
  const ciHi = se > 0 ? Math.tanh(z + 1.96 * se) : rho;

  const tStat =
    Math.abs(rho) >= 1 ? Infinity : rho * Math.sqrt((n - 2) / Math.max(1e-12, 1 - rho * rho));
  const pValueApprox = Number.isFinite(tStat) ? 2 * (1 - normalCdf(Math.abs(tStat))) : 0;

  const strength = Math.abs(rho) >= 0.7 ? "strong" : Math.abs(rho) >= 0.4 ? "moderate" : "weak";
  const direction = rho >= 0 ? "positive" : "negative";
  return {
    metricA,
    metricB,
    n,
    pearson: pearson(xs, ys),
    spearman: rho,
    spearmanCiLo: ciLo,
    spearmanCiHi: ciHi,
    pValueApprox: Math.max(0, Math.min(1, pValueApprox)),
    directionLabel: `${strength} ${direction} association (rank-based)`,
  };
}

export interface RankDivergenceRow {
  geographyId: string;
  name: string;
  region: string;
  valueA: number;
  valueB: number;
  rankA: number;
  rankB: number;
  gap: number;
}

/**
 * States whose rank on metric A most disagrees with their rank on metric B
 * (raw-value ranks within the compared set) — the outliers behind a weak
 * headline correlation, useful as research leads.
 */
export function getRankDivergence(
  metricA: string,
  metricB: string,
  region?: string,
  limit = 5,
): RankDivergenceRow[] {
  const aAll = getCrossSection(metricA);
  const bAll = getCrossSection(metricB);
  const a = region ? aAll.filter((p) => p.region === region) : aAll;
  const bById = new Map(
    (region ? bAll.filter((p) => p.region === region) : bAll).map((p) => [p.geographyId, p.value]),
  );
  const rows = a.filter((p) => bById.has(p.geographyId));
  if (rows.length < 3) return [];
  const ranksA = rankValues(rows.map((p) => p.value));
  const ranksB = rankValues(rows.map((p) => bById.get(p.geographyId) as number));
  return rows
    .map((p, i) => ({
      geographyId: p.geographyId,
      name: p.name,
      region: p.region,
      valueA: p.value,
      valueB: bById.get(p.geographyId) as number,
      rankA: ranksA[i],
      rankB: ranksB[i],
      gap: Math.abs(ranksA[i] - ranksB[i]),
    }))
    .sort((x, y) => y.gap - x.gap)
    .slice(0, limit);
}
