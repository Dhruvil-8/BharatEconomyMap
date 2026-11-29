import { create } from "zustand";
import type { SelectedEntity } from "@/lib/graphIndex";
import type {
  BasemapMode,
  EduSubFilter,
  FlowDisplayMode,
  LayerState,
  LensPreset,
  Perspective,
  SectorGroup,
  StateShadingMode,
  TourismSubFilter,
} from "@/lib/schemas";

export type ThemeMode = "light" | "dark";

export interface CameraTarget {
  lng: number;
  lat: number;
  zoom: number;
  pitch?: number;
  bearing?: number;
  nonce: number;
}

const TOURISM_SUB_ALL = {
  tourismCulturalRoyal: true,
  tourismAyurvedaWellness: true,
  tourismUnesco: true,
  tourismTreksNature: true,
  tourismJyotirlingas: true,
  tourismCharDham: true,
  tourismScriptural: true,
  tourismShaktiPeethas: true,
} as const;

export const ALL_LAYERS_ON: LayerState = {
  resourceBelts: true,
  tourismCircuits: true,
  ...TOURISM_SUB_ALL,
  resourceHubs: true,
  industryClusters: true,
  itGccHubs: true,
  educationInstitutes: true,
  cityGateways: true,
  flowResourceToIndustry: true,
  flowGoodsToGateway: true,
  flowTalentToCluster: true,
  flowCapitalHq: true,
  corridorsRailFoundation: true,
  corridorsExpresswaysDfc: true,
  corridorsPipeline2030: true,
  rivers: true,
};

export function layersForLens(lens: LensPreset): LayerState {
  switch (lens) {
    case "resources":
      return {
        resourceBelts: true,
        tourismCircuits: false,
        ...TOURISM_SUB_ALL,
        resourceHubs: true,
        industryClusters: true,
        itGccHubs: false,
        educationInstitutes: false,
        cityGateways: true,
        flowResourceToIndustry: true,
        flowGoodsToGateway: true,
        flowTalentToCluster: false,
        flowCapitalHq: false,
        corridorsRailFoundation: true,
        corridorsExpresswaysDfc: false,
        corridorsPipeline2030: false,
        rivers: true,
      };
    case "industry_freight":
      return {
        resourceBelts: false,
        tourismCircuits: false,
        ...TOURISM_SUB_ALL,
        resourceHubs: true,
        industryClusters: true,
        itGccHubs: true,
        educationInstitutes: false,
        cityGateways: true,
        flowResourceToIndustry: true,
        flowGoodsToGateway: true,
        flowTalentToCluster: false,
        flowCapitalHq: true,
        corridorsRailFoundation: false,
        corridorsExpresswaysDfc: true,
        corridorsPipeline2030: true,
        rivers: false,
      };
    case "education_talent":
      return {
        resourceBelts: false,
        tourismCircuits: false,
        ...TOURISM_SUB_ALL,
        resourceHubs: false,
        industryClusters: true,
        itGccHubs: true,
        educationInstitutes: true,
        cityGateways: true,
        flowResourceToIndustry: false,
        flowGoodsToGateway: false,
        flowTalentToCluster: true,
        flowCapitalHq: true,
        corridorsRailFoundation: false,
        corridorsExpresswaysDfc: false,
        corridorsPipeline2030: false,
        rivers: false,
      };
    case "skills":
      return {
        resourceBelts: false,
        tourismCircuits: false,
        ...TOURISM_SUB_ALL,
        resourceHubs: false,
        industryClusters: true,
        itGccHubs: false,
        educationInstitutes: true,
        cityGateways: true,
        flowResourceToIndustry: false,
        flowGoodsToGateway: false,
        flowTalentToCluster: true,
        flowCapitalHq: false,
        corridorsRailFoundation: false,
        corridorsExpresswaysDfc: false,
        corridorsPipeline2030: false,
        rivers: false,
      };
    case "tourism":
      return {
        resourceBelts: false,
        tourismCircuits: true,
        ...TOURISM_SUB_ALL,
        resourceHubs: false,
        industryClusters: false,
        itGccHubs: false,
        educationInstitutes: false,
        cityGateways: true,
        flowResourceToIndustry: false,
        flowGoodsToGateway: false,
        flowTalentToCluster: false,
        flowCapitalHq: false,
        corridorsRailFoundation: false,
        corridorsExpresswaysDfc: false,
        corridorsPipeline2030: false,
        rivers: true,
      };
    case "tourism_skills":
      return {
        resourceBelts: false,
        tourismCircuits: true,
        ...TOURISM_SUB_ALL,
        resourceHubs: false,
        industryClusters: true,
        itGccHubs: false,
        educationInstitutes: true,
        cityGateways: true,
        flowResourceToIndustry: false,
        flowGoodsToGateway: false,
        flowTalentToCluster: true,
        flowCapitalHq: false,
        corridorsRailFoundation: false,
        corridorsExpresswaysDfc: false,
        corridorsPipeline2030: false,
        rivers: true,
      };
    case "infra_evolution":
      return {
        resourceBelts: false,
        tourismCircuits: false,
        ...TOURISM_SUB_ALL,
        resourceHubs: false,
        industryClusters: true,
        itGccHubs: false,
        educationInstitutes: false,
        cityGateways: true,
        flowResourceToIndustry: false,
        flowGoodsToGateway: true,
        flowTalentToCluster: false,
        flowCapitalHq: false,
        corridorsRailFoundation: true,
        corridorsExpresswaysDfc: true,
        corridorsPipeline2030: true,
        rivers: true,
      };
    default:
      return { ...ALL_LAYERS_ON };
  }
}

