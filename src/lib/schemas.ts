import { z } from "zod";

export const ConfidenceSchema = z.enum(["sourced", "derived", "modeled"]);
export type Confidence = z.infer<typeof ConfidenceSchema>;

export const MeasurementStatusSchema = z.enum(["observed", "estimated", "modeled", "editorial"]);
export type MeasurementStatus = z.infer<typeof MeasurementStatusSchema>;

export const FlowDomainSchema = z.enum([
  "goods",
  "talent",
  "capital",
  "energy",
  "freight",
  "tourism",
]);
export type FlowDomain = z.infer<typeof FlowDomainSchema>;

export const EvidenceRecordSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  claim: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
  methodology: z.string().min(1),
  confidence: ConfidenceSchema,
  status: MeasurementStatusSchema,
  geography: z.string().min(1),
  periodStart: z.string().min(4).optional(),
  periodEnd: z.string().min(4).optional(),
  publishedAt: z.string().min(4).optional(),
  lastVerifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  caveat: z.string().min(1).optional(),
});
export type EvidenceRecord = z.infer<typeof EvidenceRecordSchema>;

export const MetricObservationSchema = z.object({
  id: z.string().min(1),
  subjectType: z.enum(["node", "corridor", "state", "brief"]),
  subjectId: z.string().min(1),
  metric: z.string().min(1),
  comparisonKey: z.string().min(1).optional(),
  value: z.number().finite(),
  unit: z.string().min(1),
  period: z.string().min(1),
  status: MeasurementStatusSchema,
  evidenceId: z.string().min(1),
});
export type MetricObservation = z.infer<typeof MetricObservationSchema>;

export const FlowObservationSchema = z.object({
  id: z.string().min(1),
  economicFlowId: z.string().min(1),
  domain: FlowDomainSchema,
  measure: z.string().min(1),
  value: z.number().finite().optional(),
  unit: z.string().min(1).optional(),
  period: z.string().min(1).optional(),
  status: MeasurementStatusSchema,
  evidenceId: z.string().min(1),
  caveat: z.string().min(1).optional(),
});
export type FlowObservation = z.infer<typeof FlowObservationSchema>;

export const BriefChangeItemSchema = z.object({
  label: z.string().min(1),
  detail: z.string().min(1),
  status: z.enum(["completed", "under_construction", "planned"]),
  period: z.string().min(1),
  evidenceId: z.string().min(1),
});
export type BriefChangeItem = z.infer<typeof BriefChangeItemSchema>;

export const CorridorBriefSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  shortLabel: z.string().min(1),
  subtitle: z.string().min(1),
  sectorLabel: z.string().min(1),
  primaryNodeIds: z.array(z.string().min(1)).min(1),
  corridorIds: z.array(z.string().min(1)),
  gatewayNodeIds: z.array(z.string().min(1)),
  stateCodes: z.array(z.string().min(2).max(4)).min(1),
  camera: z.object({
    lng: z.number(),
    lat: z.number(),
    zoom: z.number(),
    pitch: z.number(),
    bearing: z.number(),
  }),
  takeaway: z.object({
    conclusion: z.string().min(1),
    counterpoint: z.string().min(1),
    confidence: ConfidenceSchema,
    caveat: z.string().min(1),
    evidenceIds: z.array(z.string().min(1)).min(1),
  }),
  whatChanged: z.object({
    since2020: z.array(BriefChangeItemSchema).min(1),
    through2030: z.array(BriefChangeItemSchema).min(1),
  }),
  risksAndUnknowns: z
    .array(
      z.object({
        title: z.string().min(1),
        detail: z.string().min(1),
        kind: z.enum(["constraint", "data_gap", "methodology"]),
      }),
    )
    .min(1),
  dataGaps: z.array(z.string().min(1)).min(1),
  evidenceIds: z.array(z.string().min(1)).min(1),
  lastVerifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
export type CorridorBrief = z.infer<typeof CorridorBriefSchema>;

export const PillarSchema = z.enum(["resources", "industry", "education", "city_gateway"]);
export type Pillar = z.infer<typeof PillarSchema>;

export const SectorGroupSchema = z.enum([
  "all",
  "auto_engineering",
  "semicon_electronics",
  "pharma_biotech",
  "steel_minerals",
  "it_gcc",
  "textiles",
  "agri_plantations",
]);
export type SectorGroup = z.infer<typeof SectorGroupSchema>;

export const NodeCategorySchema = z.enum([
  "crop_hub",
  "plantation_hub",
  "mineral_hub",
  "manufacturing_cluster",
  "it_gcc_hub",
  "agro_processing",
  "logistics_mmlp",
  "premier_institute",
  "university_cluster",
  "skilling_hub",
  "city_cluster",
  "seaport",
  "airport",
]);
export type NodeCategory = z.infer<typeof NodeCategorySchema>;

