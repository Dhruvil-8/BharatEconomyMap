import { ArrowRight, FileSearch, GitCompare, X } from "lucide-react";
import { useState } from "react";
import {
  EvidenceInspectorCard,
  MeasurementStatusBadge,
} from "@/components/briefs/EvidenceInspector";
import { METRIC_OBSERVATIONS } from "@/data/observations";
import { STATE_PROFILES } from "@/data/states";
import {
  corridorsByNode,
  evidenceById,
  getBriefForEntity,
  getComparableMatrixRows,
  incomingFlowsByNode,
  nodeById,
  outgoingFlowsByNode,
} from "@/lib/graphIndex";
import type { EconomicNode } from "@/lib/schemas";
import { useAtlasStore } from "@/lib/store";

const INDUSTRIAL_COMPARISON_PRESET = [
  "ind_chennai_hosur_auto",
  "ind_pune_chakan_auto",
  "ind_sanand_auto_semi",
];

function findComparableObservation(node: EconomicNode, comparisonKey: string) {
  const stateObs = METRIC_OBSERVATIONS.find(
    (m) =>
      m.comparisonKey === comparisonKey &&
      m.subjectType === "state" &&
      m.subjectId === node.stateCode,
  );
  if (stateObs) return stateObs;

  const flows = [
    ...(outgoingFlowsByNode.get(node.id) ?? []),
    ...(incomingFlowsByNode.get(node.id) ?? []),
  ];
  const connectedIds = new Set<string>([
    node.id,
    ...flows.map((f) => f.targetId),
    ...flows.map((f) => f.sourceId),
  ]);
  return (
    METRIC_OBSERVATIONS.find(
      (m) => m.comparisonKey === comparisonKey && connectedIds.has(m.subjectId),
    ) ?? null
  );
}

