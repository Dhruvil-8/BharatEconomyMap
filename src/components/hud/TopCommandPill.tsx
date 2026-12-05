import {
  BookOpen,
  Box,
  Check,
  FileText,
  FlaskConical,
  GitCompare,
  Info,
  Moon,
  RotateCcw,
  Share2,
  Sun,
  Table2,
} from "lucide-react";
import { useState } from "react";
import { CommandSearch } from "@/components/hud/CommandSearch";
import { useAtlasStore } from "@/lib/store";
import { syncUrlFromState } from "@/lib/urlState";

export function TopCommandPill() {
  const perspective = useAtlasStore((s) => s.perspective);
  const theme = useAtlasStore((s) => s.theme);
  const compareNodeIds = useAtlasStore((s) => s.compareNodeIds);
  const spatial3DOpen = useAtlasStore((s) => s.spatial3DOpen);

  const setPerspective = useAtlasStore((s) => s.setPerspective);
  const setCompareMatrixOpen = useAtlasStore((s) => s.setCompareMatrixOpen);
  const toggleTheme = useAtlasStore((s) => s.toggleTheme);
  const setShowMethodology = useAtlasStore((s) => s.setShowMethodology);
  const setAnalyticsOpen = useAtlasStore((s) => s.setAnalyticsOpen);
  const setResearchOpen = useAtlasStore((s) => s.setResearchOpen);
  const setSpatial3DOpen = useAtlasStore((s) => s.setSpatial3DOpen);
  const resetView = useAtlasStore((s) => s.resetView);
  const resetToDefault = useAtlasStore((s) => s.resetToDefault);

  const [copied, setCopied] = useState(false);

  const handleBrandRefresh = () => {
    resetToDefault();
    if (typeof window !== "undefined") {
      window.location.assign(window.location.pathname);
    }
  };

  const handleCopyShare = () => {
    syncUrlFromState();
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-30 flex justify-center px-3 sm:top-4">
      <div className="editorial-panel pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 sm:gap-2 sm:px-3.5">
        <button
          type="button"
          onClick={handleBrandRefresh}
          className="flex items-baseline gap-2 rounded-full px-2 py-0.5 text-left transition-colors hover:bg-[var(--bg-hover)]"
          title="Refresh and reset Bharat Economy Map to default view"
          aria-label="Refresh and reset Bharat Economy Map to default"
        >
          <span className="font-serif-editorial text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
            Bharat Economy Map
          </span>
        </button>

        <span className="hidden h-4 w-px bg-[var(--border-hairline)] sm:inline-block" />

        <CommandSearch />

        <span className="hidden h-4 w-px bg-[var(--border-hairline)] sm:inline-block" />

        <div
          className="flex items-center rounded-full border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-0.5"
          role="tablist"
          aria-label="Map perspective"
        >
          <button
            type="button"
            role="tab"
            aria-selected={perspective === "atlas"}
            onClick={() => setPerspective("atlas")}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              perspective === "atlas"
                ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            Map
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={perspective === "briefs"}
            onClick={() => setPerspective("briefs")}
            className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              perspective === "briefs"
                ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <FileText className="h-3 w-3" />
            <span>Briefs</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={perspective === "stories"}
            onClick={() => setPerspective("stories")}
            className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              perspective === "stories"
                ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <BookOpen className="h-3 w-3" />
            <span>Stories</span>
          </button>
        </div>

        {compareNodeIds.length > 0 && (
          <button
            type="button"
            onClick={() => setCompareMatrixOpen(true)}
            className="font-mono-tabular inline-flex items-center gap-1 rounded-full border border-[var(--pillar-city)]/35 bg-[var(--pillar-city)]/10 px-2 py-0.5 text-[10px] font-medium text-[var(--pillar-city)] hover:bg-[var(--pillar-city)]/20"
            title="Open comparison evidence matrix"
          >
            <GitCompare className="h-3 w-3" />
            {compareNodeIds.length}/3 Matrix
          </button>
        )}

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={resetView}
            className="rounded-full p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Reset camera to full India"
            title="Reset national view"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleCopyShare}
            className="rounded-full p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Copy shareable view URL"
            title="Copy shareable link"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--pillar-resources)]" />
            ) : (
              <Share2 className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setAnalyticsOpen(true)}
            className="rounded-full p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Open national analytics and CSV table"
            title="National Analytics & CSV Table"
          >
            <Table2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setResearchOpen(true)}
            className="rounded-full p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Open analyst workbench for correlations and indices"
            title="Analyst Workbench · Correlations & Indices"
          >
            <FlaskConical className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPerspective("atlas");
              setSpatial3DOpen(!spatial3DOpen);
            }}
            className={`rounded-full p-1.5 transition-colors ${
              spatial3DOpen
                ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                : "text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            }`}
            aria-label="Toggle 3D spatial view"
            title="Toggle 3D Spatial View"
          >
            <Box className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowMethodology(true)}
            className="rounded-full p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label="Open sources and methodology"
            title="Methodology & Sources"
          >
            <Info className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title="Toggle Light / Dark theme"
          >
            {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">{theme === "light" ? "Dark" : "Light"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
