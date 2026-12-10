import { describe, expect, it } from "vitest";
import { ECONOMIC_NODES } from "@/data/nodes";
import {
  computeGraphAnalytics,
  GRAPH_ANALYTICS,
  getTopBetweennessHubs,
} from "@/lib/graphAnalytics";

const node = (
  id: string,
  pillar: "industry" | "resources" | "education" | "city_gateway" = "industry",
) => ({ id, pillar }) as never;

const flow = (
  id: string,
  sourceId: string,
  targetId: string,
  weight: number,
  flowType = "goods_to_gateway" as const,
) => ({ id, sourceId, targetId, weight, flowType }) as never;

describe("graph analytics (deterministic, derived from the editorial graph)", () => {
  it("identifies the bridge node in a chain via betweenness", () => {
    const profiles = computeGraphAnalytics(
      [node("a"), node("b"), node("c"), node("d")],
      [flow("f1", "a", "b", 50), flow("f2", "b", "c", 50), flow("f3", "d", "b", 50)],
    );
    const b = profiles.get("b");
    expect(b).toBeDefined();
    expect(b?.betweenness).toBeGreaterThan(0);
    expect(b?.betweenness).toBeGreaterThan(profiles.get("a")?.betweenness ?? 0);
    expect(b?.betweennessPercentile).toBeGreaterThanOrEqual(75);
  });

  it("flags single-link downstream concentration", () => {
    const profiles = computeGraphAnalytics(
      [node("hub"), node("y"), node("z")],
      [flow("f1", "hub", "y", 90), flow("f2", "hub", "z", 10)],
    );
    const hub = profiles.get("hub");
    expect(hub?.concentration).toBe("downstream");
    expect(hub?.topDownstream[0]?.nodeId).toBe("y");
    expect(hub?.topDownstream[0]?.share).toBeCloseTo(0.9, 5);
    expect(hub?.gatewayOutShare).toBeCloseTo(1, 5);
  });

  it("does not flag balanced hubs and computes pillar percentiles", () => {
    const profiles = computeGraphAnalytics(
      [node("hub"), node("y"), node("z"), node("quiet")],
      [flow("f1", "hub", "y", 50), flow("f2", "hub", "z", 50)],
    );
    expect(profiles.get("hub")?.concentration).toBeNull();
    expect(profiles.get("hub")?.weightedDegreePercentileInPillar).toBeGreaterThan(
      profiles.get("quiet")?.weightedDegreePercentileInPillar ?? 0,
    );
  });

  it("profiles the real atlas graph with a positive-degree Bengaluru hub", () => {
    const blr = GRAPH_ANALYTICS.get("ind_bengaluru_tech_aero");
    expect(blr).toBeDefined();
    expect(blr?.inDegree).toBeGreaterThan(4);
    expect(blr?.weightedDegree).toBeGreaterThan(0);
    expect(ECONOMIC_NODES.length).toBe(GRAPH_ANALYTICS.size);

    const top = getTopBetweennessHubs(5);
    expect(top.length).toBe(5);
    expect(top[0]?.betweenness).toBeGreaterThanOrEqual(top[4]?.betweenness ?? 0);
  });
});