export const FlowTypeSchema = z.enum([
  "resource_to_industry",
  "goods_to_gateway",
  "talent_to_cluster",
  "capital_hq_link",
]);
export type FlowType = z.infer<typeof FlowTypeSchema>;

export const InfraTypeSchema = z.enum([
  "rail_trunk",
  "golden_quadrilateral",
  "expressway",
  "dedicated_freight_rail",
  "industrial_corridor",
  "waterway",
]);
export type InfraType = z.infer<typeof InfraTypeSchema>;

export const InfraEraSchema = z.enum(["foundation", "expansion", "pipeline_2030"]);
export type InfraEra = z.infer<typeof InfraEraSchema>;

export const StatusSchema = z.enum(["operational", "under_construction", "planned"]);
export type Status = z.infer<typeof StatusSchema>;

export const ProvenanceSchema = z.object({
  confidence: ConfidenceSchema,
  sourceIds: z.array(z.string().min(1)).min(1),
  asOfYear: z.number().int().min(1950).max(2035).optional(),
  methodNote: z.string().min(1).optional(),
});
export type Provenance = z.infer<typeof ProvenanceSchema>;

export const SourceRecordSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.string().url(),
  asOfYear: z.number().int().min(1950).max(2035).optional(),
  notes: z.string().optional(),
});
export type SourceRecord = z.infer<typeof SourceRecordSchema>;

export const EduKindSchema = z.enum(["iit", "iim", "university_nit", "iti_nsti"]);
export type EduKind = z.infer<typeof EduKindSchema>;
export type EduSubFilter = "all" | EduKind;
export type BasemapMode = "editorial" | "terrain" | "satellite";

export const EconomicNodeSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  pillar: PillarSchema,
  category: NodeCategorySchema,
  eduKind: EduKindSchema.optional(),
  sector: z.string().min(1),
  sectorGroup: SectorGroupSchema.optional(),
  stateCode: z.string().min(2).max(4),
  regionLabel: z.string().min(1),
  lat: z.number().min(6).max(38),
  lng: z.number().min(67).max(98),
  status: StatusSchema,
  commissionedYear: z.number().int().min(1800).max(2040).nullable(),
  zoomTier: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  summary: z.string().min(1),
  whyItMatters: z.string().min(1),
  specializations: z.array(z.string().min(1)).min(1),
  anchorOrganizations: z.array(z.string().min(1)).optional(),
  metrics: z.object({
    capacityLabel: z.string().optional(),
    employmentLabel: z.string().optional(),
    outputShareLabel: z.string().optional(),
    catalystRadiusKm: z.number().positive().optional(),
    rankWeight: z.number().min(1).max(100),
  }),
  provenance: ProvenanceSchema,
});
export type EconomicNode = z.infer<typeof EconomicNodeSchema>;

export const EconomicFlowSchema = z.object({
  id: z.string().min(1),
  sourceId: z.string().min(1),
  targetId: z.string().min(1),
  flowType: FlowTypeSchema,
  sector: z.string().min(1),
  weight: z.number().min(1).max(100),
  volumeLabel: z.string().min(1),
  description: z.string().min(1),
  waypoints: z.array(z.tuple([z.number(), z.number()])).optional(),
  viaCorridorId: z.string().optional(),
  evidenceIds: z.array(z.string().min(1)).optional(),
  provenance: ProvenanceSchema,
});
export type EconomicFlow = z.infer<typeof EconomicFlowSchema>;

export const InfraCorridorSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  infraType: InfraTypeSchema,
  era: InfraEraSchema,
  status: StatusSchema,
  commissionedYear: z.number().int().min(1850).max(2040).nullable(),
  lengthKm: z.number().positive().optional(),
  summary: z.string().min(1),
  unlocksNote: z.string().min(1),
  linkedNodeIds: z.array(z.string().min(1)).min(1),
  coordinates: z.array(z.tuple([z.number(), z.number()])).min(2),
  provenance: ProvenanceSchema,
});
export type InfraCorridor = z.infer<typeof InfraCorridorSchema>;

export const ResourceBeltTypeSchema = z.enum([
  "crop_grain",
  "cotton_sugar",
  "plantation_spice",
  "horticulture",
  "mineral_energy",
  "tourism_circuit",
]);
export type ResourceBeltType = z.infer<typeof ResourceBeltTypeSchema>;

