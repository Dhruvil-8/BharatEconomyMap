import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { topology } from "topojson-server";
import { presimplify, quantile, simplify } from "topojson-simplify";

const SCRATCH =
  "C:/Users/admin/.gemini/antigravity/brain/0e0795d2-a0d9-4e9b-aee6-27d6212f8ed2/scratch";

mkdirSync("public/data", { recursive: true });
mkdirSync("public/tiles", { recursive: true });

const STATE_CODE_MAP: Record<string, string> = {
  "Andaman & Nicobar Island": "AN",
  "Andhra Pradesh": "AP",
  "Arunanchal Pradesh": "AR",
  Assam: "AS",
  Bihar: "BR",
  Chandigarh: "CH",
  Chhattisgarh: "CG",
  "Dadara & Nagar Havelli": "DN",
  "Daman & Diu": "DD",
  Goa: "GA",
  Gujarat: "GJ",
  Haryana: "HR",
  "Himachal Pradesh": "HP",
  "Jammu & Kashmir": "JK",
  Jharkhand: "JH",
  Karnataka: "KA",
  Kerala: "KL",
  Lakshadweep: "LD",
  "Madhya Pradesh": "MP",
  Maharashtra: "MH",
  Manipur: "MN",
  Meghalaya: "ML",
  Mizoram: "MZ",
  Nagaland: "NL",
  "NCT of Delhi": "DL",
  Odisha: "OD",
  Puducherry: "PY",
  Punjab: "PB",
  Rajasthan: "RJ",
  Sikkim: "SK",
  "Tamil Nadu": "TN",
  Telangana: "TG",
  Tripura: "TR",
  "Uttar Pradesh": "UP",
  Uttarakhand: "UK",
  "West Bengal": "WB",
};

const STATE_DISPLAY_NAME: Record<string, string> = {
  "Arunanchal Pradesh": "Arunachal Pradesh",
  "Dadara & Nagar Havelli": "Dadra & Nagar Haveli",
  "Andaman & Nicobar Island": "Andaman & Nicobar",
  "NCT of Delhi": "Delhi",
};

// 1. Build simplified India states TopoJSON from DataMeet GeoJSON
const rawStates = JSON.parse(readFileSync(`${SCRATCH}/datameet_states.geojson`, "utf8"));
for (const feature of rawStates.features) {
  const rawName = String(feature.properties?.ST_NM ?? "");
  feature.properties = {
    name: STATE_DISPLAY_NAME[rawName] ?? rawName,
    code: STATE_CODE_MAP[rawName] ?? rawName.slice(0, 2).toUpperCase(),
  };
}

let statesTopo = topology({ states: rawStates }, 1e4);
statesTopo = presimplify(statesTopo);
const stateMinWeight = quantile(statesTopo, 0.012);
statesTopo = simplify(statesTopo, stateMinWeight);

const statesJson = JSON.stringify(statesTopo);
writeFileSync("public/data/india-states.topo.json", statesJson);

// 2. Build lightweight South Asia regional backdrop TopoJSON from Natural Earth
const rawCountries = JSON.parse(readFileSync(`${SCRATCH}/ne_50m_countries.geojson`, "utf8"));
const REGIONAL_ISOS = new Set(["PAK", "CHN", "NPL", "BTN", "BGD", "MMR", "LKA", "AFG", "MDV"]);
const regionalFeatures = rawCountries.features
  .filter((f: { properties?: { ISO_A3?: string; ADM0_A3?: string } }) => {
    const iso = f.properties?.ISO_A3 || f.properties?.ADM0_A3 || "";
    return REGIONAL_ISOS.has(iso);
  })
  .map(
    (f: { type: string; geometry: unknown; properties?: { NAME?: string; ISO_A3?: string } }) => ({
      type: "Feature",
      geometry: f.geometry,
      properties: {
        name: f.properties?.NAME ?? "",
        iso: f.properties?.ISO_A3 ?? "",
      },
    }),
  );

let backdropTopo = topology(
  { neighbors: { type: "FeatureCollection", features: regionalFeatures } },
  1e4,
);
backdropTopo = presimplify(backdropTopo);
const backdropMinWeight = quantile(backdropTopo, 0.12);
backdropTopo = simplify(backdropTopo, backdropMinWeight);

const backdropJson = JSON.stringify(backdropTopo);
writeFileSync("public/data/south-asia-backdrop.topo.json", backdropJson);

console.log(
  `Built india-states.topo.json (${(statesJson.length / 1024).toFixed(1)} KB) and south-asia-backdrop.topo.json (${(backdropJson.length / 1024).toFixed(1)} KB)`,
);
