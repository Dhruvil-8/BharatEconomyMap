import { describe, expect, it } from "vitest";
import { INDICATOR_OBSERVATIONS, INDICATORS } from "@/data/indicators";
import { STATE_MACRO_PROFILES } from "@/data/stateMacroMetrics";
import {
  computeCompositeIndex,
  getCorrelation,
  getCrossSection,
  LIVABILITY_WEIGHTS,
  pearson,
  rankValues,
} from "@/lib/indicators";

describe("Public indicator registry", () => {
  it("gives every observation provenance, status, a year and a finite value", () => {
    expect(INDICATORS.length).toBeGreaterThan(15);
    expect(INDICATOR_OBSERVATIONS.length).toBe(INDICATORS.length * STATE_MACRO_PROFILES.length);
    for (const o of INDICATOR_OBSERVATIONS) {
      expect(Number.isFinite(o.value)).toBe(true);
      expect(o.sourceId.length).toBeGreaterThan(0);
      expect(["observed", "estimated", "modeled", "editorial"]).toContain(o.status);
      expect(o.year).toBeGreaterThanOrEqual(2010);
    }
    expect(getCrossSection("gsdp_lakh_cr")).toHaveLength(STATE_MACRO_PROFILES.length);
  });

  it("computes Pearson and tie-aware Spearman correctly", () => {
    expect(pearson([1, 2, 3, 4], [2, 4, 6, 8])).toBeCloseTo(1, 6);
    expect(pearson([1, 2, 3, 4], [8, 6, 4, 2])).toBeCloseTo(-1, 6);
    expect(rankValues([3, 1, 1, 4])).toEqual([3, 1.5, 1.5, 4]);

    const same = getCorrelation("per_capita_income_inr", "per_capita_income_inr");
    expect(same).not.toBeNull();
    expect(same?.spearman).toBeCloseTo(1, 6);
    expect(same?.pearson).toBeCloseTo(1, 6);
    expect(same?.n).toBe(STATE_MACRO_PROFILES.length);

    const missing = getCorrelation("does_not_exist", "gsdp_lakh_cr");
    expect(missing).toBeNull();
  });

  it("builds a transparent index that responds to weights and keeps direction", () => {
    const baseline = computeCompositeIndex(LIVABILITY_WEIGHTS);
    expect(baseline.rows).toHaveLength(STATE_MACRO_PROFILES.length);
    expect(baseline.effectiveWeightSum).toBeCloseTo(1, 6);
    expect(baseline.rows.every((r) => r.score >= 0 && r.score <= 100)).toBe(true);
    expect(baseline.rows[0].score).toBeGreaterThanOrEqual(baseline.rows[1].score);

    const waterOnly = computeCompositeIndex({ water_stress_index: 1 });
    // Lower stress must score better, not worse.
    const ranked = new Map(waterOnly.rows.map((r) => [r.geographyId, r.score]));
    const stress = new Map(
      getCrossSection("water_stress_index").map((p) => [p.geographyId, p.value]),
    );
    const best = waterOnly.rows[0];
    const worst = waterOnly.rows[waterOnly.rows.length - 1];
    expect(stress.get(best.geographyId) ?? Infinity).toBeLessThan(
      stress.get(worst.geographyId) ?? -Infinity,
    );
    expect(ranked.get(best.geographyId) ?? -1).toBeGreaterThan(
      ranked.get(worst.geographyId) ?? 101,
    );

    const empty = computeCompositeIndex({ unknown_metric: 0 });
    expect(empty.effectiveWeightSum).toBe(0);
    expect(empty.rows).toHaveLength(0);
  });
});
