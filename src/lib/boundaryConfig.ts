import type { FeatureCollection, MultiLineString } from "geojson";
import { feature, mesh } from "topojson-client";
import type { Topology } from "topojson-specification";

/**
 * Decoupled boundary configuration.
 * Administrative boundary sets (e.g. official Survey of India / BharatMaps PMTiles or TopoJSON)
 * can be substituted here without touching map or UI component logic.
 */
export const BOUNDARY_SOURCE_CONFIG = {
  indiaStatesTopoUrl: "./data/india-states.topo.json",
  indiaDistrictsTopoUrl: "./data/india-districts.topo.json",
  regionalBackdropTopoUrl: "./data/south-asia-backdrop.topo.json",
  attribution:
    "Boundaries: NWIC/GSI India districts (Survey of India source) dissolved to states; Regional landmass: Natural Earth",
};

export interface LoadedBoundaries {
  indiaStates: FeatureCollection;
  /**
   * District layer (NWIC/GSI, 733 districts). Loaded lazily by AtlasCanvas
   * on first zoom >= 5.25 (its only use site); empty until then.
   */
  indiaDistricts: FeatureCollection;
  indiaOuterBorder: MultiLineString;
  indiaInnerBorders: MultiLineString;
  regionalBackdrop: FeatureCollection;
  stateLabels: FeatureCollection;
}

function ringAreaCentroid(ring: number[][]): [number, number] | null {
  if (ring.length < 3) return null;
  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  let sumX = 0;
  let sumY = 0;
  for (const pt of ring) {
    const x = pt[0];
    const y = pt[1];
    sumX += x;
    sumY += y;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const n = ring.length;
  return [(sumX / n + (minX + maxX) / 2) / 2, (sumY / n + (minY + maxY) / 2) / 2];
}

function getLargestRing(geometry: GeoJSON.Geometry | null): number[][] | null {
  if (!geometry) return null;
  if (geometry.type === "Polygon") {
    return geometry.coordinates[0] ?? null;
  }
  if (geometry.type === "MultiPolygon") {
    let best: number[][] | null = null;
    let bestLen = -1;
    for (const poly of geometry.coordinates) {
      const outer = poly[0];
      if (outer && outer.length > bestLen) {
        bestLen = outer.length;
        best = outer;
      }
    }
    return best;
  }
  return null;
}

const SKIP_SMALL_STATE_LABELS = new Set(["CH", "DD", "DN", "LD", "PY", "AN", "DL"]);

export async function loadBoundaryFeatures(): Promise<LoadedBoundaries> {
  const [statesRes, backdropRes] = await Promise.all([
    fetch(BOUNDARY_SOURCE_CONFIG.indiaStatesTopoUrl),
    fetch(BOUNDARY_SOURCE_CONFIG.regionalBackdropTopoUrl),
  ]);

  if (!statesRes.ok || !backdropRes.ok) {
    throw new Error("Failed to load boundary topology files.");
  }

  const statesTopo = (await statesRes.json()) as Topology;
  const backdropTopo = (await backdropRes.json()) as Topology;

  const statesObj = statesTopo.objects.states;
  const backdropObj = backdropTopo.objects.neighbors;

  // Districts (1.5 MB) are deferred: rail layer only renders at zoom >= 5.25,
  // so they are fetched lazily via loadDistrictFeatures() on first need.
  const indiaDistricts: FeatureCollection = { type: "FeatureCollection", features: [] };

  const indiaStates = feature(statesTopo, statesObj) as unknown as FeatureCollection;
  const meshObj = statesObj as unknown as Parameters<typeof mesh>[1];
  const indiaOuterBorder = mesh(statesTopo, meshObj, (a, b) => a === b) as MultiLineString;
  const indiaInnerBorders = mesh(statesTopo, meshObj, (a, b) => a !== b) as MultiLineString;
  const regionalBackdrop = feature(backdropTopo, backdropObj) as unknown as FeatureCollection;

  const labelFeatures: GeoJSON.Feature[] = [];
  for (const feat of indiaStates.features) {
    const code = String(feat.properties?.code ?? "");
    const name = String(feat.properties?.name ?? "");
    if (!name || SKIP_SMALL_STATE_LABELS.has(code)) continue;
    const ring = getLargestRing(feat.geometry);
    if (!ring) continue;
    const centroid = ringAreaCentroid(ring);
    if (!centroid) continue;
    labelFeatures.push({
      type: "Feature",
      geometry: { type: "Point", coordinates: centroid },
      properties: { name: name.toUpperCase(), code },
    });
  }

  return {
    indiaStates,
    indiaDistricts,
    indiaOuterBorder,
    indiaInnerBorders,
    regionalBackdrop,
    stateLabels: { type: "FeatureCollection", features: labelFeatures },
  };
}

/**
 * Lazily fetch the district layer (1.5 MB) — called by AtlasCanvas the
 * first time the viewport reaches regional zoom. Degrades to an empty
 * FeatureCollection on failure so the atlas never blocks on it.
 */
export async function loadDistrictFeatures(): Promise<FeatureCollection> {
  try {
    const res = await fetch(BOUNDARY_SOURCE_CONFIG.indiaDistrictsTopoUrl);
    if (!res.ok) return { type: "FeatureCollection", features: [] };
    const topo = (await res.json()) as Topology;
    const obj = topo.objects.districts;
    if (!obj) return { type: "FeatureCollection", features: [] };
    return feature(topo, obj) as unknown as FeatureCollection;
  } catch (err) {
    console.warn("District boundary layer failed to load; continuing without it.", err);
    return { type: "FeatureCollection", features: [] };
  }
}
