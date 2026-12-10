import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { feature, mergeArcs } from "topojson-client";
import { topology } from "topojson-server";
import { presimplify, quantile, simplify } from "topojson-simplify";
import { STATE_PROFILES } from "../src/data/states";

/**
 * Build state + district TopoJSON from the official NWIC/GSI district data.
 *
 * Raw input (not committed, gitignored): data/raw/nwic/district_nwic.GeoJSON
 * Source: National Water Informatics Centre (NWIC), District Boundary
 * dataset (Geological Survey of India), 733 districts, Survey of India is
 * the per-feature source agency. Landing page + CKAN API:
 * https://nwdp.nwic.gov.in/dataset/district-boundary
 * GeoJSON zip (71 MB): see scripts/ingest/README.md for the download URL.
 *
 * The raw GeoJSON is projected in WGS_1984_India_NSF_LCC (per the official
 * companion shapefile .prj), so this script inverts the Lambert Conformal
 * Conic projection to lon/lat before topojson quantization.
 *
 * Outputs:
 * - public/data/india-districts.topo.json (733 districts, simplified)
 * - public/data/india-states.topo.json    (districts dissolved to 36 states)
 * The south-asia-backdrop.topo.json is unchanged (Natural Earth, built
 * separately; see git history for the previous builder).
 */

const RAW_PATH = process.argv[2] ?? "data/raw/nwic/district_nwic.GeoJSON";
if (!existsSync(RAW_PATH)) {
  console.error(
    `Raw NWIC GeoJSON not found at ${RAW_PATH}.\n` +
      `Download district_nwic_geojson.zip from https://nwdp.nwic.gov.in/dataset/district-boundary ` +
      `and unzip it to data/raw/nwic/district_nwic.GeoJSON (see scripts/ingest/README.md).`,
  );
  process.exit(1);
}

// WGS_1984_India_NSF_LCC parameters (from official district_nwic.prj)
const LCC = {
  falseEasting: 4_000_000,
  falseNorthing: 4_000_000,
  centralMeridian: 80,
  standardParallel1: 12.472955,
  standardParallel2: 35.1728044444444,
  latitudeOfOrigin: 24,
};
const DEG = Math.PI / 180;
const SEMI_MAJOR = 6378137;
const FLATTENING = 1 / 298.257223563;
const ECC2 = FLATTENING * (2 - FLATTENING);
const ECC = Math.sqrt(ECC2);

function lccForwardConstants() {
  const m = (phi: number) => Math.cos(phi) / Math.sqrt(1 - ECC2 * Math.sin(phi) ** 2);
  const t = (phi: number) =>
    Math.tan(Math.PI / 4 - phi / 2) /
    ((1 - ECC * Math.sin(phi)) / (1 + ECC * Math.sin(phi))) ** (ECC / 2);
  const phi1 = LCC.standardParallel1 * DEG;
  const phi2 = LCC.standardParallel2 * DEG;
  const phi0 = LCC.latitudeOfOrigin * DEG;
  const n = Math.log(m(phi1) / m(phi2)) / Math.log(t(phi1) / t(phi2));
  const F = m(phi1) / (n * t(phi1) ** n);
  const rho0 = SEMI_MAJOR * F * t(phi0) ** n;
  return { n, F, rho0 };
}
const { n: LCC_N, F: LCC_F, rho0: LCC_RHO0 } = lccForwardConstants();

function lccInverse(x: number, y: number): [number, number] {
  const dx = x - LCC.falseEasting;
  const dy = LCC_RHO0 - (y - LCC.falseNorthing);
  const rho = Math.sign(LCC_N) * Math.hypot(dx, dy);
  const theta = Math.atan2(dx, dy);
  const t = (rho / (SEMI_MAJOR * LCC_F)) ** (1 / LCC_N);
  let phi = Math.PI / 2 - 2 * Math.atan(t);
  for (let i = 0; i < 8; i++) {
    const sinPhi = Math.sin(phi);
    phi = Math.PI / 2 - 2 * Math.atan(t * ((1 - ECC * sinPhi) / (1 + ECC * sinPhi)) ** (ECC / 2));
  }
  const lng = theta / LCC_N / DEG + LCC.centralMeridian;
  return [Number(lng.toFixed(6)), Number((phi / DEG).toFixed(6))];
}

function reprojectCoords(coords: unknown): unknown {
  if (!Array.isArray(coords)) return coords;
  if (typeof coords[0] === "number") {
    return lccInverse(coords[0] as number, coords[1] as number);
  }
  return coords.map(reprojectCoords);
}

// NWIC state codes that differ from this project's STATE_PROFILES codes.
const STATE_CODE_OVERRIDES: Record<string, string> = {
  TS: "TG", // Telangana
  DH: "DN", // Dadra & Nagar Havelli and Daman & Diu (merged UT)
  LK: "LA", // Ladakh
};

