/**
 * Shared planar geometry helpers for the build/validation scripts.
 * Coordinates are lon/lat degrees; distances are approximate degrees
 * (1 degree ≈ 111 km) — sufficient for containment/tolerance checks
 * against generalized boundary geometry, not survey measurement.
 */

type Ring = Array<[number, number]>;

export interface GeometryLike {
  type: string;
  coordinates: unknown;
}

function pointInRing(lng: number, lat: number, ring: Ring): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function pointInPolygon(lng: number, lat: number, polygon: Ring[]): boolean {
  if (!pointInRing(lng, lat, polygon[0])) return false;
  for (let k = 1; k < polygon.length; k++) if (pointInRing(lng, lat, polygon[k])) return false;
  return true;
}

function pointInGeometry(lng: number, lat: number, geometry: GeometryLike): boolean {
  const polys = (
    geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates
  ) as Ring[][];
  return polys.some((poly) => pointInPolygon(lng, lat, poly));
}

function segmentDistanceDeg(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = Math.max(
    0,
    Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1e-12)),
  );
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

export function distanceToGeometryDeg(lng: number, lat: number, geometry: GeometryLike): number {
  const polys = (
    geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates
  ) as Ring[][];
  let best = Number.POSITIVE_INFINITY;
  for (const polygon of polys) {
    if (pointInPolygon(lng, lat, polygon)) return 0;
    for (const ring of polygon) {
      for (let i = 0; i < ring.length - 1; i++) {
        best = Math.min(
          best,
          segmentDistanceDeg(lng, lat, ring[i][0], ring[i][1], ring[i + 1][0], ring[i + 1][1]),
        );
      }
    }
  }
  return best;
}

type BBox = [minLng: number, minLat: number, maxLng: number, maxLat: number];

function geometryBbox(geometry: GeometryLike): BBox {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;
  const visit = (coords: unknown): void => {
    if (!Array.isArray(coords)) return;
    if (typeof coords[0] === "number") {
      minLng = Math.min(minLng, coords[0] as number);
      maxLng = Math.max(maxLng, coords[0] as number);
      minLat = Math.min(minLat, coords[1] as number);
      maxLat = Math.max(maxLat, coords[1] as number);
      return;
    }
    for (const child of coords) visit(child);
  };
  visit(geometry.coordinates);
  return [minLng, minLat, maxLng, maxLat];
}

export interface DistrictFeatureLike {
  properties: { name: string; stateCode: string; stateName: string };
  geometry: GeometryLike;
}

export interface PreparedDistrict extends DistrictFeatureLike {
  bbox: BBox;
}

export function prepareDistricts(features: DistrictFeatureLike[]): PreparedDistrict[] {
  return features.map((f) => ({ ...f, bbox: geometryBbox(f.geometry) }));
}

export interface DistrictAssignment {
  district: PreparedDistrict;
  /** True when no district contains the point and the nearest was used. */
  approximate: boolean;
  distanceDeg: number;
}

/**
 * Assign a lon/lat point to a district: containing district first
 * (bbox-prefiltered), otherwise the nearest district within tolerance.
 */
export function assignDistrict(
  lng: number,
  lat: number,
  districts: PreparedDistrict[],
  toleranceDeg = 0.15,
): DistrictAssignment | null {
  for (const district of districts) {
    const [minLng, minLat, maxLng, maxLat] = district.bbox;
    if (lng < minLng || lng > maxLng || lat < minLat || lat > maxLat) continue;
    if (pointInGeometry(lng, lat, district.geometry)) {
      return { district, approximate: false, distanceDeg: 0 };
    }
  }
  let best: DistrictAssignment | null = null;
  for (const district of districts) {
    const [minLng, minLat, maxLng, maxLat] = district.bbox;
    const dx = lng < minLng ? minLng - lng : lng > maxLng ? lng - maxLng : 0;
    const dy = lat < minLat ? minLat - lat : lat > maxLat ? lat - maxLat : 0;
    if (Math.hypot(dx, dy) > toleranceDeg) continue;
    const distanceDeg = distanceToGeometryDeg(lng, lat, district.geometry);
    if (distanceDeg <= toleranceDeg && (!best || distanceDeg < best.distanceDeg)) {
      best = { district, approximate: true, distanceDeg };
    }
  }
  return best;
}
