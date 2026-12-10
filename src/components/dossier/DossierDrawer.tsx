import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, GitCompare, GraduationCap, MapPin, Route, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfidenceBadge, SourcesFooter } from "@/components/dossier/SourcesFooter";
import { ValueFlowSchematic } from "@/components/dossier/ValueFlowSchematic";
import {
  EvidenceInspectorCard,
  MeasurementStatusBadge,
} from "@/components/evidence/EvidenceInspector";
import { NODE_DISTRICTS } from "@/data/nodeDistricts";
import { ECONOMIC_NODES } from "@/data/nodes";
import { METRIC_OBSERVATIONS } from "@/data/observations";
import { GRAPH_ANALYTICS } from "@/lib/graphAnalytics";
import {
  beltById,
  beltsByNode,
  corridorById,
  corridorsByNode,
  evidenceById,
  flowObsByFlowId,
  getStateInsights,
  incomingFlowsByNode,
  nodeById,
  outgoingFlowsByNode,
  tourismById,
} from "@/lib/graphIndex";
import { getMetricSeries, getSeriesCagr } from "@/lib/indicators";
import type { EconomicNode } from "@/lib/schemas";
import { useAtlasStore } from "@/lib/store";

/** Only allow https links to real web origins in external-link buttons. */
function safeExternalUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.includes(".") ? url.href : null;
  } catch {
    return null;
  }
}

