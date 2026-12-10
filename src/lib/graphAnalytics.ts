import { ECONOMIC_FLOWS } from "@/data/flows";
import { ECONOMIC_NODES } from "@/data/nodes";
import type { EconomicFlow, EconomicNode } from "@/lib/schemas";

/**
 * Deterministic analytics derived from the curated flow graph. Everything
 * here is computed from the same editorial linkages the map draws — weights
 * are 1-100 display ranks, so results describe position in the *atlas
 * graph* (a structural reading aid), never measured shipment volumes.
 */

interface NeighborWeight {
  nodeId: string;
  flowId: string;
  weight: number;
  /** Share of the node's total weighted in/out flow (0-1). */
  share: number;
}

export interface NodeGraphProfile {
  nodeId: string;
  inDegree: number;
  outDegree: number;
  weightedIn: number;
  weightedOut: number;
  weightedDegree: number;
  /** Brandes betweenness on the unweighted directed graph. */
  betweenness: number;
  /** 0-100 percentile among all nodes. */
  betweennessPercentile: number;
  /** 0-100 percentile of weighted degree within the node's pillar. */
  weightedDegreePercentileInPillar: number;
  topUpstream: NeighborWeight[];
  topDownstream: NeighborWeight[];
  /** Share of outgoing weighted flow whose target is a port/airport. */
  gatewayOutShare: number;
  /**
   * Set when one neighbor carries >=60% of weighted flow on either side —
   * a single-link dependence in the editorial graph worth investigating,
   * not evidence of a real-world bottleneck by itself.
   */
  concentration: ("upstream" | "downstream") | null;
}

type NodeLike = Pick<EconomicNode, "id" | "pillar">;
type FlowLike = Pick<EconomicFlow, "id" | "sourceId" | "targetId" | "weight" | "flowType">;

const CONCENTRATION_THRESHOLD = 0.6;

function percentileOf(value: number, values: number[]): number {
  if (values.length === 0) return 0;
  const below = values.filter((v) => v < value).length;
  const equal = values.filter((v) => v === value).length;
  // Mid-rank percentile so ties do not inflate the score.
  return Math.round(((below + equal / 2) / values.length) * 100);
}

