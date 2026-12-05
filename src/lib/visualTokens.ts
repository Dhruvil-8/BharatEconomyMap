import type { StateShadingMode } from "@/lib/schemas";

export type Rgba = [number, number, number, number];

const rgb = (hex: string): Rgba => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
  255,
];

const hex = (color: Rgba): string =>
  `#${color[0].toString(16).padStart(2, "0")}${color[1].toString(16).padStart(2, "0")}${color[2]
    .toString(16)
    .padStart(2, "0")}`.toUpperCase();

export interface ShadingLens {
  id: StateShadingMode;
  label: string;
  group: string;
  /** Short provenance line shown in the legend. */
  legend: string;
  sourceNote: string;
  /** Three cut points giving four classes, low → high. Absent for categorical modes. */
  thresholds?: [number, number, number];
  light: [Rgba, Rgba, Rgba, Rgba];
  dark: [Rgba, Rgba, Rgba, Rgba];
}

const lens = (
  id: StateShadingMode,
  label: string,
  group: string,
  legend: string,
  sourceNote: string,
  light: [string, string, string, string],
  dark: [string, string, string, string],
  thresholds?: [number, number, number],
): ShadingLens => ({
  id,
  label,
  group,
  legend,
  sourceNote,
  thresholds,
  light: light.map(rgb) as ShadingLens["light"],
  dark: dark.map(rgb) as ShadingLens["dark"],
});

/**
 * Single source of truth for choropleth classes. The map and the legend both
 * read these ramps, so the swatches can no longer drift from the geometry.
 */
