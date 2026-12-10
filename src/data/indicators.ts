import { STATE_MACRO_PROFILES } from "@/data/stateMacroMetrics";
import type { MeasurementStatus, StateMacroProfile } from "@/lib/schemas";

/**
 * A metric registry for the analytical layer. Every metric carries its own
 * provenance and direction so a derived view can never silently flip meaning.
 */
export interface IndicatorDefinition {
  id: string;
  label: string;
  shortLabel: string;
  group: "Population" | "Economy" | "Industry" | "Infrastructure" | "Resources" | "Skills";
  unit: string;
  sourceId: string;
  asOfYear: number;
  status: MeasurementStatus;
  /** true when a larger number is a better outcome */
  higherIsBetter: boolean;
  value: (profile: StateMacroProfile) => number;
  note?: string;
}

export const INDICATORS: IndicatorDefinition[] = [
  {
    id: "population_density_sqkm",
    label: "Population density",
    shortLabel: "Density",
    group: "Population",
    unit: "persons / km²",
    sourceId: "economic_survey_2025_26",
    asOfYear: 2025,
    status: "estimated",
    higherIsBetter: false,
    value: (p) => p.population_density_sqkm,
    note: "State-level density; district detail requires Census / WorldPop ingestion.",
  },
  {
    id: "urbanization_pct",
    label: "Urban population share",
    shortLabel: "Urbanisation",
    group: "Population",
    unit: "%",
    sourceId: "economic_survey_2025_26",
    asOfYear: 2025,
    status: "estimated",
    higherIsBetter: true,
    value: (p) => p.urbanization_pct,
  },
  {
    id: "gsdp_lakh_cr",
    label: "Gross state domestic product",
    shortLabel: "GSDP",
    group: "Economy",
    unit: "₹ lakh crore",
    sourceId: "rbi_handbook_states",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.gsdp_lakh_cr,
  },
  {
    id: "per_capita_income_inr",
    label: "Per-capita income",
    shortLabel: "PC income",
    group: "Economy",
    unit: "₹ / person",
    sourceId: "economic_survey_2025_26",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.per_capita_income_inr,
    note: "2024-25 per-capita NSDP (Economic Survey Table 1.11A) where published; states marked NA there (e.g. GJ, GA, SK) retain RBI Handbook 2023-24 values. Full 2016-25 series in NSDP_SERIES_OBSERVATIONS.",
  },
  {
    id: "agri_gva_pct",
    label: "Agriculture share of GVA",
    shortLabel: "Agri GVA",
    group: "Economy",
    unit: "%",
    sourceId: "rbi_handbook_states",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: false,
    value: (p) => p.agri_gva_pct,
  },
  {
    id: "industry_gva_pct",
    label: "Industry share of GVA",
    shortLabel: "Industry GVA",
    group: "Economy",
    unit: "%",
    sourceId: "rbi_handbook_states",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.industry_gva_pct,
  },
  {
    id: "services_gva_pct",
    label: "Services share of GVA",
    shortLabel: "Services GVA",
    group: "Economy",
    unit: "%",
    sourceId: "rbi_handbook_states",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.services_gva_pct,
  },
  {
    id: "exports_usd_bn",
    label: "Merchandise exports",
    shortLabel: "Exports",
    group: "Economy",
    unit: "US$ bn",
    sourceId: "economic_survey_2025_26",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.exports_usd_bn,
  },
  {
    id: "msme_udyam_lakh",
    label: "Registered MSMEs (Udyam)",
    shortLabel: "MSMEs",
    group: "Industry",
    unit: "lakh units",
    sourceId: "sfurti_msme",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.msme_udyam_lakh,
  },
  {
    id: "sez_industrial_parks",
    label: "SEZ / industrial parks",
    shortLabel: "SEZ parks",
    group: "Industry",
    unit: "count",
    sourceId: "economic_survey_2025_26",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.sez_industrial_parks,
  },
  {
    id: "operational_itis",
    label: "Operational ITIs",
    shortLabel: "ITIs",
    group: "Skills",
    unit: "count",
    sourceId: "msde_dgt_iti",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.operational_itis,
  },
  {
    id: "iti_density_per_lakh",
    label: "ITIs per lakh population",
    shortLabel: "ITI density",
    group: "Skills",
    unit: "per lakh",
    sourceId: "msde_dgt_iti",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.iti_density_per_lakh,
  },
  {
    id: "major_ports_airports",
    label: "Major ports & airports",
    shortLabel: "Gateways",
    group: "Infrastructure",
    unit: "count",
    sourceId: "ipa_ports",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.major_ports_airports,
  },
  {
    id: "cold_storage_lakh_mt",
    label: "Cold-storage capacity",
    shortLabel: "Cold storage",
    group: "Infrastructure",
    unit: "lakh MT",
    sourceId: "agri_des_nhb",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.cold_storage_lakh_mt,
  },
  {
    id: "cold_storage_deficit_pct",
    label: "Cold-storage deficit",
    shortLabel: "Cold deficit",
    group: "Infrastructure",
    unit: "%",
    sourceId: "agri_des_nhb",
    asOfYear: 2025,
    status: "estimated",
    higherIsBetter: false,
    value: (p) => p.cold_storage_deficit_pct,
  },
  {
    id: "connectivity_2024",
    label: "Connectivity index 2024",
    shortLabel: "Connectivity",
    group: "Infrastructure",
    unit: "index 0–100",
    sourceId: "economic_survey_2025_26",
    asOfYear: 2024,
    status: "estimated",
    higherIsBetter: true,
    value: (p) => p.connectivity_2024,
  },
  {
    id: "connectivity_2030",
    label: "Projected connectivity 2030",
    shortLabel: "Connectivity 2030",
    group: "Infrastructure",
    unit: "index 0–100",
    sourceId: "nhai_bharatmala",
    asOfYear: 2030,
    status: "modeled",
    higherIsBetter: true,
    value: (p) => p.connectivity_2030,
    note: "Planned corridor build-out; not an observed measurement.",
  },
  {
    id: "re_capacity_gw",
    label: "Renewable energy capacity",
    shortLabel: "RE capacity",
    group: "Resources",
    unit: "GW",
    sourceId: "economic_survey_2025_26",
    asOfYear: 2025,
    status: "observed",
    higherIsBetter: true,
    value: (p) => p.re_capacity_gw,
  },
  {
    id: "water_stress_index",
    label: "Water stress index",
    shortLabel: "Water stress",
    group: "Resources",
    unit: "index 0–100",
    sourceId: "rbi_handbook_states",
    asOfYear: 2025,
    status: "estimated",
    higherIsBetter: false,
    value: (p) => p.water_stress_index,
  },
];

export interface IndicatorObservation {
  geographyId: string;
  geographyType: "state";
  metricId: string;
  year: number;
  value: number;
  unit: string;
  status: MeasurementStatus;
  sourceId: string;
  higherIsBetter: boolean;
}

export const INDICATOR_OBSERVATIONS: IndicatorObservation[] = STATE_MACRO_PROFILES.flatMap(
  (profile) =>
    INDICATORS.filter((indicator) => Number.isFinite(indicator.value(profile))).map(
      (indicator) => ({
        geographyId: profile.state_code,
        geographyType: "state" as const,
        metricId: indicator.id,
        year: indicator.asOfYear,
        value: indicator.value(profile),
        unit: indicator.unit,
        status: indicator.status,
        sourceId: indicator.sourceId,
        higherIsBetter: indicator.higherIsBetter,
      }),
    ),
);

export const observationsByMetric = new Map<string, IndicatorObservation[]>();
for (const observation of INDICATOR_OBSERVATIONS) {
  const bucket = observationsByMetric.get(observation.metricId) ?? [];
  bucket.push(observation);
  observationsByMetric.set(observation.metricId, bucket);
}
