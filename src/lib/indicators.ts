import {
  INDICATOR_OBSERVATIONS,
  type IndicatorObservation,
  indicatorById,
  observationsByMetric,
} from "@/data/indicators";
import { stateMacroByCode } from "@/data/stateMacroMetrics";
import { STATE_PROFILES } from "@/data/states";
import type { StateMacroProfile } from "@/lib/schemas";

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

export function getIndicatorSeries(metricId: string, geographyId: string): IndicatorObservation[] {
  return INDICATOR_OBSERVATIONS.filter(
    (o) => o.metricId === metricId && o.geographyId === geographyId,
  ).sort((a, b) => a.year - b.year);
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
  directionLabel: string;
}

export function getCorrelation(metricA: string, metricB: string): CorrelationResult | null {
  const a = getCrossSection(metricA);
  const b = getCrossSection(metricB);
  const byId = new Map(b.map((point) => [point.geographyId, point.value]));
  const pairs = a
    .filter((point) => byId.has(point.geographyId))
    .map((point) => ({ x: point.value, y: byId.get(point.geographyId) as number }));
  if (pairs.length < 3) return null;

  const xs = pairs.map((p) => p.x);
  const ys = pairs.map((p) => p.y);
  const rho = pearson(rankValues(xs), rankValues(ys));
  const strength = Math.abs(rho) >= 0.7 ? "strong" : Math.abs(rho) >= 0.4 ? "moderate" : "weak";
  const direction = rho >= 0 ? "positive" : "negative";
  return {
    metricA,
    metricB,
    n: pairs.length,
    pearson: pearson(xs, ys),
    spearman: rho,
    directionLabel: `${strength} ${direction} association (rank-based)`,
  };
}

export interface CompositeRow {
  geographyId: string;
  name: string;
  region: string;
  score: number;
  components: Record<string, number>;
}

export interface CompositeResult {
  rows: CompositeRow[];
  weights: Record<string, number>;
  effectiveWeightSum: number;
  formula: string;
}

/**
 * Transparent weighted z-score index. Inputs are oriented so that a higher
 * component always means a better outcome, then normalised to 0–100.
 */
export function computeCompositeIndex(
  weights: Record<string, number>,
  label = "Regional Livability Proxy",
): CompositeResult {
  const active = Object.entries(weights).filter(([, weight]) => weight > 0);
  const weightSum = active.reduce((sum, [, weight]) => sum + weight, 0);
  const crossSections = new Map(active.map(([metricId]) => [metricId, getCrossSection(metricId)]));
  const geographyIds = (crossSections.get(active[0]?.[0] ?? "") ?? []).map((p) => p.geographyId);
  const profiles = new Map(geographyIds.map((id) => [id, stateMacroByCode.get(id)]));

  const stats = new Map<string, { mean: number; sd: number }>();
  for (const [metricId, points] of crossSections) {
    const values = points.map((p) => p.value);
    const m = mean(values);
    const sd = Math.sqrt(mean(values.map((v) => (v - m) ** 2)));
    stats.set(metricId, { mean: m, sd });
  }

  const raw = geographyIds.map((id) => {
    const components: Record<string, number> = {};
    let weighted = 0;
    for (const [metricId, weight] of active) {
      const point = crossSections.get(metricId)?.find((p) => p.geographyId === id);
      const stat = stats.get(metricId);
      const indicator = indicatorById.get(metricId);
      if (!point || !stat || !indicator) continue;
      let z = stat.sd === 0 ? 0 : (point.value - stat.mean) / stat.sd;
      if (!indicator.higherIsBetter) z = -z;
      components[metricId] = z;
      weighted += weight * z;
    }
    return {
      geographyId: id,
      name: STATE_PROFILES[id]?.name ?? profiles.get(id)?.state_name ?? id,
      region: profiles.get(id)?.region ?? "Unknown",
      raw: weightSum === 0 ? 0 : weighted / weightSum,
      components,
    };
  });

  const rawValues = raw.map((r) => r.raw);
  const min = Math.min(...rawValues);
  const max = Math.max(...rawValues);
  const spread = max - min;
  const rows = raw
    .map((r) => ({
      geographyId: r.geographyId,
      name: r.name,
      region: r.region,
      score: spread === 0 ? 50 : Math.round(((r.raw - min) / spread) * 100),
      components: r.components,
    }))
    .sort((a, b) => b.score - a.score);

  const formula = `${label} = 0–100 normalisation of Σ(weight × z(direction-corrected metric))`;
  return { rows, weights, effectiveWeightSum: weightSum, formula };
}

export const LIVABILITY_WEIGHTS: Record<string, number> = {
  per_capita_income_inr: 0.18,
  connectivity_2024: 0.16,
  water_stress_index: 0.16,
  iti_density_per_lakh: 0.14,
  urbanization_pct: 0.1,
  cold_storage_deficit_pct: 0.1,
  exports_usd_bn: 0.08,
  msme_udyam_lakh: 0.08,
};