export const SHADING_GROUPS: Array<{ group: string; items: ShadingLens[] }> = [
  {
    group: "Economy & Trade",
    items: [
      lens(
        "standard",
        "Standard",
        "Economy & Trade",
        "",
        "Neutral editorial land fill.",
        ["#FFF3E8", "#FFF3E8", "#FFF3E8", "#FFF3E8"],
        ["#1B2026", "#1B2026", "#1B2026", "#1B2026"],
      ),
      lens(
        "value_engine",
        "Economic Engine",
        "Economy & Trade",
        "Industrial & Innovation Archetypes",
        "Editorial classification of each state's leading value engine.",
        ["#DFE8F5", "#F5D9DE", "#DAEFEF", "#F5E3CA"],
        ["#223048", "#442430", "#1C363A", "#3E2E1E"],
      ),
      lens(
        "gdp_share",
        "GDP Share",
        "Economy & Trade",
        "FY25 GSDP Share (MH 13.7% → WB 5.7%)",
        "Economic Survey 2025-26 / RBI Handbook of Statistics on Indian States.",
        ["#F8DACC", "#F1C2B2", "#E5A698", "#C87364"],
        ["#36232A", "#422931", "#4A2630", "#6B3543"],
        [5.7, 8.5, 12],
      ),
      lens(
        "merch_exports",
        "Merch Exports",
        "Economy & Trade",
        "Merchandise Exports Share (GJ 27.5% → UP 4.5%)",
        "Economic Survey 2025-26; export shares exclude ~11% national unallocated trade.",
        ["#F8D6B6", "#EEB686", "#DE925C", "#B86028"],
        ["#3A2A1E", "#56341C", "#703E1C", "#8A4A20"],
        [4.5, 10, 20],
      ),
      lens(
        "credit_cdr",
        "Bank Credit (CDR)",
        "Economy & Trade",
        "RBI Credit-to-Deposit Ratio (AP 151%, TN 115% vs JH 39%)",
        "RBI Handbook of Statistics on Indian States, bank credit-to-deposit ratios.",
        ["#EECCB4", "#D0E2D6", "#A4D4B8", "#76BC98"],
        ["#4A342A", "#3E463C", "#20463C", "#1A563E"],
        [55, 75, 100],
      ),
      lens(
        "it_exports",
        "IT Exports",
        "Economy & Trade",
        "STPI IT/ITeS Exports (KA 45.2%, MH 21%, TG 18%)",
        "STPI IT/ITeS export shares.",
        ["#D4EAEC", "#AEDADE", "#86C6CC", "#4C9BA4"],
        ["#1A303A", "#1A3640", "#184254", "#18545C"],
        [8, 14, 35],
      ),
    ],
  },
  {
    group: "Workforce, MSMEs & Tourism",
    items: [
      lens(
        "iti_density",
        "ITI Workforce",
        "Workforce, MSMEs & Tourism",
        "MSDE/DGT ITI Seats (UP 4.22L, MH 1.87L, BR 1.67L)",
        "MSDE/DGT NCVT MIS, operational ITIs and seats.",
        ["#E4EAF5", "#CEDAF2", "#B0C4EC", "#8EA8E0"],
        ["#1E2840", "#223050", "#283862", "#304274"],
        [70000, 120000, 250000],
      ),
      lens(
        "sfurti_clusters",
        "MSME SFURTI",
        "Workforce, MSMEs & Tourism",
        "Functional Artisan Clusters (UP 43, OD 40, MP 36)",
        "Ministry of MSME, SFURTI functional clusters.",
        ["#E4F0E6", "#D0E6D4", "#AED4B6", "#84BA92"],
        ["#1A2822", "#1C3428", "#224230", "#2A5238"],
        [8, 15, 30],
      ),
      lens(
        "tourism_visits",
        "Tourism Visits",
        "Workforce, MSMEs & Tourism",
        "Domestic & Foreign Tourist Visits (UP 647M, MH #1 FTV)",
        "Ministry of Tourism/state tourism visits; foreign visits weighted in the composite.",
        ["#FAE4CD", "#F5D0AE", "#ECB68A", "#E09A66"],
        ["#302622", "#422E24", "#563422", "#6C3A22"],
        [50, 220, 400],
      ),
    ],
  },
  {
    group: "Clean Energy, Stress & 2030 (36 States)",
    items: [
      lens(
        "re_capacity_gw",
        "RE Capacity (GW)",
        "Clean Energy, Stress & 2030 (36 States)",
        "MNRE Renewable & Hydro Capacity (RJ 35.4 GW, GJ 34.9 GW)",
        "MNRE installed renewable capacity as of 31 March 2025.",
        ["#E4F0E8", "#C4E4D0", "#98D0B0", "#68B88E"],
        ["#1A2826", "#1C3A2E", "#164A3A", "#165C42"],
        [4, 12, 25],
      ),
      lens(
        "water_stress",
        "Water Stress",
        "Clean Energy, Stress & 2030 (36 States)",
        "CGWB / NITI Water Stress Index (0–100)",
        "Derived index from CGWB groundwater extraction; not an official single statistic.",
        ["#E0ECE2", "#F6D4B8", "#EEB092", "#E0867C"],
        ["#22342E", "#423628", "#5C3424", "#742828"],
        [35, 55, 75],
      ),
      lens(
        "cold_deficit",
        "Cold-Chain Deficit",
        "Clean Energy, Stress & 2030 (36 States)",
        "NCCD Cold-Storage Demand Deficit (%)",
        "NCCD/MoFPI cold-storage capacity baseline; deficit is derived.",
        ["#E4EEE4", "#F6D8C2", "#F0BCA2", "#E49884"],
        ["#22322C", "#523426", "#683426", "#743026"],
        [35, 55, 75],
      ),
      lens(
        "connectivity_2030",
        "2030 Connectivity",
        "Clean Energy, Stress & 2030 (36 States)",
        "Projected 2030 Corridor Readiness Score (0–100)",
        "Modeled from NHAI/Bharatmala, DFCCIL and NICDC corridors; not observed.",
        ["#E6ECF4", "#CEDEF2", "#AEC8EC", "#88AEE0"],
        ["#1A2636", "#1C2E46", "#1E3846", "#20426C"],
        [58, 72, 85],
      ),
    ],
  },
];

export const ALL_SHADING_LENSES = SHADING_GROUPS.flatMap((group) => group.items);
export const SHADING_BY_ID = new Map(ALL_SHADING_LENSES.map((item) => [item.id, item]));

export const NEUTRAL_LIGHT = rgb("#FCF0E5");
export const NEUTRAL_DARK = rgb("#181D23");

export function rampCss(
  item: ShadingLens,
  theme: "light" | "dark",
): [string, string, string, string] {
  const ramp = theme === "dark" ? item.dark : item.light;
  return ramp.map(hex) as [string, string, string, string];
}

/** Returns the ramp class for a numeric value, or null for categorical modes. */
export function rampColorForValue(
  item: ShadingLens,
  value: number,
  theme: "light" | "dark",
): Rgba | null {
  const ramp = theme === "dark" ? item.dark : item.light;
  if (!item.thresholds || !Number.isFinite(value)) return null;
  const [a, b, c] = item.thresholds;
  const idx = value >= c ? 3 : value >= b ? 2 : value >= a ? 1 : 0;
  return ramp[idx];
}
