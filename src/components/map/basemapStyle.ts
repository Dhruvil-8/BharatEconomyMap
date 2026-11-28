import type { StyleSpecification } from "maplibre-gl";
import type { ThemeMode } from "@/lib/store";

/**
 * Deduplicated MapLibre canvas style: MapLibre handles solely the ocean/water backdrop
 * and WebGL camera projection, while Deck.gl renders all landmasses, rivers, boundaries,
 * resource belts, corridors, flows, and symbols in a single unified pass.
 */
export function buildEditorialBasemapStyle(theme: ThemeMode): StyleSpecification {
  const isDark = theme === "dark";

  return {
    version: 8,
    name: `bharat-ft-editorial-${theme}`,
    sources: {},
    layers: [
      {
        id: "ocean-background",
        type: "background",
        paint: {
          "background-color": isDark ? "#0A0F14" : "#D9E5EC",
        },
      },
    ],
  };
}
