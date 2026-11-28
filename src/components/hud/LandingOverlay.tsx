import {
  ArrowRight,
  Clock,
  Compass,
  FileText,
  GitCompare,
  GraduationCap,
  Layers,
} from "lucide-react";
import { DATASET_RELEASE } from "@/data/sources";
import { computeHeadlineFinding } from "@/lib/graphIndex";
import { useAtlasStore } from "@/lib/store";

export function LandingOverlay() {
  const showLanding = useAtlasStore((s) => s.showLanding);
  const dismissLanding = useAtlasStore((s) => s.dismissLanding);
  const beginStoriesFromLanding = useAtlasStore((s) => s.beginStoriesFromLanding);
  const openBrief = useAtlasStore((s) => s.openBrief);
  const setCompareNodes = useAtlasStore((s) => s.setCompareNodes);
  const setCompareMatrixOpen = useAtlasStore((s) => s.setCompareMatrixOpen);
  const setLens = useAtlasStore((s) => s.setLens);
  const setTimelineEnabled = useAtlasStore((s) => s.setTimelineEnabled);
  const setTimelineYear = useAtlasStore((s) => s.setTimelineYear);

  if (!showLanding) return null;

  const { headline, detail } = computeHeadlineFinding();

  const handleCompareIndustrial = () => {
    setCompareNodes(["ind_chennai_hosur_auto", "ind_pune_chakan_auto", "ind_sanand_auto_semi"]);
    dismissLanding();
    setCompareMatrixOpen(true);
  };

  const handleTalentLens = () => {
    setLens("education_talent");
    dismissLanding();
  };

  const handleInfra2030 = () => {
    setLens("infra_evolution");
    setTimelineEnabled(true);
    setTimelineYear(2030);
    dismissLanding();
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 sm:bottom-9">
      <div className="editorial-panel pointer-events-auto max-w-2xl rounded-xl p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          <span>Bharat Economy Map · Economic &amp; Corridor Intelligence</span>
          <span className="font-mono-tabular rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] font-medium">
            Release {DATASET_RELEASE.version} · Verified {DATASET_RELEASE.lastVerifiedAt}
          </span>
        </div>

        <h1 className="font-serif-editorial text-xl leading-snug font-medium text-[var(--text-primary)] sm:text-2xl">
          {headline}
        </h1>

        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {detail} Start with a specific analytical question or explore the interactive map freely.
        </p>

        {/* Question-Led Starting Questions */}
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCompareIndustrial}
            className="flex items-start justify-between gap-2 rounded-lg border border-[var(--pillar-city)]/40 bg-[var(--pillar-city)]/8 p-3 text-left transition-colors hover:bg-[var(--pillar-city)]/14"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <GitCompare className="h-3.5 w-3.5 text-[var(--pillar-city)]" />
                <span>Compare industrial &amp; export hubs</span>
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                Chennai–Hosur vs Pune–Chakan vs Sanand–Mundra evidence matrix
              </div>
            </div>
            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--pillar-city)]" />
          </button>

          <button
            type="button"
            onClick={beginStoriesFromLanding}
            className="flex items-start justify-between gap-2 rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3 text-left transition-colors hover:bg-[var(--bg-hover)]"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Layers className="h-3.5 w-3.5 text-[var(--pillar-resources)]" />
                <span>Trace a resource-to-export chain</span>
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                Guided walkthroughs from ore, crops &amp; cotton to Indian export ports
              </div>
            </div>
            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
          </button>

          <button
            type="button"
            onClick={handleTalentLens}
            className="flex items-start justify-between gap-2 rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3 text-left transition-colors hover:bg-[var(--bg-hover)]"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--pillar-education)]" />
                <span>Follow talent into technology hubs</span>
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                23 IITs, 21 IIMs &amp; ITI pools feeding Bengaluru, NCR, Mumbai &amp; Pune
              </div>
            </div>
            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
          </button>

          <button
            type="button"
            onClick={handleInfra2030}
            className="flex items-start justify-between gap-2 rounded-lg border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-3 text-left transition-colors hover:bg-[var(--bg-hover)]"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--pillar-pipeline)]" />
                <span>See infrastructure changing through 2030</span>
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                WDFC/EDFC, CBIC, Dholera &amp; Vadhavan Port (planned vs operational)
              </div>
            </div>
            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
          </button>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-panel)] pt-3">
          <button
            type="button"
            onClick={() => openBrief("brief_chennai_hosur_corridor")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--pillar-city)] hover:underline"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Read Corridor Brief: Chennai–Hosur Electronics &amp; Auto</span>
          </button>

          <button
            type="button"
            onClick={dismissLanding}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)]"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Open Free Atlas</span>
          </button>
        </div>
      </div>
    </div>
  );
}