export const ResourceBeltSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  beltType: ResourceBeltTypeSchema,
  commodities: z.array(z.string().min(1)).min(1),
  states: z.array(z.string().min(1)).min(1),
  summary: z.string().min(1),
  keyOutputLabel: z.string().min(1),
  linkedNodeIds: z.array(z.string().min(1)).min(1),
  coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))).min(1),
  provenance: ProvenanceSchema,
});
export type ResourceBelt = z.infer<typeof ResourceBeltSchema>;

export const StateProfileSchema = z.object({
  code: z.string().min(2).max(4),
  name: z.string().min(1),
  economicRole: z.string().min(1),
  valueEngine: z.enum([
    "finance_services_industry",
    "manufacturing_exports",
    "tech_rnd_services",
    "agri_emerging_industry",
    "minerals_heavy_industry",
    "plantations_gateways",
    "services_regional",
  ]),
  gdpSharePct: z.number().positive().optional(),
  gsdpLabel: z.string().optional(),
  perCapitaNsdLabel: z.string().optional(),
  creditDepositRatioPct: z.number().positive().optional(),
  creditLabel: z.string().optional(),
  topCropsLabel: z.string().optional(),
  merchExportSharePct: z.number().positive().optional(),
  exportShareLabel: z.string().optional(),
  itExportSharePct: z.number().positive().optional(),
  itExportLabel: z.string().optional(),
  itiCount: z.number().int().positive().optional(),
  itiSeats: z.number().int().positive().optional(),
  itiLabel: z.string().optional(),
  sfurtiClusters: z.number().int().positive().optional(),
  sfurtiArtisans: z.number().int().positive().optional(),
  sfurtiLabel: z.string().optional(),
  domesticVisitsM: z.number().positive().optional(),
  foreignVisitsM: z.number().positive().optional(),
  tourismLabel: z.string().optional(),
  summary: z.string().min(1),
  topSectors: z.array(z.string().min(1)).min(1),
  keyResources: z.array(z.string().min(1)),
  anchorCompanies: z.array(z.string().min(1)),
  topInstitutions: z.array(z.string().min(1)),
  provenance: ProvenanceSchema,
});
export type StateProfile = z.infer<typeof StateProfileSchema>;

export type StateShadingMode =
  | "standard"
  | "value_engine"
  | "gdp_share"
  | "credit_cdr"
  | "merch_exports"
  | "it_exports"
  | "iti_density"
  | "sfurti_clusters"
  | "tourism_visits"
  | "re_capacity_gw"
  | "water_stress"
  | "cold_deficit"
  | "connectivity_2030";

export type FlowDisplayMode = "off" | "static" | "pulse";

/**
 * How flows are chosen for display. "selected" keeps the map quiet and only
 * reveals the relationships of the entity you are inspecting; "explore" shows
 * a bounded, ranked sample for deliberate network overview.
 */
export type FlowScope = "selected" | "explore";

export type FlowDomainFilter =
  | "all"
  | "resource_to_industry"
  | "goods_to_gateway"
  | "talent_to_cluster"
  | "capital_hq_link";

export type Perspective = "atlas" | "briefs" | "stories";
export type LensPreset =
  | "all"
  | "resources"
  | "industry_freight"
  | "education_talent"
  | "skills"
  | "tourism"
  | "tourism_skills"
  | "infra_evolution";

export type TourismSubFilter =
  | "all"
  | "cultural_royal"
  | "ayurveda_wellness"
  | "unesco_heritage"
  | "treks_nature"
  | "jyotirlinga"
  | "char_dham"
  | "scriptural_pilgrimage"
  | "shakti_peetha";

export interface LayerState {
  resourceBelts: boolean;
  tourismCircuits: boolean;
  tourismCulturalRoyal: boolean;
  tourismAyurvedaWellness: boolean;
  tourismUnesco: boolean;
  tourismTreksNature: boolean;
  tourismJyotirlingas: boolean;
  tourismCharDham: boolean;
  tourismScriptural: boolean;
  tourismShaktiPeethas: boolean;
  resourceHubs: boolean;
  industryClusters: boolean;
  itGccHubs: boolean;
  educationInstitutes: boolean;
  cityGateways: boolean;
  flowResourceToIndustry: boolean;
  flowGoodsToGateway: boolean;
  flowTalentToCluster: boolean;
  flowCapitalHq: boolean;
  corridorsRailFoundation: boolean;
  corridorsExpresswaysDfc: boolean;
  corridorsPipeline2030: boolean;
  rivers: boolean;
}

export const StoryAnnotationSchema = z.object({
  label: z.string().min(1),
  detail: z.string().min(1),
  lng: z.number(),
  lat: z.number(),
  accent: z.enum(["resources", "industry", "education", "city_gateway", "pipeline"]),
});
export type StoryAnnotation = z.infer<typeof StoryAnnotationSchema>;

