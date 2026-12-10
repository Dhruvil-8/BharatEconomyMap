import { describe, expect, it } from "vitest";
import { INDICATOR_OBSERVATIONS, INDICATORS } from "@/data/indicators";
import { STATE_MACRO_PROFILES } from "@/data/stateMacroMetrics";
import {
  getCorrelation,
  getCrossSection,
  getMetricSeries,
  getRankDivergence,
  getSeriesCagr,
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

  it("reports correlation uncertainty (CI + approx p) and region peers", () => {
    const selfCorr = getCorrelation("per_capita_income_inr", "per_capita_income_inr");
    expect(selfCorr?.spearman).toBeCloseTo(1, 6);
    expect(selfCorr?.pValueApprox).toBeLessThan(0.001);
    expect(selfCorr?.spearmanCiLo).toBeGreaterThan(0.9);
    expect(selfCorr?.spearmanCiHi).toBeLessThanOrEqual(1);

    const allIndia = getCorrelation("per_capita_income_inr", "exports_usd_bn");
    const south = getCorrelation("per_capita_income_inr", "exports_usd_bn", "South");
    expect(allIndia).not.toBeNull();
    expect(south).not.toBeNull();
    expect(south?.n).toBeLessThan(allIndia?.n ?? 0);
    expect(south?.n).toBeGreaterThanOrEqual(3);
    expect(allIndia?.spearmanCiLo).toBeLessThanOrEqual(allIndia?.spearmanCiHi ?? 0);
    expect(allIndia?.pValueApprox).toBeGreaterThanOrEqual(0);
    expect(allIndia?.pValueApprox).toBeLessThanOrEqual(1);
  });

  it("ranks the most divergent states between two metrics", () => {
    const rows = getRankDivergence(
      "per_capita_income_inr",
      "population_density_sqkm",
      undefined,
      5,
    );
    expect(rows.length).toBe(5);
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i - 1]?.gap).toBeGreaterThanOrEqual(rows[i]?.gap ?? 0);
    }
    expect(rows[0]?.gap).toBeGreaterThan(0);
    expect(rows[0]?.name.length).toBeGreaterThan(0);
    expect(
      getRankDivergence("per_capita_income_inr", "exports_usd_bn", "South", 5).length,
    ).toBeGreaterThan(0);
  });

  it("exposes the Economic Survey NSDP time series with derived CAGR", () => {
    const mh = getMetricSeries("state", "MH", "Per Capita NSDP (current prices)");
    expect(mh.length).toBe(9);
    expect(mh[0]?.period).toBe("2016-17");
    expect(mh[mh.length - 1]?.period).toBe("2024-25");
    expect(mh[mh.length - 1]?.value).toBe(309340);
    expect(mh.every((o) => o.status === "observed")).toBe(true);

    const cagr = getSeriesCagr(mh);
    expect(cagr?.years).toBe(8);
    expect(cagr?.cagrPct).toBeGreaterThan(5);

    expect(getMetricSeries("state", "MH", "No Such Metric")).toEqual([]);
    expect(getSeriesCagr([])).toBeNull();
    expect(getSeriesCagr(mh.slice(0, 1))).toBeNull();
  });

  it("keeps explicit metric direction so no view silently flips meaning", () => {
    // Policy (UPGRADE_PLAN §2): no synthetic composite score is published.
    // Direction metadata remains on every indicator for honest shading.
    for (const indicator of INDICATORS) {
      expect(typeof indicator.higherIsBetter).toBe("boolean");
      expect(indicator.unit.length).toBeGreaterThan(0);
      expect(indicator.sourceId.length).toBeGreaterThan(0);
    }
    const byId = new Map(INDICATORS.map((i) => [i.id, i]));
    expect(byId.get("water_stress_index")?.higherIsBetter).toBe(false);
    expect(byId.get("cold_storage_deficit_pct")?.higherIsBetter).toBe(false);
    expect(byId.get("per_capita_income_inr")?.higherIsBetter).toBe(true);
  });
});
