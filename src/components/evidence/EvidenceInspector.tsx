import { ExternalLink, X } from "lucide-react";
import { ConfidenceBadge } from "@/components/dossier/SourcesFooter";
import { DATASET_RELEASE, SOURCES } from "@/data/sources";
import type { EvidenceRecord, MeasurementStatus } from "@/lib/schemas";

const STATUS_STYLE: Record<MeasurementStatus, string> = {
  observed:
    "border-[var(--pillar-resources)]/40 bg-[var(--pillar-resources)]/10 text-[var(--pillar-resources)]",
  estimated: "border-[var(--pillar-city)]/40 bg-[var(--pillar-city)]/10 text-[var(--pillar-city)]",
  modeled:
    "border-[var(--pillar-industry)]/40 bg-[var(--pillar-industry)]/10 text-[var(--pillar-industry)]",
  editorial:
    "border-[var(--pillar-pipeline)]/40 bg-[var(--pillar-pipeline)]/10 text-[var(--pillar-pipeline)]",
};

const STATUS_LABEL: Record<MeasurementStatus, string> = {
  observed: "Observed",
  estimated: "Estimated",
  modeled: "Modeled",
  editorial: "Planned / Editorial",
};

export function MeasurementStatusBadge({ status }: { status: MeasurementStatus }) {
  return (
    <span
      className={`font-mono-tabular inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase ${STATUS_STYLE[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

export function EvidenceInspectorCard({
  evidence,
  onClose,
}: {
  evidence: EvidenceRecord;
  onClose?: () => void;
}) {
  const sources = evidence.sourceIds
    .map((id) => SOURCES[id])
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const period =
    evidence.periodStart && evidence.periodEnd
      ? `${evidence.periodStart} to ${evidence.periodEnd}`
      : (evidence.periodStart ?? evidence.publishedAt ?? "Cited release period");

  return (
    <section
      className="rounded-lg border border-[var(--text-primary)]/25 bg-[var(--bg-panel-solid)] p-3.5 text-xs shadow-sm"
      aria-label={`Evidence details: ${evidence.title}`}
    >
      <div className="flex items-start justify-between gap-2 border-b border-[var(--border-panel)] pb-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <MeasurementStatusBadge status={evidence.status} />
            <ConfidenceBadge confidence={evidence.confidence} />
          </div>
          <h4 className="font-semibold text-[var(--text-primary)]">{evidence.title}</h4>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Close evidence detail"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <dl className="mt-2.5 space-y-2 text-[11px]">
        <div>
          <dt className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Exact Claim
          </dt>
          <dd className="mt-0.5 leading-relaxed text-[var(--text-primary)]">{evidence.claim}</dd>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <dt className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Geography
            </dt>
            <dd className="text-[var(--text-secondary)]">{evidence.geography}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Period &amp; Verified
            </dt>
            <dd className="font-mono-tabular text-[var(--text-secondary)]">
              {period} · Verified {evidence.lastVerifiedAt}
            </dd>
          </div>
        </div>

        <div>
          <dt className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Method
          </dt>
          <dd className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
            {evidence.methodology}
          </dd>
        </div>

        {evidence.caveat && (
          <div className="rounded border border-[var(--pillar-industry)]/30 bg-[var(--pillar-industry)]/8 p-2">
            <dt className="text-[10px] font-semibold tracking-wider text-[var(--pillar-industry)] uppercase">
              Caveat / Scope Limit
            </dt>
            <dd className="mt-0.5 leading-relaxed text-[var(--text-primary)]">{evidence.caveat}</dd>
          </div>
        )}

        <div>
          <dt className="mb-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Primary Sources (Release {DATASET_RELEASE.version})
          </dt>
          <dd className="space-y-1">
            {sources.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-2 py-1 text-[11px] hover:bg-[var(--bg-hover)]"
              >
                <span className="truncate font-medium text-[var(--text-primary)]">
                  {src.title} ({src.publisher}
                  {src.asOfYear ? `, ${src.asOfYear}` : ""})
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--text-muted)]" />
              </a>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
