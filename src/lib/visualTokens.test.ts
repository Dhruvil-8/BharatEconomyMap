import { describe, expect, it } from "vitest";
import type { StateShadingMode } from "@/lib/schemas";
import { ALL_SHADING_LENSES, rampColorForValue, rampCss, SHADING_BY_ID } from "@/lib/visualTokens";

describe("Shared choropleth tokens", () => {
  it("defines every shading mode with a four-step ramp", () => {
    const modes: StateShadingMode[] = [
      "standard",
      "value_engine",
      "gdp_share",
      "credit_cdr",
      "merch_exports",
      "it_exports",
      "iti_density",
      "sfurti_clusters",
      "tourism_visits",
      "re_capacity_gw",
      "water_stress",
      "cold_deficit",
      "connectivity_2030",
    ];
    expect(ALL_SHADING_LENSES).toHaveLength(modes.length);
    for (const mode of modes) {
      const item = SHADING_BY_ID.get(mode);
      expect(item).toBeDefined();
      expect(item?.light).toHaveLength(4);
      expect(item?.dark).toHaveLength(4);
      if (item) expect(rampCss(item, "light")).toHaveLength(4);
    }
  });

  it("maps numeric values to the same ramp the legend draws", () => {
    const gdp = SHADING_BY_ID.get("gdp_share");
    expect(gdp).toBeDefined();
    if (!gdp) return;
    expect(rampColorForValue(gdp, 13.7, "light")).toEqual(gdp.light[3]);
    expect(rampColorForValue(gdp, 9, "light")).toEqual(gdp.light[2]);
    expect(rampColorForValue(gdp, 6, "light")).toEqual(gdp.light[1]);
    expect(rampColorForValue(gdp, 2, "light")).toEqual(gdp.light[0]);
    expect(rampColorForValue(gdp, 13.7, "dark")).toEqual(gdp.dark[3]);
    const categorical = SHADING_BY_ID.get("value_engine");
    expect(categorical ? rampColorForValue(categorical, 10, "light") : null).toBeNull();
  });
});
