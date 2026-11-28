import { ExternalLink } from "lucide-react";
import { SOURCES } from "@/data/sources";
import type { Confidence, Provenance } from "@/lib/schemas";

export function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  const styles: Record<Confidence, string> = {
    sourced:
      "border-[var(--pillar-resources)]/40 text-[var(--pillar-resources)] bg-[var(--pillar-resources)]/10",
    derived: "border-[var(--pillar-city)]/40 text-[var(--pillar-city)] bg-[var(--pillar-city)]/10",
    modeled:
      "border-[var(--pillar-industry)]/40 text-[var(--pillar-industry)] bg-[var(--pillar-industry)]/10",
  };

  const labels: Record<Confidence, string> = {
    sourced: "Sourced",
    derived: "Derived",
    modeled: "Modeled Estimate",
  };

  return (
    <span
      className={`font-mono-tabular inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase ${styles[confidence]}`}
    >
      {labels[confidence]}
    </span>
  );
}

export function SourcesFooter({ provenance }: { provenance: Provenance }) {
  const records = provenance.sourceIds
    .map((id) => SOURCES[id])
    .filter((rec): rec is NonNullable<typeof rec> => Boolean(rec));

  return (
    <div className="border-t border-[var(--border-panel)] pt-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          Provenance &amp; Citations
        </span>
        <ConfidenceBadge confidence={provenance.confidence} />
      </div>

      {provenance.methodNote && (
        <p className="mb-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
          {provenance.methodNote}
        </p>
      )}

      <ul className="space-y-1.5">
        {records.map((rec) => (
          <li key={rec.id} className="text-[11px] leading-snug">
            <a
              href={rec.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
            >
              <span>{rec.title}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
            <div className="text-[10px] text-[var(--text-muted)]">
              {rec.publisher}
              {rec.asOfYear ? ` · ${rec.asOfYear}` : ""}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