export function CompareMatrixModal() {
  const compareMatrixOpen = useAtlasStore((s) => s.compareMatrixOpen);
  const compareNodeIds = useAtlasStore((s) => s.compareNodeIds);
  const setCompareMatrixOpen = useAtlasStore((s) => s.setCompareMatrixOpen);
  const setCompareNodes = useAtlasStore((s) => s.setCompareNodes);
  const toggleCompareNode = useAtlasStore((s) => s.toggleCompareNode);
  const openBrief = useAtlasStore((s) => s.openBrief);

  const [inspectedEvidenceId, setInspectedEvidenceId] = useState<string | null>(null);

  if (!compareMatrixOpen) return null;

  const nodes = compareNodeIds
    .map((id) => nodeById.get(id))
    .filter((n): n is EconomicNode => Boolean(n));

  const comparableRows = getComparableMatrixRows();
  const inspectedEvidence = inspectedEvidenceId ? evidenceById.get(inspectedEvidenceId) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 backdrop-blur-[2px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Corridor evidence comparison matrix"
      onClick={() => setCompareMatrixOpen(false)}
    >
      <div
        className="editorial-panel thin-scroll flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-[var(--bg-panel-solid)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-panel)] px-5 py-3.5">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              <GitCompare className="h-3.5 w-3.5 text-[var(--pillar-city)]" />
              <span>Evidence Comparison Matrix · No Composite Ranking</span>
            </div>
            <h2 className="font-serif-editorial mt-0.5 text-xl font-semibold text-[var(--text-primary)]">
              Side-by-Side Trade-Offs &amp; Published Evidence Coverage
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareNodes(INDUSTRIAL_COMPARISON_PRESET)}
              className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
            >
              Load 3 Export Hubs
            </button>
            <button
              type="button"
              onClick={() => setCompareMatrixOpen(false)}
              className="rounded p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              aria-label="Close comparison matrix"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {inspectedEvidence && (
            <EvidenceInspectorCard
              evidence={inspectedEvidence}
              onClose={() => setInspectedEvidenceId(null)}
            />
          )}

          {nodes.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[var(--border-hairline)] p-6 text-center text-xs text-[var(--text-muted)]">
              No hubs selected yet. Load the 3 major industrial &amp; export hubs or click Compare
              on any hub in the Atlas.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-[var(--border-panel)]">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead className="border-b border-[var(--border-panel)] bg-[var(--bg-subtle)]">
                  <tr>
                    <th className="w-48 px-3 py-2.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Comparable Dimension
                    </th>
                    {nodes.map((node) => (
                      <th key={node.id} className="px-3 py-2.5 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-semibold text-[var(--text-primary)]">
                              {node.name.split("(")[0]?.trim()}
                            </div>
                            <div className="font-mono-tabular text-[10px] font-normal text-[var(--text-muted)]">
                              {node.regionLabel} · {node.stateCode}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleCompareNode(node.id)}
                            className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            aria-label={`Remove ${node.name}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-panel)] text-[11px]">
                  <tr>
                    <th
                      scope="row"
                      className="bg-[var(--bg-subtle)]/50 px-3 py-2.5 align-top font-semibold text-[var(--text-secondary)]"
                    >
                      Industrial Specialization
                    </th>
                    {nodes.map((node) => (
                      <td
                        key={node.id}
                        className="px-3 py-2.5 align-top text-[var(--text-primary)]"
                      >
                        <div>{node.specializations.join(", ")}</div>
                        {node.anchorOrganizations && (
                          <div className="mt-1 text-[10px] text-[var(--text-muted)]">
                            Anchors: {node.anchorOrganizations.slice(0, 4).join(", ")}
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-[var(--bg-subtle)]/50 px-3 py-2.5 align-top font-semibold text-[var(--text-secondary)]"
                    >
                      Documented Talent Evidence
                    </th>
                    {nodes.map((node) => {
                      const state = STATE_PROFILES[node.stateCode];
                      const talentFlows = (incomingFlowsByNode.get(node.id) ?? []).filter(
                        (f) => f.flowType === "talent_to_cluster",
                      );
                      return (
                        <td key={node.id} className="px-3 py-2.5 align-top">
                          <div className="font-medium text-[var(--text-primary)]">
                            {state?.topInstitutions.slice(0, 3).join(", ")}
                          </div>
                          <div className="mt-1 text-[10px] text-[var(--text-muted)]">
                            {talentFlows.length} mapped talent pipelines ·{" "}
                            {state?.itiLabel ?? "ITI series not tracked"}
                          </div>
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-[var(--bg-subtle)]/50 px-3 py-2.5 align-top font-semibold text-[var(--text-secondary)]"
                    >
                      Gateway &amp; Operational Corridors
                    </th>
                    {nodes.map((node) => {
                      const liveCorr = (corridorsByNode.get(node.id) ?? []).filter(
                        (c) => c.status === "operational",
                      );
                      const goodsOut = (outgoingFlowsByNode.get(node.id) ?? [])
                        .map((f) => nodeById.get(f.targetId)?.name.split("(")[0]?.trim())
                        .filter(Boolean);
                      return (
                        <td key={node.id} className="px-3 py-2.5 align-top">
                          <div className="text-[var(--text-primary)]">
                            Outlets:{" "}
                            {goodsOut.length > 0 ? goodsOut.join(", ") : "Regional road/rail"}
                          </div>
                          <div className="mt-1 text-[10px] text-[var(--text-muted)]">
                            Live corridors:{" "}
                            {liveCorr.length > 0
                              ? liveCorr.map((c) => c.name.split("(")[0]?.trim()).join(", ")
                              : "Highway trunk feeders"}
                          </div>
                        </td>
                      );
                    })}
                  </tr>

                  {comparableRows.map((row) => (
                    <tr key={row.key}>
                      <th
                        scope="row"
                        className="bg-[var(--bg-subtle)]/50 px-3 py-2.5 align-top font-semibold text-[var(--text-secondary)]"
                      >
                        {row.label}
                      </th>
                      {nodes.map((node) => {
                        const obs = findComparableObservation(node, row.key);
                        if (!obs) {
                          return (
                            <td
                              key={node.id}
                              className="px-3 py-2.5 align-top text-[10px] italic text-[var(--text-muted)]"
                            >
                              No uniform comparable series in current dataset
                            </td>
                          );
                        }
                        return (
                          <td key={node.id} className="px-3 py-2.5 align-top">
                            <div className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                              {obs.value.toLocaleString()} {obs.unit}
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              <MeasurementStatusBadge status={obs.status} />
                              <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                                {obs.period}
                              </span>
                              <button
                                type="button"
                                onClick={() => setInspectedEvidenceId(obs.evidenceId)}
                                className="inline-flex items-center gap-0.5 text-[10px] text-[var(--pillar-city)] hover:underline"
                              >
                                <FileSearch className="h-2.5 w-2.5" />
                                Cite
                              </button>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  <tr>
                    <th
                      scope="row"
                      className="bg-[var(--bg-subtle)]/50 px-3 py-2.5 align-top font-semibold text-[var(--text-secondary)]"
                    >
                      Planned Infrastructure (2026–2030)
                    </th>
                    {nodes.map((node) => {
                      const planned = (corridorsByNode.get(node.id) ?? []).filter(
                        (c) => c.status !== "operational",
                      );
                      const brief = getBriefForEntity("node", node.id);
                      const horizonItems = brief?.whatChanged.through2030 ?? [];
                      return (
                        <td key={node.id} className="px-3 py-2.5 align-top">
                          {planned.length === 0 && horizonItems.length === 0 ? (
                            <span className="text-[10px] text-[var(--text-muted)]">
                              None tagged on node timeline
                            </span>
                          ) : (
                            <ul className="space-y-1 text-[var(--text-secondary)]">
                              {planned.map((c) => (
                                <li key={c.id} className="text-[10px]">
                                  <span className="font-semibold text-[var(--pillar-pipeline)]">
                                    {c.commissionedYear ?? "Planned"}:
                                  </span>{" "}
                                  {c.name.split("(")[0]?.trim()}
                                </li>
                              ))}
                              {horizonItems.map((hi) => (
                                <li key={hi.label} className="text-[10px]">
                                  <span className="font-semibold text-[var(--pillar-pipeline)]">
                                    {hi.period}:
                                  </span>{" "}
                                  {hi.label}
                                </li>
                              ))}
                            </ul>
                          )}
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-[var(--bg-subtle)]/50 px-3 py-2.5 align-top font-semibold text-[var(--text-secondary)]"
                    >
                      Evidence Coverage &amp; Brief
                    </th>
                    {nodes.map((node) => {
                      const brief = getBriefForEntity("node", node.id);
                      return (
                        <td key={node.id} className="px-3 py-2.5 align-top">
                          {brief ? (
                            <div className="space-y-1.5">
                              <div className="text-[10px] text-[var(--text-secondary)]">
                                {brief.evidenceIds.length} verified records ·{" "}
                                {brief.dataGaps.length} noted data gaps
                              </div>
                              <button
                                type="button"
                                onClick={() => openBrief(brief.id)}
                                className="inline-flex items-center gap-1 rounded bg-[var(--text-primary)] px-2 py-1 text-[10px] font-medium text-[var(--bg-panel-solid)] hover:opacity-90"
                              >
                                <span>Open {brief.shortLabel} Brief</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-[var(--text-muted)]">
                              Hub dossier provenance only (outside initial brief verticals)
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          <p className="text-[11px] text-[var(--text-muted)]">
            Note: Units and reporting periods are aligned explicitly across comparable rows rather
            than normalized into synthetic rankings. Where statutory non-major port or district
            plant disclosures differ, cells explicitly surface the gap.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CompareMatrixModal;
