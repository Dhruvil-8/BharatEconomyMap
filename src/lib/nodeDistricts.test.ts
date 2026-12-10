import { describe, expect, it } from "vitest";
import { NODE_DISTRICTS } from "@/data/nodeDistricts";
import { ECONOMIC_NODES } from "@/data/nodes";

describe("NWIC node-to-district assignments", () => {
  it("covers every economic node exactly once", () => {
    expect(Object.keys(NODE_DISTRICTS).length).toBe(ECONOMIC_NODES.length);
    for (const node of ECONOMIC_NODES) {
      expect(NODE_DISTRICTS[node.id]).toBeDefined();
    }
  });

  it("assigns known hubs to their expected districts", () => {
    expect(NODE_DISTRICTS["ind_pune_chakan_auto"]).toMatchObject({
      district: "Pune",
      stateCode: "MH",
      approximate: false,
    });
    expect(NODE_DISTRICTS["edu_iit_madras"]).toMatchObject({
      district: "Chennai",
      stateCode: "TN",
      approximate: false,
    });
    expect(NODE_DISTRICTS["port_jnpt"]?.district).toBe("Raigad");
  });

  it("never assigns a node to a district in a different state", () => {
    for (const node of ECONOMIC_NODES) {
      expect(NODE_DISTRICTS[node.id]?.stateCode).toBe(node.stateCode);
    }
  });

  it("keeps approximate (coastal tolerance) assignments rare", () => {
    const approximate = Object.values(NODE_DISTRICTS).filter((a) => a.approximate);
    expect(approximate.length).toBeGreaterThan(0);
    expect(approximate.length).toBeLessThanOrEqual(5);
  });
});