interface AtlasStore {
  theme: ThemeMode;
  basemapMode: BasemapMode;
  perspective: Perspective;
  lens: LensPreset;
  sectorFilter: SectorGroup;
  eduSubFilter: EduSubFilter;
  tourismSubFilter: TourismSubFilter;
  stateShading: StateShadingMode;
  layers: LayerState;
  timelineEnabled: boolean;
  timelineYear: number;
  showCatalystHalos: boolean;
  showModeledFlows: boolean;
  showAllTiers: boolean;
  flowMode: FlowDisplayMode;
  selected: SelectedEntity | null;
  hovered: SelectedEntity | null;
  schematicHoveredNodeId: string | null;
  compareNodeIds: string[];
  compareMatrixOpen: boolean;
  activeBriefId: string;
  activeStoryId: string;
  activeChapterIndex: number;
  showLanding: boolean;
  showMethodology: boolean;
  analyticsOpen: boolean;
  spatial3DOpen: boolean;
  searchOpen: boolean;
  viewportZoom: number;
  cameraTarget: CameraTarget | null;

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setBasemapMode: (mode: BasemapMode) => void;
  setPerspective: (perspective: Perspective) => void;
  openBrief: (briefId: string) => void;
  setLens: (lens: LensPreset) => void;
  setSectorFilter: (sector: SectorGroup) => void;
  setEduSubFilter: (filter: EduSubFilter) => void;
  setTourismSubFilter: (filter: TourismSubFilter) => void;
  setStateShading: (mode: StateShadingMode) => void;
  toggleLayer: (key: keyof LayerState) => void;
  setTimelineEnabled: (enabled: boolean) => void;
  setTimelineYear: (year: number) => void;
  setShowCatalystHalos: (show: boolean) => void;
  setShowModeledFlows: (show: boolean) => void;
  setShowAllTiers: (show: boolean) => void;
  setFlowMode: (mode: FlowDisplayMode) => void;
  setLayers: (layers: Partial<LayerState>) => void;
  resetLayersAndFilters: () => void;
  setSelected: (selected: SelectedEntity | null) => void;
  setHovered: (hovered: SelectedEntity | null) => void;
  setSchematicHoveredNodeId: (id: string | null) => void;
  toggleCompareNode: (nodeId: string) => void;
  setCompareNodes: (nodeIds: string[]) => void;
  setCompareMatrixOpen: (open: boolean) => void;
  clearCompare: () => void;
  setStoryChapter: (storyId: string, chapterIndex: number) => void;
  dismissLanding: () => void;
  beginStoriesFromLanding: () => void;
  setShowMethodology: (show: boolean) => void;
  setAnalyticsOpen: (open: boolean) => void;
  setSpatial3DOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setViewportZoom: (zoom: number) => void;
  flyTo: (target: Omit<CameraTarget, "nonce">) => void;
  resetView: () => void;
  resetToDefault: () => void;
}

