import { lazy, Suspense, useEffect } from "react";
import { BottomDockCapsule } from "@/components/hud/BottomDockCapsule";
import { CompareTray } from "@/components/hud/CompareTray";
import { LandingOverlay } from "@/components/hud/LandingOverlay";
import { TopCommandPill } from "@/components/hud/TopCommandPill";
import { AtlasCanvas } from "@/components/map/AtlasCanvas";
import { MapErrorBoundary } from "@/components/map/MapErrorBoundary";
import { useAtlasStore } from "@/lib/store";
import { hydrateStateFromUrl, syncUrlFromState } from "@/lib/urlState";

const DossierDrawer = lazy(() => import("@/components/dossier/DossierDrawer"));
const StoryEngine = lazy(() => import("@/components/stories/StoryEngine"));
const CorridorBrief = lazy(() => import("@/components/briefs/CorridorBrief"));
const CompareMatrixModal = lazy(() => import("@/components/briefs/CompareMatrixModal"));
const MethodologyModal = lazy(() => import("@/components/hud/MethodologyModal"));
const NationalAnalyticsModal = lazy(() => import("@/components/analytics/NationalAnalyticsModal"));
const IndiaSpatial3D = lazy(() => import("@/components/spatial3d/IndiaSpatial3D"));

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
  const activeBriefId = useAtlasStore((s) => s.activeBriefId);
  const activeStoryId = useAtlasStore((s) => s.activeStoryId);
  const activeChapterIndex = useAtlasStore((s) => s.activeChapterIndex);
  const selected = useAtlasStore((s) => s.selected);
  const showLanding = useAtlasStore((s) => s.showLanding);
  const showMethodology = useAtlasStore((s) => s.showMethodology);
  const analyticsOpen = useAtlasStore((s) => s.analyticsOpen);
  const spatial3DOpen = useAtlasStore((s) => s.spatial3DOpen);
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
    spatial3DOpen,
    stateShading,
    theme,
    timelineEnabled,
    timelineYear,
    flowMode,
    activeBriefId,
    activeStoryId,
    activeChapterIndex,
    selected,
    showLanding,
  ]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <MapErrorBoundary>
        <AtlasCanvas />
      </MapErrorBoundary>
      <TopCommandPill />
      <BottomDockCapsule />
      <CompareTray />
      <LandingOverlay />

      <Suspense fallback={null}>
        {selected && perspective === "atlas" && <DossierDrawer />}
        {perspective === "briefs" && <CorridorBrief />}
        {perspective === "stories" && <StoryEngine />}
        {compareMatrixOpen && <CompareMatrixModal />}
        {analyticsOpen && <NationalAnalyticsModal />}
        {spatial3DOpen && perspective === "atlas" && <IndiaSpatial3D />}
        {showMethodology && <MethodologyModal />}
      </Suspense>
    </main>
  );
}
export default App;
