import { ExternalLink, X } from "lucide-react";
import { DATASET_RELEASE, SOURCES } from "@/data/sources";
import { computeDataQualityScorecard } from "@/lib/dataQuality";
import { useAtlasStore } from "@/lib/store";

function MethodologyModal() {
  const showMethodology = useAtlasStore((s) => s.showMethodology);
  const setShowMethodology = useAtlasStore((s) => s.setShowMethodology);
  const scorecard = computeDataQualityScorecard();

  if (!showMethodology) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[2px]"
      onClick={() => setShowMethodology(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Methodology and data provenance"
    >
      <div
        className="editorial-panel thin-scroll max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-[var(--bg-panel-solid)] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[var(--border-panel)] pb-3">
          <div>
            <div className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Methodology &amp; Data Integrity
            </div>
            <h2 className="font-serif-editorial mt-0.5 text-xl font-semibold text-[var(--text-primary)]">
              How Bharat Economy Map Models India&apos;s Economy
            </h2>
            <div className="font-mono-tabular mt-1 flex flex-wrap items-center gap-2 text-[10px] text-[var(--text-muted)]">
              <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0.5">
                Dataset {DATASET_RELEASE.version}
              </span>
              <span>Released {DATASET_RELEASE.releasedAt}</span>
              <span>· Last verified {DATASET_RELEASE.lastVerifiedAt}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowMethodology(false)}
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Close methodology dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          <section>
            <h3 className="mb-1 text-[11px] font-semibold text-[var(--text-primary)] uppercase">
              1. Provenance &amp; Honesty Badges
            </h3>
            <p>{DATASET_RELEASE.scopeNote}</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              <li>
                <strong className="text-[var(--text-primary)]">Observed:</strong> Directly published
                official statistics with units and reporting period (Economic Survey 2025-26 NSDP,
                RBI Bank Credit-to-Deposit Ratios and 2024-25 crop shares, port MMT/TEUs, MSDE/DGT
                ITI seats, 376 MSME SFURTI artisan clusters, NHAI/DFCCIL lengths).
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Estimated / Derived:</strong> Direct
                policy/range midpoint aggregations or cross-dataset linkages carrying explicit
                caveats.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Modeled:</strong> Inter-regional
                freight, capital, and campus-to-cluster flows (dashed lines) inferred from facility
                siting because live node-to-node shipment telemetry is not openly published in
                India. A flow&apos;s <em>linkage</em> may be sourced while its
                <em> magnitude</em> (weight/volume) stays modeled — each flow carries a separate
                magnitude status, and only flows backed by a dated numeric observation may be shown
                as observed/estimated. Node summaries, specializations and rank weights are
                editorial synthesis; node provenance covers identity, location and named scale
                figures.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">
                  Planned / Editorial (2026–2030):
                </strong>{" "}
                Scheduled infrastructure and industrial corridors distinguished as future scenario
                context, never present operational capacity.
              </li>
            </ul>
          </section>

          <section>
            <h3 className="mb-1 text-[11px] font-semibold text-[var(--text-primary)] uppercase">
              2. Boundaries, Schematic Geometry &amp; Usage Scope
            </h3>
            <p>
              State and district boundaries load from a decoupled topology layer (
              <code className="font-mono-tabular">src/lib/boundaryConfig.ts</code>) built by{" "}
              <code className="font-mono-tabular">scripts/build-boundaries.ts</code> from the
              official NWIC/GSI district dataset (733 districts; Survey of India is the per-feature
              source agency), dissolved to the 36 states/UTs. Regional backdrop landmasses are
              Natural Earth. Resource zones, tourism circuits, and corridor lines are generalized
              editorial geometry for readability, not survey CAD alignments.
            </p>
            <p className="mt-1.5">
              <strong className="text-[var(--text-primary)]">Basemap credits:</strong> the default{" "}
              <em>Topo</em> mode uses Esri World Topo Map tiles (© Esri and contributors —
              attribution shown on the map; free for app embedding, no API key, no share-alike;
              wholesale tile redistribution/offline extraction is restricted by Esri terms).{" "}
              <em>Satellite</em> uses Esri World Imagery under the same Esri attribution terms.
              OpenTopoMap and public-domain SRTM hillshade (AWS Terrain Tiles) were evaluated and
              not adopted: the former adds a CC-BY-SA share-alike condition beyond attribution, the
              latter is relief shading without contour/label detail. Source discovery for boundary
              datasets was assisted by the India Geodata open catalog (CC BY 4.0,
              github.com/yashveeeeeeer/india-geodata); its Survey of India outline-map PDFs are
              reference images only and are not used as data.
            </p>
          </section>

          <section>
            <h3 className="mb-1 text-[11px] font-semibold text-[var(--text-primary)] uppercase">
              3. Dataset Quality Scorecard ({scorecard.version})
            </h3>
            <p>
              Computed from this exact dataset at render time. Gaps are shown, not hidden: most flow
              magnitudes are modeled ranks, and only a minority of flows link to a dated evidence
              record.
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] sm:grid-cols-3">
              {[
                ["Nodes / flows", `${scorecard.totalNodes} / ${scorecard.totalFlows}`],
                [
                  "Flows with evidence",
                  `${scorecard.flowsWithEvidenceIds} (${scorecard.flowsWithEvidencePct}%)`,
                ],
                ["Magnitude observed", String(scorecard.flowsByMagnitude.observed)],
                ["Magnitude estimated", String(scorecard.flowsByMagnitude.estimated)],
                ["Magnitude modeled", String(scorecard.flowsByMagnitude.modeled)],
                ["Sourced flows w/o evidence", String(scorecard.sourcedFlowsWithoutEvidence)],
                ["Evidence records", String(scorecard.evidenceTotal)],
                [
                  "Metric / flow observations",
                  `${scorecard.metricObservations} / ${scorecard.flowObservations}`,
                ],
                [
                  "Sources pinpointed",
                  `${scorecard.sourcesWithTableRef} of ${scorecard.sourcesTotal} with table ref`,
                ],
                ["Stale sources (>3y)", String(scorecard.staleSources)],
                [
                  "Indicator years",
                  scorecard.indicatorYears.length
                    ? `${Math.min(...scorecard.indicatorYears)}–${Math.max(...scorecard.indicatorYears)}`
                    : "—",
                ],
                [
                  "State node coverage",
                  `${scorecard.statesWithNodes}/${scorecard.statesListed} states · min ${scorecard.minNodesPerState} · max ${scorecard.maxNodesPerState}`,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1.5"
                >
                  <div className="text-[9px] tracking-wide text-[var(--text-muted)] uppercase">
                    {label}
                  </div>
                  <div className="font-mono-tabular font-medium text-[var(--text-primary)]">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-[11px] font-semibold text-[var(--text-primary)] uppercase">
              4. Source Registry ({Object.keys(SOURCES).length} References)
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {Object.values(SOURCES).map((src) => (
                <a
                  key={src.id}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-2.5 transition-colors hover:bg-[var(--bg-hover)]"
                >
                  <div className="flex items-start justify-between gap-1 font-medium text-[var(--text-primary)]">
                    <span>{src.title}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </div>
                  <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                    {src.publisher} {src.asOfYear ? `· ${src.asOfYear}` : ""}
                    {src.accessedAt ? ` · verified ${src.accessedAt}` : ""}
                  </div>
                  {src.tableRef && (
                    <div className="mt-0.5 text-[10px] text-[var(--text-secondary)]">
                      {src.tableRef}
                    </div>
                  )}
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default MethodologyModal;