export const INDIA_DEFAULT_CAMERA = {
  lng: 79.4,
  lat: 21.8,
  zoom: 4.25,
  pitch: 18,
  bearing: 0,
};

export const useAtlasStore = create<AtlasStore>((set) => ({
  theme: "light",
  basemapMode: "editorial",
  perspective: "atlas",
  lens: "all",
  sectorFilter: "all",
  eduSubFilter: "all",
  tourismSubFilter: "all",
  stateShading: "standard",
  layers: { ...ALL_LAYERS_ON },
  timelineEnabled: false,
  timelineYear: 2025,
  showCatalystHalos: true,
  showModeledFlows: true,
  showAllTiers: false,
  flowMode: "static",
  selected: null,
  hovered: null,
  schematicHoveredNodeId: null,
  compareNodeIds: [],
  compareMatrixOpen: false,
  activeBriefId: "brief_chennai_hosur_corridor",
  activeStoryId: "story_resource_to_port",
  activeChapterIndex: 0,
  showLanding: true,
  showMethodology: false,
  analyticsOpen: false,
  spatial3DOpen: false,
  searchOpen: false,
  viewportZoom: INDIA_DEFAULT_CAMERA.zoom,
  cameraTarget: null,

  setTheme: (theme) => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
    set({ theme });
  },

  toggleTheme: () =>
    set((s) => {
      const next: ThemeMode = s.theme === "light" ? "dark" : "light";
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", next);
      }
      return { theme: next };
    }),

  setBasemapMode: (basemapMode) => set({ basemapMode }),

  setPerspective: (perspective) =>
    set((s) => ({
      perspective,
      showLanding: false,
      selected: perspective === "atlas" ? s.selected : null,
    })),

  openBrief: (briefId) =>
    set({
      perspective: "briefs",
      activeBriefId: briefId,
      showLanding: false,
      selected: null,
      compareMatrixOpen: false,
    }),

  setLens: (lens) =>
    set((s) => ({
      lens,
      layers: layersForLens(lens),
      eduSubFilter:
        lens === "skills" ? "iti_nsti" : lens === "education_talent" ? s.eduSubFilter : "all",
      tourismSubFilter: lens === "tourism" ? s.tourismSubFilter : "all",
      timelineEnabled: lens === "infra_evolution" ? true : s.timelineEnabled,
    })),

  setSectorFilter: (sectorFilter) => set({ sectorFilter }),
  setEduSubFilter: (eduSubFilter) =>
    set((s) => ({
      eduSubFilter,
      layers: eduSubFilter !== "all" ? { ...s.layers, educationInstitutes: true } : s.layers,
    })),
  setTourismSubFilter: (tourismSubFilter) =>
    set((s) => ({
      tourismSubFilter,
      layers: tourismSubFilter !== "all" ? { ...s.layers, tourismCircuits: true } : s.layers,
    })),
  setStateShading: (stateShading) => set({ stateShading }),

  toggleLayer: (key) =>
    set((s) => ({
      layers: { ...s.layers, [key]: !s.layers[key] },
    })),

  setTimelineEnabled: (timelineEnabled) =>
    set((s) => ({
      timelineEnabled,
      layers: timelineEnabled
        ? {
            ...s.layers,
            corridorsRailFoundation: true,
            corridorsExpresswaysDfc: true,
            corridorsPipeline2030: true,
          }
        : s.layers,
    })),

  setTimelineYear: (timelineYear) => set({ timelineYear }),
  setShowCatalystHalos: (showCatalystHalos) => set({ showCatalystHalos }),
  setShowModeledFlows: (showModeledFlows) => set({ showModeledFlows }),
  setShowAllTiers: (showAllTiers) => set({ showAllTiers }),
  setFlowMode: (flowMode) => set({ flowMode }),
  setLayers: (partial) =>
    set((s) => ({
      layers: { ...s.layers, ...partial },
    })),
  resetLayersAndFilters: () =>
    set({
      lens: "all",
      sectorFilter: "all",
      eduSubFilter: "all",
      tourismSubFilter: "all",
      stateShading: "standard",
      basemapMode: "editorial",
      showAllTiers: false,
      layers: { ...ALL_LAYERS_ON },
    }),

  setSelected: (selected) => set({ selected, showLanding: false }),
  setHovered: (hovered) => set({ hovered }),
  setSchematicHoveredNodeId: (schematicHoveredNodeId) => set({ schematicHoveredNodeId }),

  toggleCompareNode: (nodeId) =>
    set((s) => {
      const exists = s.compareNodeIds.includes(nodeId);
      if (exists) {
        return { compareNodeIds: s.compareNodeIds.filter((id) => id !== nodeId) };
      }
      if (s.compareNodeIds.length >= 3) {
        return { compareNodeIds: [...s.compareNodeIds.slice(1), nodeId] };
      }
      return { compareNodeIds: [...s.compareNodeIds, nodeId] };
    }),

  clearCompare: () => set({ compareNodeIds: [], compareMatrixOpen: false }),
  setCompareNodes: (compareNodeIds) => set({ compareNodeIds: compareNodeIds.slice(0, 3) }),
  setCompareMatrixOpen: (compareMatrixOpen) => set({ compareMatrixOpen }),

  setStoryChapter: (activeStoryId, activeChapterIndex) =>
    set({ activeStoryId, activeChapterIndex, showLanding: false }),

  dismissLanding: () => set({ showLanding: false }),

  beginStoriesFromLanding: () =>
    set({
      showLanding: false,
      perspective: "stories",
      activeStoryId: "story_resource_to_port",
      activeChapterIndex: 0,
      selected: null,
    }),

  setShowMethodology: (showMethodology) => set({ showMethodology }),
  setAnalyticsOpen: (analyticsOpen) => set({ analyticsOpen }),
  setSpatial3DOpen: (spatial3DOpen) => set({ spatial3DOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setViewportZoom: (viewportZoom) => set({ viewportZoom }),

  flyTo: (target) =>
    set({
      cameraTarget: { ...target, nonce: Date.now() + Math.random() },
    }),

  resetView: () =>
    set({
      selected: null,
      sectorFilter: "all",
      cameraTarget: { ...INDIA_DEFAULT_CAMERA, nonce: Date.now() + Math.random() },
    }),

  resetToDefault: () => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", "light");
    }
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    set({
      theme: "light",
      basemapMode: "editorial",
      perspective: "atlas",
      lens: "all",
      sectorFilter: "all",
      eduSubFilter: "all",
      tourismSubFilter: "all",
      stateShading: "standard",
      layers: { ...ALL_LAYERS_ON },
      timelineEnabled: false,
      timelineYear: 2025,
      showCatalystHalos: true,
      showModeledFlows: true,
      showAllTiers: false,
      flowMode: "static",
      selected: null,
      hovered: null,
      schematicHoveredNodeId: null,
      compareNodeIds: [],
      compareMatrixOpen: false,
      activeBriefId: "brief_chennai_hosur_corridor",
      activeStoryId: "story_resource_to_port",
      activeChapterIndex: 0,
      showLanding: true,
      showMethodology: false,
      analyticsOpen: false,
      spatial3DOpen: false,
      searchOpen: false,
      viewportZoom: INDIA_DEFAULT_CAMERA.zoom,
      cameraTarget: { ...INDIA_DEFAULT_CAMERA, nonce: Date.now() + Math.random() },
    });
  },
}));
