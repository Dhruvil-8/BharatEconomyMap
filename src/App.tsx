import { lazy, Suspense, useEffect } from "react";
import CompareMatrixModal from "@/components/compare/CompareMatrixModal";
import { BottomDockCapsule } from "@/components/hud/BottomDockCapsule";
import { CompareTray } from "@/components/hud/CompareTray";
import { TopCommandPill } from "@/components/hud/TopCommandPill";
import { AtlasCanvas } from "@/components/map/AtlasCanvas";
import { MapErrorBoundary } from "@/components/map/MapErrorBoundary";
import { useAtlasStore } from "@/lib/store";
import { hydrateStateFromUrl, syncUrlFromState } from "@/lib/urlState";

const DossierDrawer = lazy(() => import("@/components/dossier/DossierDrawer"));
const StoryEngine = lazy(() => import("@/components/stories/StoryEngine"));
const MethodologyModal = lazy(() => import("@/components/hud/MethodologyModal"));
const NationalAnalyticsModal = lazy(() => import("@/components/analytics/NationalAnalyticsModal"));
const ResearchModal = lazy(() => import("@/components/analytics/ResearchModal"));

export function App() {
  const perspective = useAtlasStore((s) => s.perspective);
  const lens = useAtlasStore((s) => s.lens);
  const basemapMode = useAtlasStore((s) => s.basemapMode);
  const sectorFilter = useAtlasStore((s) => s.sectorFilter);
  const eduSubFilter = useAtlasStore((s) => s.eduSubFilter);
  const tourismSubFilter = useAtlasStore((s) => s.tourismSubFilter);
  const showAllTiers = useAtlasStore((s) => s.showAllTiers);
  const stateShading = useAtlasStore((s) => s.stateShading);
  const theme = useAtlasStore((s) => s.theme);
  const timelineEnabled = useAtlasStore((s) => s.timelineEnabled);
  const timelineYear = useAtlasStore((s) => s.timelineYear);
  const flowMode = useAtlasStore((s) => s.flowMode);
  const flowScope = useAtlasStore((s) => s.flowScope);
  const flowDomain = useAtlasStore((s) => s.flowDomain);
  const flowTopN = useAtlasStore((s) => s.flowTopN);
  const activeStoryId = useAtlasStore((s) => s.activeStoryId);
  const activeChapterIndex = useAtlasStore((s) => s.activeChapterIndex);
  const selected = useAtlasStore((s) => s.selected);
  const showMethodology = useAtlasStore((s) => s.showMethodology);
  const analyticsOpen = useAtlasStore((s) => s.analyticsOpen);
  const researchOpen = useAtlasStore((s) => s.researchOpen);
  const camera = useAtlasStore((s) => s.camera);
  const compareMatrixOpen = useAtlasStore((s) => s.compareMatrixOpen);

  useEffect(() => {
    hydrateStateFromUrl();
  }, []);

  useEffect(() => {
    syncUrlFromState();
  }, [
    perspective,
    lens,
    basemapMode,
    sectorFilter,
    eduSubFilter,
    tourismSubFilter,
    showAllTiers,
    stateShading,
    theme,
    timelineEnabled,
    timelineYear,
    flowMode,
    flowScope,
    flowDomain,
    flowTopN,
    researchOpen,
    camera,
    activeStoryId,
    activeChapterIndex,
    selected,
  ]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <MapErrorBoundary>
        <AtlasCanvas />
      </MapErrorBoundary>
      <TopCommandPill />
      <BottomDockCapsule />
      <CompareTray />

      <Suspense fallback={null}>
        {selected && perspective === "atlas" && <DossierDrawer />}
        {perspective === "stories" && <StoryEngine />}
        {compareMatrixOpen && <CompareMatrixModal />}
        {analyticsOpen && <NationalAnalyticsModal />}
        {researchOpen && <ResearchModal />}
        {showMethodology && <MethodologyModal />}
      </Suspense>
    </main>
  );
}
