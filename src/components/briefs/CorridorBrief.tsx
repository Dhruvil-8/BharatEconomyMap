import {
  AlertTriangle,
  ArrowRight,
  Check,
  Compass,
  ExternalLink,
  FileSearch,
  GitCompare,
  Share2,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  EvidenceInspectorCard,
  MeasurementStatusBadge,
} from "@/components/briefs/EvidenceInspector";
import { ConfidenceBadge } from "@/components/dossier/SourcesFooter";
import { ValueFlowSchematic } from "@/components/dossier/ValueFlowSchematic";
import { CORRIDOR_BRIEFS } from "@/data/briefs";
import { DATASET_RELEASE, SOURCES } from "@/data/sources";
import {
  evidenceById,
  flowObsByFlowId,
  getBriefBundle,
  incomingFlowsByNode,
  nodeById,
  outgoingFlowsByNode,
} from "@/lib/graphIndex";
import { useAtlasStore } from "@/lib/store";
import { syncUrlFromState } from "@/lib/urlState";

export function CorridorBrief() {
  const perspective = useAtlasStore((s) => s.perspective);
  const activeBriefId = useAtlasStore((s) => s.activeBriefId);
  const openBrief = useAtlasStore((s) => s.openBrief);
  const setPerspective = useAtlasStore((s) => s.setPerspective);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const setCompareNodes = useAtlasStore((s) => s.setCompareNodes);
  const setCompareMatrixOpen = useAtlasStore((s) => s.setCompareMatrixOpen);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [inspectedEvidenceId, setInspectedEvidenceId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const bundle = getBriefBundle(activeBriefId) ?? getBriefBundle(CORRIDOR_BRIEFS[0]?.id ?? "");

  useEffect(() => {
    if (perspective !== "briefs" || !bundle) return;
    setInspectedEvidenceId(null);
    flyTo(bundle.brief.camera);
  }, [perspective, bundle?.brief.id, flyTo]);

  if (perspective !== "briefs" || !bundle) return null;

  const { brief, primaryNodes, gatewayNodes, corridors, connectedFlows, metrics, evidence } =
    bundle;
  const centerNode = primaryNodes[0];
  const incoming = centerNode ? (incomingFlowsByNode.get(centerNode.id) ?? []) : [];
  const outgoing = centerNode ? (outgoingFlowsByNode.get(centerNode.id) ?? []) : [];

  const inspectedEvidence = inspectedEvidenceId ? evidenceById.get(inspectedEvidenceId) : null;

  const uniqueSourceRecords = [...new Set(evidence.flatMap((e) => e.sourceIds))]
    .map((id) => SOURCES[id])
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const handleShareBrief = () => {
    syncUrlFromState();
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCompareAllThree = () => {
    setCompareNodes(["ind_chennai_hosur_auto", "ind_pune_chakan_auto", "ind_sanand_auto_semi"]);
    setCompareMatrixOpen(true);
  };

  return (
    <aside
      aria-label="Corridor intelligence brief"
      className="editorial-panel fixed inset-x-3 bottom-3 z-20 flex max-h-[68vh] flex-col overflow-hidden rounded-xl sm:inset-x-auto sm:top-16 sm:right-4 sm:bottom-4 sm:max-h-none sm:w-[540px] lg:w-[580px]"
    >
      {/* Top Brief Selector & Actions */}
      <div className="border-b border-[var(--border-panel)] px-4 py-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Corridor Intelligence Briefs · {DATASET_RELEASE.version}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCompareAllThree}
              className="inline-flex items-center gap-1 rounded border border-[var(--pillar-city)]/40 bg-[var(--pillar-city)]/10 px-2 py-0.5 text-[10px] font-medium text-[var(--pillar-city)] hover:bg-[var(--pillar-city)]/15"
            >
              <GitCompare className="h-3 w-3" />
              <span>Compare Industrial Hubs</span>
            </button>
            <button
              type="button"
              onClick={handleShareBrief}
              className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              title="Copy shareable brief URL"
            >
              {copied ? (
                <Check className="h-3 w-3 text-[var(--pillar-resources)]" />
              ) : (
                <Share2 className="h-3 w-3" />
              )}
              <span>{copied ? "Copied" : "Share"}</span>
            </button>
          </div>
        </div>

        <div className="thin-scroll flex gap-1.5 overflow-x-auto pb-0.5">
          {CORRIDOR_BRIEFS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => openBrief(b.id)}
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                b.id === brief.id
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              {b.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable 6-Section Brief Body */}
      <div className="thin-scroll flex-1 space-y-5 overflow-y-auto px-4 py-4">
        <header>
          <div className="font-mono-tabular mb-1 flex flex-wrap items-center gap-2 text-[10px] text-[var(--text-muted)] uppercase">
            <span>{brief.sectorLabel}</span>
            <span>/</span>
            <span>Verified {brief.lastVerifiedAt}</span>
          </div>
          <h2 className="font-serif-editorial text-xl leading-snug font-semibold text-[var(--text-primary)]">
            {brief.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            {brief.subtitle}
          </p>
        </header>

        {/* Inline Evidence Inspector when a user selects any claim/row */}
        {inspectedEvidence && (
          <EvidenceInspectorCard
            evidence={inspectedEvidence}
            onClose={() => setInspectedEvidenceId(null)}
          />
        )}

        {/* 1. The Takeaway */}
        <section className="rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3.5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              1. The Takeaway
            </h3>
            <ConfidenceBadge confidence={brief.takeaway.confidence} />
          </div>
          <p className="text-xs leading-relaxed font-medium text-[var(--text-primary)]">
            {brief.takeaway.conclusion}
          </p>
          <p className="mt-2 border-t border-[var(--border-panel)] pt-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--pillar-industry)]">Counterpoint: </strong>
            {brief.takeaway.counterpoint}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
            <span>{brief.takeaway.caveat}</span>
            <button
              type="button"
              onClick={() => setInspectedEvidenceId(brief.takeaway.evidenceIds[0] ?? null)}
              className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--pillar-city)] hover:underline"
            >
              <FileSearch className="h-3 w-3" />
              Inspect claim
            </button>
          </div>
        </section>

        {/* 2. Economic System */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              2. Economic System (Upstream -&gt; Cluster -&gt; Gateways)
            </h3>
            {centerNode && (
              <button
                type="button"
                onClick={() => {
                  setPerspective("atlas");
                  setSelected({ kind: "node", id: centerNode.id });
                }}
                className="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--pillar-city)] hover:underline"
              >
                <Compass className="h-3 w-3" />
                Open hub in Atlas
              </button>
            )}
          </div>

          {centerNode && (
            <ValueFlowSchematic centerNode={centerNode} incoming={incoming} outgoing={outgoing} />
          )}

          <div className="space-y-1.5">
            {connectedFlows.map((flow) => {
              const src = nodeById.get(flow.sourceId);
              const tgt = nodeById.get(flow.targetId);
              const obs = flowObsByFlowId.get(flow.id)?.[0];
              const linkEvId = obs?.evidenceId ?? flow.evidenceIds?.[0];
              return (
                <div
                  key={flow.id}
                  className="flex items-start justify-between gap-2 rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-2.5 py-2 text-[11px]"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-[var(--text-primary)]">
                      {src?.name.split("(")[0]?.trim() ?? flow.sourceId} -&gt;{" "}
                      {tgt?.name.split("(")[0]?.trim() ?? flow.targetId}
                    </div>
                    <div className="text-[10px] text-[var(--text-secondary)]">
                      {obs?.measure ?? flow.volumeLabel}
                    </div>
                    {obs?.caveat && (
                      <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                        Caveat: {obs.caveat}
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    {obs ? (
                      <MeasurementStatusBadge status={obs.status} />
                    ) : (
                      <ConfidenceBadge confidence={flow.provenance.confidence} />
                    )}
                    {linkEvId && (
                      <button
                        type="button"
                        onClick={() => setInspectedEvidenceId(linkEvId)}
                        className="text-[10px] text-[var(--pillar-city)] hover:underline"
                      >
                        Source &amp; method
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Evidence Table */}
        <section className="space-y-2">
          <h3 className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            3. Evidence Table (Click any metric to inspect provenance)
          </h3>
          <div className="overflow-x-auto rounded-lg border border-[var(--border-panel)]">
            <table className="w-full border-collapse text-left text-[11px]">
              <thead className="border-b border-[var(--border-panel)] bg-[var(--bg-subtle)] text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                <tr>
                  <th className="px-2.5 py-2 font-semibold">Metric</th>
                  <th className="px-2.5 py-2 font-semibold">Value</th>
                  <th className="px-2.5 py-2 font-semibold">Period</th>
                  <th className="px-2.5 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-panel)]">
                {metrics.map((m) => (
                  <tr
                    key={m.id}
                    onClick={() => setInspectedEvidenceId(m.evidenceId)}
                    className={`cursor-pointer transition-colors hover:bg-[var(--bg-hover)] ${
                      inspectedEvidenceId === m.evidenceId ? "bg-[var(--bg-hover)]" : ""
                    }`}
                  >
                    <td className="px-2.5 py-2 font-medium text-[var(--text-primary)]">
                      {m.metric}
                    </td>
                    <td className="font-mono-tabular px-2.5 py-2 whitespace-nowrap text-[var(--text-primary)]">
                      {m.value.toLocaleString()} {m.unit}
                    </td>
                    <td className="font-mono-tabular px-2.5 py-2 whitespace-nowrap text-[var(--text-muted)]">
                      {m.period}
                    </td>
                    <td className="px-2.5 py-2 whitespace-nowrap">
                      <MeasurementStatusBadge status={m.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. What Changed */}
        <section className="space-y-2.5">
          <h3 className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            4. What Changed (Completed Capacity vs 2030 Planned Horizon)
          </h3>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="space-y-2 rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3">
              <div className="text-[10px] font-semibold tracking-wider text-[var(--pillar-resources)] uppercase">
                Operational / Post-2020 Changes
              </div>
              {brief.whatChanged.since2020.map((ch) => (
                <div key={ch.label} className="space-y-0.5 text-[11px]">
                  <div className="flex items-center justify-between gap-1 font-semibold text-[var(--text-primary)]">
                    <span>{ch.label}</span>
                    <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                      {ch.period}
                    </span>
                  </div>
                  <p className="leading-relaxed text-[var(--text-secondary)]">{ch.detail}</p>
                  <button
                    type="button"
                    onClick={() => setInspectedEvidenceId(ch.evidenceId)}
                    className="text-[10px] text-[var(--pillar-city)] hover:underline"
                  >
                    Inspect evidence
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-2 rounded-lg border border-dashed border-[var(--pillar-pipeline)]/55 bg-[var(--pillar-pipeline)]/6 p-3">
              <div className="text-[10px] font-semibold tracking-wider text-[var(--pillar-pipeline)] uppercase">
                Scenario Context (2026–2030 Planned)
              </div>
              {brief.whatChanged.through2030.map((ch) => (
                <div key={ch.label} className="space-y-0.5 text-[11px]">
                  <div className="flex items-center justify-between gap-1 font-semibold text-[var(--text-primary)]">
                    <span>{ch.label}</span>
                    <span className="font-mono-tabular text-[10px] text-[var(--pillar-pipeline)]">
                      {ch.period}
                    </span>
                  </div>
                  <p className="leading-relaxed text-[var(--text-secondary)]">{ch.detail}</p>
                  <button
                    type="button"
                    onClick={() => setInspectedEvidenceId(ch.evidenceId)}
                    className="text-[10px] text-[var(--pillar-city)] hover:underline"
                  >
                    Inspect source
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[10px] text-[var(--text-muted)]">
            <span>Linked Corridors &amp; Gateways:</span>
            {[
              ...corridors.map((c) => c.name.split("(")[0]?.trim()),
              ...gatewayNodes.map((g) => g.name.split("(")[0]?.trim()),
            ].map((lbl) => (
              <span
                key={lbl}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[var(--text-secondary)]"
              >
                {lbl}
              </span>
            ))}
          </div>
        </section>

        {/* 5. Risks, Unknowns & Data Gaps */}
        <section className="space-y-2">
          <h3 className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            <AlertTriangle className="h-3 w-3 text-[var(--pillar-industry)]" />
            <span>5. Risks, Unknowns &amp; Data Gaps</span>
          </h3>

          <div className="space-y-1.5">
            {brief.risksAndUnknowns.map((risk) => (
              <div
                key={risk.title}
                className="rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-3 py-2 text-[11px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--text-primary)]">{risk.title}</span>
                  <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[9px] uppercase text-[var(--text-muted)]">
                    {risk.kind.replace(/_/g, " ")}
                  </span>
                </div>
                <p className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">{risk.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded border border-dashed border-[var(--border-hairline)] p-2.5 text-[11px]">
            <div className="mb-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Published Data Gaps (Not Estimated)
            </div>
            <ul className="list-disc space-y-1 pl-4 text-[var(--text-secondary)]">
              {brief.dataGaps.map((gap) => (
                <li key={gap}>{gap}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Sources and Methods */}
        <section className="space-y-2 border-t border-[var(--border-panel)] pt-3">
          <h3 className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            6. Sources &amp; Methods ({uniqueSourceRecords.length} References)
          </h3>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {uniqueSourceRecords.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start justify-between gap-2 rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-2 text-[11px] hover:bg-[var(--bg-hover)]"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium text-[var(--text-primary)]">{src.title}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {src.publisher}
                    {src.asOfYear ? ` · ${src.asOfYear}` : ""}
                  </div>
                </div>
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--text-muted)]" />
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* Footer Switcher to Comparison Matrix */}
      <div className="flex items-center justify-between border-t border-[var(--border-panel)] bg-[var(--bg-subtle)] px-4 py-2.5 text-[11px]">
        <span className="text-[var(--text-muted)]">
          Side-by-side comparable evidence without composite scores
        </span>
        <button
          type="button"
          onClick={handleCompareAllThree}
          className="inline-flex items-center gap-1 rounded bg-[var(--text-primary)] px-2.5 py-1 font-medium text-[var(--bg-panel-solid)] hover:opacity-90"
        >
          <span>Compare Alternatives</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </aside>
  );
}

export default CorridorBrief;
