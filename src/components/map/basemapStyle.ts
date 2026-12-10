import type { StyleSpecification } from "maplibre-gl";
import type { BasemapMode } from "@/lib/schemas";
import type { ThemeMode } from "@/lib/store";

/**
 * Deduplicated MapLibre canvas style:
 * - "editorial": MapLibre handles solely the ocean/water backdrop and WebGL camera projection,
 *   while Deck.gl renders all landmasses, rivers, boundaries, resource belts, corridors, flows, and symbols.
 * - "topo" (default): Esri World Topo Map raster tiles — the highest-quality free topographic
 *   basemap (contours, relief shading, labels). Free for web/mobile app use with attribution
 *   (shown in the MapLibre attribution control); no API key, no share-alike. Esri terms still
 *   restrict wholesale tile redistribution/offline extraction — see README credits.
 * - "satellite": ArcGIS World_Imagery raster tiles underneath translucent Deck.gl boundaries/overlays.
 */
export function buildEditorialBasemapStyle(
  theme: ThemeMode,
  basemapMode: BasemapMode = "editorial",
): StyleSpecification {
  const isDark = theme === "dark";

  const sources: StyleSpecification["sources"] = {};
  const layers: StyleSpecification["layers"] = [
    {
      id: "ocean-background",
      type: "background",
      paint: {
        "background-color": isDark ? "#0A0F14" : "#D9E5EC",
      },
    },
  ];

  if (basemapMode === "topo") {
    sources["arcgis-terrain"] = {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      attribution: "Tiles © Esri — World Topo Map",
    };
    layers.push({
      id: "arcgis-terrain-layer",
      type: "raster",
      source: "arcgis-terrain",
      paint: {
        "raster-opacity": isDark ? 0.72 : 0.92,
      },
    });
  } else if (basemapMode === "satellite") {
    sources["arcgis-satellite"] = {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      attribution: "Tiles © Esri — World Imagery",
    };
    layers.push({
      id: "arcgis-satellite-layer",
      type: "raster",
      source: "arcgis-satellite",
      paint: {
        "raster-opacity": isDark ? 0.85 : 0.94,
      },
    });
  }

  return {
    version: 8,
    name: `bharat-ft-${basemapMode}-${theme}`,
    sources,
    layers,
  };
}
