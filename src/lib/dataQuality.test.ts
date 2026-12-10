import { describe, expect, it } from "vitest";
import { ECONOMIC_FLOWS } from "@/data/flows";
import { ECONOMIC_NODES } from "@/data/nodes";
import { computeDataQualityScorecard } from "@/lib/dataQuality";

describe("data quality scorecard", () => {
  const scorecard = computeDataQualityScorecard();

  it("reconciles flow evidence coverage with the raw dataset", () => {
    const expected = ECONOMIC_FLOWS.filter((f) => (f.evidenceIds?.length ?? 0) > 0).length;
    expect(scorecard.flowsWithEvidenceIds).toBe(expected);
    expect(scorecard.totalFlows).toBe(ECONOMIC_FLOWS.length);
    expect(scorecard.flowsWithEvidencePct).toBeGreaterThanOrEqual(0);
    expect(scorecard.flowsWithEvidencePct).toBeLessThanOrEqual(100);
  });

  it("keeps modeled magnitudes dominant and fully accounted", () => {
    const { flowsByMagnitude } = scorecard;
    const total = Object.values(flowsByMagnitude).reduce((a, b) => a + b, 0);
    expect(total).toBe(ECONOMIC_FLOWS.length);
    expect(flowsByMagnitude.modeled).toBeGreaterThan(flowsByMagnitude.observed);
    expect(scorecard.sourcedFlowsWithoutEvidence).toBeGreaterThanOrEqual(0);
  });

  it("reports state coverage honestly, including thin states", () => {
    expect(scorecard.statesListed).toBe(36);
    expect(scorecard.statesWithNodes).toBeLessThanOrEqual(36);
    expect(scorecard.statesWithNodes).toBeGreaterThanOrEqual(30);
    expect(scorecard.minNodesPerState).toBeGreaterThanOrEqual(0);
    expect(scorecard.maxNodesPerState).toBeGreaterThan(scorecard.minNodesPerState);
  });

  it("surfaces indicator vintage years", () => {
    expect(scorecard.indicatorYears).toContain(2025);
    expect(scorecard.indicatorObservations).toBeGreaterThan(scorecard.indicatorsTotal);
    expect(scorecard.totalNodes).toBe(ECONOMIC_NODES.length);
  });
});