export function computeGraphAnalytics(
  nodes: NodeLike[],
  flows: FlowLike[],
): Map<string, NodeGraphProfile> {
  const adjacency = new Map<string, string[]>(nodes.map((n) => [n.id, []]));
  const reverse = new Map<string, string[]>(nodes.map((n) => [n.id, []]));
  const incoming = new Map<string, FlowLike[]>(nodes.map((n) => [n.id, []]));
  const outgoing = new Map<string, FlowLike[]>(nodes.map((n) => [n.id, []]));

  for (const flow of flows) {
    adjacency.get(flow.sourceId)?.push(flow.targetId);
    reverse.get(flow.targetId)?.push(flow.sourceId);
    incoming.get(flow.targetId)?.push(flow);
    outgoing.get(flow.sourceId)?.push(flow);
  }

  // Brandes algorithm (unweighted, directed) — 236 nodes / 242 flows is trivial.
  const betweenness = new Map<string, number>(nodes.map((n) => [n.id, 0]));
  for (const source of nodes) {
    const stack: string[] = [];
    const predecessors = new Map<string, string[]>(nodes.map((n) => [n.id, []]));
    const sigma = new Map<string, number>(nodes.map((n) => [n.id, 0]));
    const dist = new Map<string, number>(nodes.map((n) => [n.id, -1]));
    sigma.set(source.id, 1);
    dist.set(source.id, 0);
    const queue: string[] = [source.id];
    while (queue.length > 0) {
      const v = queue.shift() as string;
      stack.push(v);
      for (const w of adjacency.get(v) ?? []) {
        if ((dist.get(w) ?? -1) < 0) {
          queue.push(w);
          dist.set(w, (dist.get(v) ?? 0) + 1);
        }
        if (dist.get(w) === (dist.get(v) ?? 0) + 1) {
          sigma.set(w, (sigma.get(w) ?? 0) + (sigma.get(v) ?? 0));
          predecessors.get(w)?.push(v);
        }
      }
    }
    const delta = new Map<string, number>(nodes.map((n) => [n.id, 0]));
    while (stack.length > 0) {
      const w = stack.pop() as string;
      for (const v of predecessors.get(w) ?? []) {
        const coeff = ((sigma.get(v) ?? 0) / (sigma.get(w) || 1)) * (1 + (delta.get(w) ?? 0));
        delta.set(v, (delta.get(v) ?? 0) + coeff);
      }
      if (w !== source.id) betweenness.set(w, (betweenness.get(w) ?? 0) + (delta.get(w) ?? 0));
    }
  }

  const weightedByNode = new Map<string, number>();
  for (const n of nodes) {
    const sum =
      (incoming.get(n.id) ?? []).reduce((s, f) => s + f.weight, 0) +
      (outgoing.get(n.id) ?? []).reduce((s, f) => s + f.weight, 0);
    weightedByNode.set(n.id, sum);
  }

  const profiles = new Map<string, NodeGraphProfile>();
  const allBetweenness = [...betweenness.values()];
  for (const node of nodes) {
    const inFlows = incoming.get(node.id) ?? [];
    const outFlows = outgoing.get(node.id) ?? [];
    const weightedIn = inFlows.reduce((s, f) => s + f.weight, 0);
    const weightedOut = outFlows.reduce((s, f) => s + f.weight, 0);

    const topUpstream: NeighborWeight[] = inFlows
      .map((f) => ({
        nodeId: f.sourceId,
        flowId: f.id,
        weight: f.weight,
        share: weightedIn === 0 ? 0 : f.weight / weightedIn,
      }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 3);
    const topDownstream: NeighborWeight[] = outFlows
      .map((f) => ({
        nodeId: f.targetId,
        flowId: f.id,
        weight: f.weight,
        share: weightedOut === 0 ? 0 : f.weight / weightedOut,
      }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 3);

    const pillarValues = nodes
      .filter((n) => n.pillar === node.pillar)
      .map((n) => weightedByNode.get(n.id) ?? 0);

    const gatewayWeightedOut = outFlows
      .filter((f) => f.flowType === "goods_to_gateway")
      .reduce((s, f) => s + f.weight, 0);

    const concentration: NodeGraphProfile["concentration"] =
      (topDownstream[0]?.share ?? 0) >= CONCENTRATION_THRESHOLD && outFlows.length > 1
        ? "downstream"
        : (topUpstream[0]?.share ?? 0) >= CONCENTRATION_THRESHOLD && inFlows.length > 1
          ? "upstream"
          : null;

    profiles.set(node.id, {
      nodeId: node.id,
      inDegree: inFlows.length,
      outDegree: outFlows.length,
      weightedIn,
      weightedOut,
      weightedDegree: weightedIn + weightedOut,
      betweenness: betweenness.get(node.id) ?? 0,
      betweennessPercentile: percentileOf(betweenness.get(node.id) ?? 0, allBetweenness),
      weightedDegreePercentileInPillar: percentileOf(
        weightedByNode.get(node.id) ?? 0,
        pillarValues,
      ),
      topUpstream,
      topDownstream,
      gatewayOutShare: weightedOut === 0 ? 0 : gatewayWeightedOut / weightedOut,
      concentration,
    });
  }

  return profiles;
}

export const GRAPH_ANALYTICS = computeGraphAnalytics(ECONOMIC_NODES, ECONOMIC_FLOWS);

export function getTopBetweennessHubs(limit = 10): NodeGraphProfile[] {
  return [...GRAPH_ANALYTICS.values()]
    .sort((a, b) => b.betweenness - a.betweenness)
    .slice(0, limit);
}