interface RawFeature {
  properties: Record<string, string>;
  geometry: { type: string; coordinates: unknown };
}

const raw = JSON.parse(readFileSync(RAW_PATH, "utf8")) as { features: RawFeature[] };
console.log(`Read ${raw.features.length} NWIC features from ${RAW_PATH}`);

type Pt = [number, number];
const districtFeatures = raw.features.map((f) => {
  const rawState = f.properties.state ?? "";
  const stateCode = STATE_CODE_OVERRIDES[rawState] ?? rawState;
  if (!STATE_PROFILES[stateCode]) {
    throw new Error(`Unknown NWIC state code "${rawState}" (mapped "${stateCode}")`);
  }
  return {
    type: "Feature" as const,
    properties: {
      name: f.properties.district ?? "",
      stateCode,
      stateName: STATE_PROFILES[stateCode].name,
    },
    geometry: {
      type: f.geometry.type,
      coordinates: reprojectCoords(f.geometry.coordinates),
    },
  };
});

// Reprojection assertion: Kamjong (Manipur) should land near 23.9N, 94.8E,
// and the national bbox must be inside India lon/lat bounds.
{
  const kamjong = districtFeatures.find((d) => d.properties.name === "Kamjong");
  if (!kamjong) throw new Error("Kamjong district missing from NWIC data");
  const ring = (kamjong.geometry.coordinates as unknown as Pt[][][])[0][0];
  const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length;
  const cy = ring.reduce((s, p) => s + p[1], 0) / ring.length;
  console.log(`Kamjong centroid after inverse LCC: ${cy.toFixed(2)}N, ${cx.toFixed(2)}E`);
  if (Math.abs(cy - 23.9) > 1.5 || Math.abs(cx - 94.8) > 1.5) {
    throw new Error("Inverse LCC sanity check failed for Kamjong — projection mismatch");
  }
}

mkdirSync("public/data", { recursive: true });

const districtsObject = { districts: { type: "FeatureCollection", features: districtFeatures } };

// 1. States dissolved from the FULL-PRECISION topology (arc-consistent),
//    then simplified on their own — dissolving pre-simplified district arcs
//    would double-simplify coastlines.
const fullTopo = topology(districtsObject, 1e5);
const districtGeometries = (
  fullTopo.objects.districts as unknown as {
    geometries: Array<{ type: string; arcs: unknown; properties: { stateCode: string } }>;
  }
).geometries;
const stateCodes = Object.keys(STATE_PROFILES);
const stateFeatures = stateCodes.map((code) => {
  const geometries = districtGeometries.filter((g) => g.properties.stateCode === code);
  if (geometries.length === 0) throw new Error(`No NWIC districts found for state ${code}`);
  const merged = mergeArcs(fullTopo as never, geometries as never) as unknown as {
    type: string;
    coordinates: unknown;
  };
  const geojson = feature(fullTopo as never, merged as never) as unknown as {
    geometry: { type: string; coordinates: unknown };
  };
  return {
    type: "Feature" as const,
    properties: { name: STATE_PROFILES[code].name, code },
    geometry: { type: geojson.geometry.type, coordinates: geojson.geometry.coordinates },
  };
});

// 2. Districts TopoJSON (quantized, simplified to the <2 MB class budget).
// topology() may annotate/mutate its input, so the districts build gets a
// deep clone of the features used for the states dissolve above.
const DISTRICT_QUANTILE = Number(process.env.DISTRICT_QUANTILE ?? 0.02);
let districtsTopo = topology(
  {
    districts: {
      type: "FeatureCollection",
      features: structuredClone(districtFeatures),
    },
  },
  1e5,
);
districtsTopo = presimplify(districtsTopo);
districtsTopo = simplify(districtsTopo, quantile(districtsTopo, DISTRICT_QUANTILE));
const districtsJson = JSON.stringify(districtsTopo);
writeFileSync("public/data/india-districts.topo.json", districtsJson);
console.log(
  `india-districts.topo.json: ${districtFeatures.length} districts, ${(districtsJson.length / 1024).toFixed(0)} KB (quantile ${DISTRICT_QUANTILE})`,
);

let statesTopo = topology({ states: { type: "FeatureCollection", features: stateFeatures } }, 1e4);
statesTopo = presimplify(statesTopo);
statesTopo = simplify(statesTopo, quantile(statesTopo, 0.012));
const statesJson = JSON.stringify(statesTopo);
writeFileSync("public/data/india-states.topo.json", statesJson);
console.log(
  `india-states.topo.json: ${stateCodes.length} states dissolved, ${(statesJson.length / 1024).toFixed(0)} KB`,
);