const PILLAR_LABEL: Record<EconomicNode["pillar"], string> = {
  resources: "Agriculture & Natural Resources",
  industry: "Industry Cluster / Hub",
  education: "Top Education & Talent",
  city_gateway: "City Cluster / Gateway",
};

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLng = ((bLng - aLng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function getNearbyHubs(lat: number, lng: number, excludeId?: string, maxKm = 250) {
  return ECONOMIC_NODES.filter((n) => n.id !== excludeId)
    .map((n) => ({ node: n, km: Math.round(haversineKm(lat, lng, n.lat, n.lng)) }))
    .filter((item) => item.km <= maxKm)
    .sort((a, b) => a.km - b.km)
    .slice(0, 5);
}

function DossierDrawer() {
  const selected = useAtlasStore((s) => s.selected);
  const perspective = useAtlasStore((s) => s.perspective);
  const timelineYear = useAtlasStore((s) => s.timelineYear);
  const timelineEnabled = useAtlasStore((s) => s.timelineEnabled);
  const compareNodeIds = useAtlasStore((s) => s.compareNodeIds);

  const setSelected = useAtlasStore((s) => s.setSelected);
  const toggleCompareNode = useAtlasStore((s) => s.toggleCompareNode);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [tab, setTab] = useState<"overview" | "evidence">("overview");
  useEffect(() => {
    setTab("overview");
  }, [selected?.kind, selected?.id]);

  if (perspective !== "atlas" || !selected) return null;

  const node = selected.kind === "node" ? nodeById.get(selected.id) : null;
  const corridor = selected.kind === "corridor" ? corridorById.get(selected.id) : null;
  const belt = selected.kind === "belt" ? beltById.get(selected.id) : null;
  const tourism = selected.kind === "tourism" ? tourismById.get(selected.id) : null;
  const stateInsights =
    selected.kind === "state" ? getStateInsights(selected.id, selected.name ?? selected.id) : null;
  const subjectMetrics = METRIC_OBSERVATIONS.filter((m) => m.subjectId === selected.id);
  const nodeFlowObs = node
    ? [
        ...(incomingFlowsByNode.get(node.id) ?? []),
        ...(outgoingFlowsByNode.get(node.id) ?? []),
      ].flatMap((f) => flowObsByFlowId.get(f.id) ?? [])
    : [];
  const linkedEvidence = [
    ...new Set([
      ...subjectMetrics.map((m) => m.evidenceId),
      ...nodeFlowObs.map((fo) => fo.evidenceId),
    ]),
  ]
    .map((id) => evidenceById.get(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const jumpToNode = (target: EconomicNode) => {
    setSelected({ kind: "node", id: target.id });
    flyTo({ lng: target.lng, lat: target.lat, zoom: 6.2, pitch: 24 });
  };

  const activeProvenance =
    node?.provenance ??
    corridor?.provenance ??
    belt?.provenance ??
    stateInsights?.profile.provenance ??
    null;

  return (
    <AnimatePresence>
      <motion.aside
        key={`${selected.kind}-${selected.id}`}
        initial={{ x: 24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 24, opacity: 0 }}
        transition={{ duration: 0.2 }}
        aria-label="Entity dossier inspector"
        className="editorial-panel fixed inset-x-3 bottom-16 z-30 flex max-h-[64vh] flex-col overflow-hidden rounded-xl sm:inset-x-auto sm:top-16 sm:right-4 sm:bottom-4 sm:max-h-none sm:w-[420px]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2 border-b border-[var(--border-panel)] px-4 py-3">
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              {node && (
                <>
                  <span>{PILLAR_LABEL[node.pillar]}</span>
                  <span>/</span>
                  <span className="font-mono-tabular">{node.stateCode}</span>
                </>
              )}
              {corridor && (
                <>
                  <span>Infrastructure Corridor</span>
                  <span>/</span>
                  <span>{corridor.era.replace(/_/g, " ")}</span>
                </>
              )}
              {belt && (
                <>
                  <span>
                    {belt.beltType === "tourism_circuit"
                      ? "Tourism & Hospitality Circuit"
                      : "Primary Resource Belt"}
                  </span>
                  <span>/</span>
                  <span>{belt.states.slice(0, 2).join(", ")}</span>
                </>
              )}
              {stateInsights && (
                <>
                  <span>State Economic Profile</span>
                  <span>/</span>
                  <span className="font-mono-tabular">{stateInsights.profile.code}</span>
                </>
              )}
              {tourism && (
                <>
                  <span>{tourism.circuitTag}</span>
                  <span>/</span>
                  <span>{tourism.stateName}</span>
                </>
              )}
            </div>

            <h2 className="font-serif-editorial text-lg leading-tight font-semibold text-[var(--text-primary)]">
              {node?.name ??
                corridor?.name ??
                belt?.name ??
                tourism?.name ??
                stateInsights?.profile.name}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <div className="inline-flex rounded-full border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-0.5">
                <button
                  type="button"
                  onClick={() => setTab("overview")}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                    tab === "overview"
                      ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setTab("evidence")}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                    tab === "evidence"
                      ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Evidence ({linkedEvidence.length})
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelected(null)}
            className="rounded p-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Close dossier (Esc)"
            title="Close (Esc)"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="thin-scroll flex-1 space-y-4 overflow-y-auto px-4 py-3.5">
          {tab === "evidence" ? (
            <div className="space-y-3">
              {subjectMetrics.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Dated Observations
                  </div>
                  {subjectMetrics.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-2 rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-2.5 py-2 text-[11px]"
                    >
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">{m.metric}</div>
                        <div className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                          {m.value.toLocaleString()} {m.unit} · {m.period}
                        </div>
                      </div>
                      <MeasurementStatusBadge status={m.status} />
                    </div>
                  ))}
                </div>
              )}

              {linkedEvidence.length > 0 ? (
                <div className="space-y-2.5">
                  {linkedEvidence.map((ev) => (
                    <EvidenceInspectorCard key={ev.id} evidence={ev} />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-[var(--border-hairline)] p-3 text-xs text-[var(--text-secondary)]">
                  No normalized dated observation is published for this entity yet. Its identity,
                  location and named scale figures rely on the general provenance documented below;
                  treat unattributed magnitudes as editorial ranks, not measurements.
                </div>
              )}

              {activeProvenance && <SourcesFooter provenance={activeProvenance} />}
            </div>
          ) : (
            <>
              {node && (
                <NodeDossierBody
                  node={node}
                  timelineEnabled={timelineEnabled}
                  timelineYear={timelineYear}
                  isPinned={compareNodeIds.includes(node.id)}
                  onToggleCompare={() => toggleCompareNode(node.id)}
                  onJumpNode={jumpToNode}
                  onSelectCorridor={(id) => setSelected({ kind: "corridor", id })}
                />
              )}

              {stateInsights && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <ConfidenceBadge confidence={stateInsights.profile.provenance.confidence} />
                    <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                      {stateInsights.nodes.length} mapped hubs · {stateInsights.flows.length} flows
                    </span>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold text-[var(--pillar-industry)]">
                      {stateInsights.profile.economicRole}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {stateInsights.profile.summary}
                    </p>
                  </div>

                  {(stateInsights.profile.gsdpLabel ||
                    stateInsights.profile.perCapitaNsdLabel ||
                    stateInsights.profile.creditLabel ||
                    stateInsights.profile.topCropsLabel ||
                    stateInsights.profile.exportShareLabel ||
                    stateInsights.profile.itExportLabel ||
                    stateInsights.profile.itiLabel ||
                    stateInsights.profile.sfurtiLabel ||
                    stateInsights.profile.tourismLabel) && (
                    <div className="space-y-1.5 rounded-md border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3 text-[11px]">
                      <div className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        Economic Value &amp; Workforce Scale
                      </div>
                      {stateInsights.profile.gsdpLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">GSDP / NSDP Scale: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.gsdpLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.perCapitaNsdLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">Per Capita Income: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.perCapitaNsdLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.creditLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">Bank Credit / CDR: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.creditLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.topCropsLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">Top Agri Share: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.topCropsLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.exportShareLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">Merchandise Exports: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.exportShareLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.itExportLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">IT / Software Exports: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.itExportLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.itiLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">Vocational ITI Pool: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.itiLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.sfurtiLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">MSME SFURTI Clusters: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.sfurtiLabel}
                          </span>
                        </div>
                      )}
                      {stateInsights.profile.tourismLabel && (
                        <div>
                          <span className="text-[var(--text-muted)]">Tourism Scale: </span>
                          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                            {stateInsights.profile.tourismLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {stateInsights.macroProfile && (
                    <div className="rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-2.5">
                      <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        <span>36-State Macro Snapshot</span>
                        <span className="font-mono-tabular">
                          {stateInsights.macroProfile.region}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">GSDP (FY24)</div>
                          <div className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                            Rs {stateInsights.macroProfile.gsdp_lakh_cr.toFixed(2)}L Cr
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">Per Capita NSDP</div>
                          <div className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                            Rs{" "}
                            {stateInsights.macroProfile.per_capita_income_inr.toLocaleString(
                              "en-IN",
                            )}
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">Merch Exports</div>
                          <div className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                            ${stateInsights.macroProfile.exports_usd_bn.toFixed(1)}B
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">RE + Hydro Cap</div>
                          <div className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                            {stateInsights.macroProfile.re_capacity_gw.toFixed(1)} GW
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">MSMEs (Udyam)</div>
                          <div className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                            {stateInsights.macroProfile.msme_udyam_lakh.toFixed(1)} Lakh
                          </div>
                        </div>
                        <div className="rounded bg-[var(--bg-panel-solid)] px-2 py-1">
                          <div className="text-[9px] text-[var(--text-muted)]">
                            2030 Connectivity
                          </div>
                          <div className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                            {stateInsights.macroProfile.connectivity_2024} →{" "}
                            {stateInsights.macroProfile.connectivity_2030}
                          </div>
                        </div>
                      </div>
                      <div className="mt-1.5 text-[10px] text-[var(--text-secondary)]">
                        <span className="font-semibold text-[var(--text-primary)]">
                          Sectoral GVA:{" "}
                        </span>
                        Agri {stateInsights.macroProfile.agri_gva_pct}% · Industry{" "}
                        {stateInsights.macroProfile.industry_gva_pct}% · Services{" "}
                        {stateInsights.macroProfile.services_gva_pct}%
                      </div>
                    </div>
                  )}

                  {(() => {
                    const series = getMetricSeries(
                      "state",
                      stateInsights.profile.code,
                      "Per Capita NSDP (current prices)",
                    );
                    if (series.length < 2) return null;
                    const cagr = getSeriesCagr(series);
                    const values = series.map((o) => o.value);
                    const min = Math.min(...values);
                    const max = Math.max(...values);
                    const width = 300;
                    const height = 56;
                    const pad = 5;
                    const points = series
                      .map((o, i) => {
                        const x = pad + (i / Math.max(1, series.length - 1)) * (width - pad * 2);
                        const y =
                          height -
                          pad -
                          ((o.value - min) / Math.max(1, max - min)) * (height - pad * 2);
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(" ");
                    return (
                      <div>
                        <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                          Per-Capita NSDP Trend (Economic Survey)
                        </h3>
                        <div className="rounded-md border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3">
                          <svg
                            viewBox={`0 0 ${width} ${height}`}
                            className="w-full"
                            role="img"
                            aria-label={`Per capita NSDP trend for ${stateInsights.profile.name}, ${series[0].period} to ${series[series.length - 1].period}`}
                          >
                            <polyline
                              points={points}
                              fill="none"
                              stroke="var(--pillar-city)"
                              strokeWidth="1.8"
                            />
                            {series.map((o, i) => {
                              const x =
                                pad + (i / Math.max(1, series.length - 1)) * (width - pad * 2);
                              const y =
                                height -
                                pad -
                                ((o.value - min) / Math.max(1, max - min)) * (height - pad * 2);
                              return (
                                <circle key={o.id} cx={x} cy={y} r="2.4" fill="var(--pillar-city)">
                                  <title>{`${o.period}: ₹${o.value.toLocaleString("en-IN")}`}</title>
                                </circle>
                              );
                            })}
                          </svg>
                          <div className="font-mono-tabular mt-1 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                            <span>
                              {series[0].period} ₹{series[0].value.toLocaleString("en-IN")}
                            </span>
                            <span>
                              {series[series.length - 1].period} ₹
                              {series[series.length - 1].value.toLocaleString("en-IN")}
                              {cagr ? ` · CAGR ${cagr.cagrPct.toFixed(1)}% (derived)` : ""}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <div>
                    <h3 className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      <Building2 className="h-3 w-3" />
                      <span>Anchor Companies &amp; Industrial Parks</span>
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {stateInsights.profile.anchorCompanies.map((comp) => (
                        <span
                          key={comp}
                          className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      <GraduationCap className="h-3 w-3" />
                      <span>Top Universities &amp; Institutions</span>
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {stateInsights.profile.topInstitutions.map((inst) => (
                        <span
                          key={inst}
                          className="rounded border border-[var(--pillar-education)]/30 bg-[var(--pillar-education)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {inst}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Key Sectors &amp; Primary Resources
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {[
                        ...stateInsights.profile.topSectors,
                        ...stateInsights.profile.keyResources,
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[var(--border-panel)] bg-[var(--bg-panel-solid)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {stateInsights.nodes.length > 0 && (
                    <div>
                      <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        Mapped Clusters &amp; Institutions in {stateInsights.profile.name}
                      </h3>
                      <div className="space-y-1">
                        {stateInsights.nodes.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => jumpToNode(n)}
                            className="flex w-full items-center justify-between rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-left text-[11px] hover:bg-[var(--bg-hover)]"
                          >
                            <span className="truncate font-medium text-[var(--text-primary)]">
                              {n.name}
                            </span>
                            <ArrowRight className="h-3 w-3 shrink-0 text-[var(--text-muted)]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <SourcesFooter provenance={stateInsights.profile.provenance} />
                </div>
              )}

              {corridor && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <ConfidenceBadge confidence={corridor.provenance.confidence} />
                    <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                      {corridor.status.replace(/_/g, " ")}
                      {corridor.commissionedYear ? ` · ${corridor.commissionedYear}` : ""}
                    </span>
                    {corridor.lengthKm && (
                      <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                        {corridor.lengthKm.toLocaleString()} km
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="mb-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Strategic Role
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {corridor.summary}
                    </p>
                    <p className="mt-2 rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                      {corridor.unlocksNote}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Connected Cities, Clusters &amp; Gateways
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {corridor.linkedNodeIds.map((nid) => {
                        const target = nodeById.get(nid);
                        if (!target) return null;
                        return (
                          <button
                            key={nid}
                            type="button"
                            onClick={() => jumpToNode(target)}
                            className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                          >
                            <MapPin className="h-3 w-3 text-[var(--text-muted)]" />
                            <span>{target.name.split("(")[0]?.trim()}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <SourcesFooter provenance={corridor.provenance} />
                </div>
              )}

              {belt && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <ConfidenceBadge confidence={belt.provenance.confidence} />
                    <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                      {belt.keyOutputLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="mb-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Economic Role
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {belt.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      {belt.beltType === "tourism_circuit"
                        ? "Circuit Themes & Attractions"
                        : "Key Commodities"}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {belt.commodities.map((c) => (
                        <span
                          key={c}
                          className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-primary)]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Linked Hubs &amp; Export Gateways
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {belt.linkedNodeIds.map((nid) => {
                        const target = nodeById.get(nid);
                        if (!target) return null;
                        return (
                          <button
                            key={nid}
                            type="button"
                            onClick={() => jumpToNode(target)}
                            className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                          >
                            <span>{target.name.split("(")[0]?.trim()}</span>
                            <ArrowRight className="h-3 w-3 text-[var(--text-muted)]" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <SourcesFooter provenance={belt.provenance} />
                </div>
              )}

              {tourism && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-primary)] uppercase">
                      {tourism.category.replace(/_/g, " ")}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                      {tourism.districtOrRegion}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-2.5 text-[11px]">
                    <div>
                      <div className="text-[9px] text-[var(--text-muted)]">Best Season</div>
                      <div className="font-medium text-[var(--text-primary)]">
                        {tourism.bestSeason}
                      </div>
                    </div>
                    {tourism.annualFootfall && (
                      <div>
                        <div className="text-[9px] text-[var(--text-muted)]">Annual Footfall</div>
                        <div className="font-mono-tabular font-medium text-[var(--text-primary)]">
                          {tourism.annualFootfall}
                        </div>
                      </div>
                    )}
                    {tourism.deityForms && (
                      <div className="col-span-2">
                        <div className="text-[9px] text-[var(--text-muted)]">Sacred Tradition</div>
                        <div className="font-medium text-[var(--text-primary)]">
                          {tourism.deityForms}
                          {tourism.sacredPart ? ` · ${tourism.sacredPart}` : ""}
                        </div>
                      </div>
                    )}
                  </div>

                  {tourism.stotramVerse && (
                    <div className="rounded-lg border border-amber-500/25 bg-amber-500/5 p-2.5 text-[11px] italic text-[var(--text-secondary)]">
                      {tourism.stotramVerse}
                    </div>
                  )}

                  <div>
                    <h3 className="mb-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Summary
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {tourism.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Cultural &amp; Spatial Context
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {tourism.story}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-2.5 text-[11px] space-y-1">
                    <div className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      How to Reach
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)]">Airport: </span>
                      <span className="text-[var(--text-primary)]">
                        {tourism.howToReach.nearestAirport}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)]">Rail: </span>
                      <span className="text-[var(--text-primary)]">
                        {tourism.howToReach.nearestRail}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)]">Last Mile: </span>
                      <span className="text-[var(--text-primary)]">
                        {tourism.howToReach.roadLastMile}
                      </span>
                    </div>
                  </div>

                  {tourism.officialLinks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {tourism.officialLinks
                        .flatMap((lnk) => {
                          const href = safeExternalUrl(lnk.url);
                          return href ? [{ ...lnk, href }] : [];
                        })
                        .map((lnk) => (
                          <a
                            key={lnk.url}
                            href={lnk.href}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--pillar-city)] hover:bg-[var(--bg-hover)]"
                          >
                            {lnk.label} ↗
                          </a>
                        ))}
                    </div>
                  )}

                  {(() => {
                    const nearby = getNearbyHubs(tourism.lat, tourism.lng, undefined, 280);
                    if (nearby.length === 0) return null;
                    return (
                      <div>
                        <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                          Nearby Gateways &amp; Economic Hubs
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {nearby.map(({ node: near, km }) => (
                            <button
                              key={near.id}
                              type="button"
                              onClick={() => jumpToNode(near)}
                              className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 text-[11px] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                            >
                              <span>{near.name.split("(")[0]?.trim()}</span>
                              <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                                {km} km
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </>
          )}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}

function NodeDossierBody({
  node,
  timelineEnabled,
  timelineYear,
  isPinned,
  onToggleCompare,
  onJumpNode,
  onSelectCorridor,
}: {
  node: EconomicNode;
  timelineEnabled: boolean;
  timelineYear: number;
  isPinned: boolean;
  onToggleCompare: () => void;
  onJumpNode: (target: EconomicNode) => void;
  onSelectCorridor: (corridorId: string) => void;
}) {
  const incoming = incomingFlowsByNode.get(node.id) ?? [];
  const outgoing = outgoingFlowsByNode.get(node.id) ?? [];
  const graphProfile = GRAPH_ANALYTICS.get(node.id);
  const corridors = corridorsByNode.get(node.id) ?? [];
  const belts = beltsByNode.get(node.id) ?? [];

  const activeCorridors = timelineEnabled
    ? corridors.filter((c) => c.commissionedYear === null || c.commissionedYear <= timelineYear)
    : corridors;

  const upcomingCorridors = corridors.filter(
    (c) => c.status !== "operational" || (c.commissionedYear !== null && c.commissionedYear > 2025),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <ConfidenceBadge confidence={node.provenance.confidence} />
          <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
            {node.status.replace(/_/g, " ")}
            {node.commissionedYear ? ` · ${node.commissionedYear}` : ""}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleCompare}
          className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
            isPinned
              ? "border-[var(--pillar-city)] bg-[var(--pillar-city)]/12 text-[var(--pillar-city)]"
              : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
          }`}
        >
          <GitCompare className="h-3 w-3" />
          <span>{isPinned ? "Pinned" : "Compare"}</span>
        </button>
      </div>

      <div>
        <h3 className="mb-1 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          Why It Matters
        </h3>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{node.summary}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
          {node.whyItMatters}
        </p>
      </div>

      {node.anchorOrganizations && node.anchorOrganizations.length > 0 && (
        <div>
          <h3 className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            <Building2 className="h-3 w-3" />
            <span>Named Anchors, Companies &amp; Institutes</span>
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {node.anchorOrganizations.map((org) => (
              <span
                key={org}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
              >
                {org}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2 rounded-md border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3">
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase">Region</div>
            <div className="font-medium text-[var(--text-primary)]">{node.regionLabel}</div>
          </div>
          <div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase">District (NWIC)</div>
            <div className="font-medium text-[var(--text-primary)]">
              {NODE_DISTRICTS[node.id]?.district ?? "—"}
              {NODE_DISTRICTS[node.id]?.approximate ? " (nearest)" : ""}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase">Coordinates</div>
            <div className="font-mono-tabular text-[var(--text-primary)]">
              {node.lat.toFixed(2)}N, {node.lng.toFixed(2)}E
            </div>
          </div>
          {node.metrics.capacityLabel && (
            <div className="col-span-2">
              <div className="text-[10px] text-[var(--text-muted)] uppercase">Scale / Capacity</div>
              <div className="font-mono-tabular font-medium text-[var(--text-primary)]">
                {node.metrics.capacityLabel}
              </div>
            </div>
          )}
          {node.metrics.outputShareLabel && (
            <div className="col-span-2">
              <div className="text-[10px] text-[var(--text-muted)] uppercase">
                National Footprint
              </div>
              <div className="font-medium text-[var(--text-primary)]">
                {node.metrics.outputShareLabel}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1 border-t border-[var(--border-panel)] pt-2">
          {node.specializations.map((sp) => (
            <span
              key={sp}
              className="rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)]"
            >
              {sp}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          Connected Economic Flows
        </h3>
        <ValueFlowSchematic centerNode={node} incoming={incoming} outgoing={outgoing} />
      </div>

      {graphProfile && (
        <div>
          <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Network Position (derived)
          </h3>
          <div className="space-y-1.5 rounded-md border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--text-muted)]">Connectivity in pillar</span>
              <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                {graphProfile.weightedDegreePercentileInPillar}th percentile ·{" "}
                {graphProfile.inDegree} in / {graphProfile.outDegree} out mapped
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--text-muted)]">Bridging role</span>
              <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                {graphProfile.betweennessPercentile}th percentile nationally
              </span>
            </div>
            {graphProfile.gatewayOutShare > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">Gateway-typed outflow</span>
                <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                  {Math.round(graphProfile.gatewayOutShare * 100)}% of mapped outgoing weight
                </span>
              </div>
            )}
            {graphProfile.concentration && (
              <p className="rounded border border-amber-500/25 bg-amber-500/5 p-2 text-[10px] leading-relaxed text-[var(--text-secondary)]">
                Concentration in the editorial graph:{" "}
                {Math.round(
                  ((graphProfile.concentration === "downstream"
                    ? graphProfile.topDownstream[0]?.share
                    : graphProfile.topUpstream[0]?.share) ?? 0) * 100,
                )}
                % of {graphProfile.concentration === "downstream" ? "outgoing" : "incoming"} weight
                runs through{" "}
                {nodeById
                  .get(
                    graphProfile.concentration === "downstream"
                      ? (graphProfile.topDownstream[0]?.nodeId ?? "")
                      : (graphProfile.topUpstream[0]?.nodeId ?? ""),
                  )
                  ?.name.split("(")[0]
                  ?.trim() ?? "one neighbor"}
                . Treat as a research prompt about single-link dependence, not a measured
                bottleneck.
              </p>
            )}
            <p className="text-[10px] text-[var(--text-muted)]">
              Computed from the mapped editorial flow graph; weights are display ranks, not measured
              shipment volumes.
            </p>
          </div>
        </div>
      )}

      {(() => {
        const nearby = getNearbyHubs(node.lat, node.lng, node.id, 180);
        if (nearby.length === 0) return null;
        return (
          <div>
            <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Nearby Ecosystem (≤ 180 km)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {nearby.map(({ node: near, km }) => (
                <button
                  key={near.id}
                  type="button"
                  onClick={() => onJumpNode(near)}
                  className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 text-[11px] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                >
                  <span>{near.name.split("(")[0]?.trim()}</span>
                  <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                    {km} km
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      })()}

      {(incoming.length > 0 || outgoing.length > 0) && (
        <div className="space-y-2">
          {incoming.slice(0, 4).map((f) => {
            const src = nodeById.get(f.sourceId);
            return (
              <div
                key={f.id}
                className="rounded border border-[var(--border-panel)] px-2.5 py-2 text-[11px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => src && onJumpNode(src)}
                    className="font-medium text-[var(--text-primary)] hover:underline"
                  >
                    From {src?.name.split("(")[0]?.trim() ?? f.sourceId}
                  </button>
                  <ConfidenceBadge confidence={f.provenance.confidence} />
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{f.volumeLabel}</div>
              </div>
            );
          })}
          {outgoing.slice(0, 4).map((f) => {
            const tgt = nodeById.get(f.targetId);
            return (
              <div
                key={f.id}
                className="rounded border border-[var(--border-panel)] px-2.5 py-2 text-[11px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => tgt && onJumpNode(tgt)}
                    className="font-medium text-[var(--text-primary)] hover:underline"
                  >
                    To {tgt?.name.split("(")[0]?.trim() ?? f.targetId}
                  </button>
                  <ConfidenceBadge confidence={f.provenance.confidence} />
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{f.volumeLabel}</div>
              </div>
            );
          })}
        </div>
      )}

      {belts.length > 0 && (
        <div>
          <h3 className="mb-1.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Primary Resource Linkages
          </h3>
          <div className="space-y-1">
            {belts.map((b) => (
              <div
                key={b.id}
                className="rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[11px]"
              >
                <div className="font-medium text-[var(--text-primary)]">{b.name}</div>
                <div className="text-[10px] text-[var(--text-muted)]">
                  {b.commodities.join(" · ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {corridors.length > 0 && (
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <h3 className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Infrastructure Corridors ({activeCorridors.length}/{corridors.length})
            </h3>
            {upcomingCorridors.length > 0 && (
              <span className="font-mono-tabular text-[10px] text-[var(--pillar-pipeline)]">
                {upcomingCorridors.length} pipeline catalyst
              </span>
            )}
          </div>
          <div className="space-y-1.5">
            {corridors.map((c) => {
              const active =
                !timelineEnabled ||
                c.commissionedYear === null ||
                c.commissionedYear <= timelineYear;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCorridor(c.id)}
                  className={`flex w-full items-center justify-between rounded border px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                    active
                      ? "border-[var(--border-panel)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]"
                      : "border-dashed border-[var(--border-hairline)] opacity-55 hover:opacity-90"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2 pr-2">
                    <Route className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                    <span className="truncate font-medium text-[var(--text-primary)]">
                      {c.name}
                    </span>
                  </div>
                  <span className="font-mono-tabular shrink-0 text-[10px] text-[var(--text-muted)]">
                    {c.commissionedYear ?? c.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <SourcesFooter provenance={node.provenance} />
    </div>
  );
}

export default DossierDrawer;