export const StoryChapterSchema = z.object({
  id: z.string().min(1),
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
  keyStatLabel: z.string().min(1),
  keyStatValue: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
  camera: z.object({
    lng: z.number(),
    lat: z.number(),
    zoom: z.number(),
    pitch: z.number(),
    bearing: z.number(),
  }),
  lens: z.enum([
    "all",
    "resources",
    "industry_freight",
    "education_talent",
    "tourism_skills",
    "infra_evolution",
  ]),
  timelineEnabled: z.boolean(),
  timelineYear: z.number().int(),
  highlightNodeIds: z.array(z.string()),
  highlightFlowIds: z.array(z.string()),
  highlightCorridorIds: z.array(z.string()),
  briefId: z.string().min(1).optional(),
  annotations: z.array(StoryAnnotationSchema),
});
export type StoryChapter = z.infer<typeof StoryChapterSchema>;

export const StoryConfigSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  readMinutes: z.number().int().positive(),
  chapters: z.array(StoryChapterSchema).min(2),
});
export type StoryConfig = z.infer<typeof StoryConfigSchema>;

export const TourismCategorySchema = z.enum([
  "shakti_peetha",
  "jyotirlinga",
  "char_dham",
  "scriptural_pilgrimage",
  "unesco_heritage",
  "cultural_royal",
  "ayurveda_wellness",
  "trekking_trail",
  "wildlife_nature",
]);
export type TourismCategory = z.infer<typeof TourismCategorySchema>;

export const TourismSiteSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: TourismCategorySchema,
  alsoInCategories: z.array(TourismCategorySchema).optional(),
  circuitTag: z.string().min(1),
  country: z.string().min(1),
  stateName: z.string().min(1),
  districtOrRegion: z.string().min(1),
  lat: z.number(),
  lng: z.number(),
  shaktiPeethaNo: z.number().int().optional(),
  jyotirlingaNo: z.number().int().optional(),
  stotramVerse: z.string().optional(),
  scriptureRef: z.string().optional(),
  sacredPart: z.string().optional(),
  deityForms: z.string().optional(),
  bestSeason: z.string().min(1),
  elevationOrDifficulty: z.string().optional(),
  annualFootfall: z.string().optional(),
  summary: z.string().min(1),
  story: z.string().min(1),
  howToReach: z.object({
    nearestAirport: z.string().min(1),
    nearestRail: z.string().min(1),
    roadLastMile: z.string().min(1),
    permitOrYatraNote: z.string().optional(),
  }),
  officialLinks: z.array(
    z.object({
      label: z.string().min(1),
      url: z.string().url(),
      kind: z.string().min(1),
    }),
  ),
});
export type TourismSite = z.infer<typeof TourismSiteSchema>;

export const RegionSchema = z.enum([
  "North",
  "West",
  "Central",
  "East",
  "Northeast",
  "South",
  "Islands",
]);

export const StateMacroProfileSchema = z.object({
  state_name: z.string().min(1),
  state_code: z.string().min(1),
  region: RegionSchema,
  gsdp_lakh_cr: z.number().finite().positive(),
  per_capita_income_inr: z.number().finite().positive(),
  agri_gva_pct: z.number().finite().min(0).max(100),
  industry_gva_pct: z.number().finite().min(0).max(100),
  services_gva_pct: z.number().finite().min(0).max(100),
  operational_itis: z.number().int().nonnegative(),
  iti_density_per_lakh: z.number().finite().nonnegative(),
  cold_storage_lakh_mt: z.number().finite().nonnegative(),
  cold_storage_deficit_pct: z.number().finite().min(0).max(100),
  sez_industrial_parks: z.number().int().nonnegative(),
  major_ports_airports: z.number().int().nonnegative(),
  re_capacity_gw: z.number().finite().nonnegative(),
  exports_usd_bn: z.number().finite().nonnegative(),
  msme_udyam_lakh: z.number().finite().nonnegative(),
  water_stress_index: z.number().finite().min(0).max(100),
  connectivity_2024: z.number().finite().min(0).max(100),
  connectivity_2030: z.number().finite().min(0).max(100),
  population_density_sqkm: z.number().finite().positive(),
  urbanization_pct: z.number().finite().min(0).max(100),
  flagship_sector: z.string().min(1),
  key_bottleneck: z.string().min(1),
  centroid: z.object({
    lat: z.number().finite().min(6).max(38),
    lng: z.number().finite().min(67).max(98),
  }),
});
export type StateMacroProfile = z.infer<typeof StateMacroProfileSchema>;

export const RiverLineSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  coordinates: z.array(z.tuple([z.number(), z.number()])).min(2),
});
export type RiverLine = z.infer<typeof RiverLineSchema>;
