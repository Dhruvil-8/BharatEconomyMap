import { EVIDENCE_RECORDS } from "@/data/evidence";
import { ECONOMIC_FLOWS } from "@/data/flows";
import { INDICATOR_OBSERVATIONS, INDICATORS } from "@/data/indicators";
import { ECONOMIC_NODES } from "@/data/nodes";
import { FLOW_OBSERVATIONS, METRIC_OBSERVATIONS } from "@/data/observations";
import { DATASET_RELEASE, SOURCES } from "@/data/sources";
import { STATE_PROFILES } from "@/data/states";
import type { MeasurementStatus } from "@/lib/schemas";

/**
 * Release quality scorecard computed from the shipped dataset itself.
 * Rendered in the Methodology panel so coverage and honesty gaps are
 * visible to every reader instead of buried in build logs.
 */
export interface DataQualityScorecard {
  version: string;
  lastVerifiedAt: string;
  totalNodes: number;
  totalFlows: number;
  flowsWithEvidenceIds: number;
  flowsWithEvidencePct: number;
  flowsByMagnitude: Record<MeasurementStatus, number>;
  flowsByConfidence: Record<string, number>;
  /** Linkage claimed sourced but without a linked evidence record. */
  sourcedFlowsWithoutEvidence: number;
  nodesWithCapacityLabel: number;
  sourcesTotal: number;
  sourcesWithTableRef: number;
  sourcesWithAccessedAt: number;
  staleSources: number;
  evidenceTotal: number;
  evidenceByStatus: Record<string, number>;
  metricObservations: number;
  flowObservations: number;
  indicatorsTotal: number;
  indicatorObservations: number;
  indicatorYears: number[];
  statesListed: number;
  statesWithNodes: number;
  minNodesPerState: number;
  maxNodesPerState: number;
}

const STALE_YEARS = 3;

export function computeDataQualityScorecard(): DataQualityScorecard {
  const releaseYear = Number(DATASET_RELEASE.lastVerifiedAt.slice(0, 4));
  const sourceList = Object.values(SOURCES);

  const flowsByMagnitude: Record<MeasurementStatus, number> = {
    observed: 0,
    estimated: 0,
    modeled: 0,
    editorial: 0,
  };
  const flowsByConfidence: Record<string, number> = {};
  let flowsWithEvidenceIds = 0;
  let sourcedFlowsWithoutEvidence = 0;
  for (const flow of ECONOMIC_FLOWS) {
    const magnitude = flow.magnitudeStatus ?? "modeled";
    flowsByMagnitude[magnitude] += 1;
    flowsByConfidence[flow.provenance.confidence] =
      (flowsByConfidence[flow.provenance.confidence] ?? 0) + 1;
    const hasEvidence = (flow.evidenceIds?.length ?? 0) > 0;
    if (hasEvidence) flowsWithEvidenceIds += 1;
    if (flow.provenance.confidence === "sourced" && !hasEvidence) {
      sourcedFlowsWithoutEvidence += 1;
    }
  }

  const evidenceByStatus: Record<string, number> = {};
  for (const record of EVIDENCE_RECORDS) {
    evidenceByStatus[record.status] = (evidenceByStatus[record.status] ?? 0) + 1;
  }

  const nodesPerState = new Map<string, number>();
  for (const code of Object.keys(STATE_PROFILES)) nodesPerState.set(code, 0);
  for (const node of ECONOMIC_NODES) {
    nodesPerState.set(node.stateCode, (nodesPerState.get(node.stateCode) ?? 0) + 1);
  }
  const perStateValues = [...nodesPerState.values()];

  return {
    version: DATASET_RELEASE.version,
    lastVerifiedAt: DATASET_RELEASE.lastVerifiedAt,
    totalNodes: ECONOMIC_NODES.length,
    totalFlows: ECONOMIC_FLOWS.length,
    flowsWithEvidenceIds,
    flowsWithEvidencePct:
      ECONOMIC_FLOWS.length === 0
        ? 0
        : Math.round((flowsWithEvidenceIds / ECONOMIC_FLOWS.length) * 1000) / 10,
    flowsByMagnitude,
    flowsByConfidence,
    sourcedFlowsWithoutEvidence,
    nodesWithCapacityLabel: ECONOMIC_NODES.filter((n) => n.metrics.capacityLabel).length,
    sourcesTotal: sourceList.length,
    sourcesWithTableRef: sourceList.filter((s) => s.tableRef).length,
    sourcesWithAccessedAt: sourceList.filter((s) => s.accessedAt).length,
    staleSources: sourceList.filter(
      (s) => s.asOfYear !== undefined && releaseYear - s.asOfYear > STALE_YEARS,
    ).length,
    evidenceTotal: EVIDENCE_RECORDS.length,
    evidenceByStatus,
    metricObservations: METRIC_OBSERVATIONS.length,
    flowObservations: FLOW_OBSERVATIONS.length,
    indicatorsTotal: INDICATORS.length,
    indicatorObservations: INDICATOR_OBSERVATIONS.length,
    indicatorYears: [...new Set(INDICATOR_OBSERVATIONS.map((o) => o.year))].sort(),
    statesListed: Object.keys(STATE_PROFILES).length,
    statesWithNodes: perStateValues.filter((v) => v > 0).length,
    minNodesPerState: Math.min(...perStateValues),
    maxNodesPerState: Math.max(...perStateValues),
  };
}
