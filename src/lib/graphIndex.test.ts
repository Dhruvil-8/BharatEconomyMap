import { describe, expect, it } from "vitest";
import { INFRA_CORRIDORS } from "@/data/corridors";
import { EVIDENCE_RECORDS } from "@/data/evidence";
import { ECONOMIC_FLOWS } from "@/data/flows";
import { ECONOMIC_NODES } from "@/data/nodes";
import { FLOW_OBSERVATIONS, METRIC_OBSERVATIONS } from "@/data/observations";
import { RESOURCE_BELTS } from "@/data/resourceBelts";
import { STORIES } from "@/data/stories";
import {
  computeHeadlineFinding,
  corridorsByNode,
  getComparableMatrixRows,
  getConnectedHighlights,
  getStateInsights,
  incomingFlowsByNode,
  nodeById,
  outgoingFlowsByNode,
  SEARCH_INDEX,
} from "@/lib/graphIndex";
import { EvidenceRecordSchema, MetricObservationSchema } from "@/lib/schemas";
import { layersForLens, useAtlasStore } from "@/lib/store";

describe("India Spatial Flow Atlas graph integrity", () => {
  it("indexes all 23 IITs, 21 IIMs, expanded nodes, flows, corridors, and belts consistently", () => {
    const iits = ECONOMIC_NODES.filter((n) => n.pillar === "education" && /\bIIT\b/.test(n.name));
    const iims = ECONOMIC_NODES.filter((n) => n.pillar === "education" && /\bIIM\b/.test(n.name));
    expect(iits.length).toBe(23);
    expect(iims.length).toBe(21);
    expect(ECONOMIC_NODES.length).toBeGreaterThanOrEqual(95);
    expect(ECONOMIC_FLOWS.length).toBeGreaterThanOrEqual(48);
    expect(INFRA_CORRIDORS.length).toBeGreaterThanOrEqual(12);
    expect(RESOURCE_BELTS.length).toBeGreaterThanOrEqual(8);
    expect(STORIES.length).toBe(5);
    expect(EVIDENCE_RECORDS.length).toBeGreaterThan(12);
    expect(METRIC_OBSERVATIONS.length).toBeGreaterThan(15);
    expect(FLOW_OBSERVATIONS.length).toBeGreaterThan(5);
    expect(nodeById.size).toBe(ECONOMIC_NODES.length);
  });

  it("computes connected spotlight sets and full state profiles", () => {
    const blrHighlight = getConnectedHighlights({ kind: "node", id: "ind_bengaluru_tech_aero" });
    expect(blrHighlight.nodeIds.has("edu_iisc_bengaluru")).toBe(true);
    expect(blrHighlight.nodeIds.has("edu_bits_pilani")).toBe(true);
    expect(blrHighlight.flowIds.has("flow_iisc_to_bengaluru")).toBe(true);
    expect(blrHighlight.corridorIds.has("corr_cbic_southern")).toBe(true);

    const tnState = getStateInsights("TN", "Tamil Nadu");
    expect(tnState.profile.anchorCompanies.length).toBeGreaterThan(3);
    expect(tnState.profile.topInstitutions.some((i) => i.includes("IIT Madras"))).toBe(true);
    expect(tnState.nodes.length).toBeGreaterThanOrEqual(5);

    const inc = incomingFlowsByNode.get("ind_bengaluru_tech_aero") ?? [];
    const out = outgoingFlowsByNode.get("ind_bengaluru_tech_aero") ?? [];
    expect(inc.length).toBeGreaterThan(4);
    expect(out.length).toBeGreaterThan(0);
    expect((corridorsByNode.get("city_delhi_ncr") ?? []).length).toBeGreaterThanOrEqual(4);
  });

  it("searches across states, anchor companies, institutes, ports, and crops", () => {
    const foxconnMatches = SEARCH_INDEX.filter((item) => item.keywords.includes("foxconn"));
    const bitsMatches = SEARCH_INDEX.filter((item) => item.keywords.includes("pilani"));
    const stateMatches = SEARCH_INDEX.filter((item) => item.kind === "state" && item.id === "MH");
    expect(foxconnMatches.length).toBeGreaterThan(0);
    expect(bitsMatches.length).toBeGreaterThan(0);
    expect(stateMatches.length).toBe(1);
  });

  it("configures lens presets cleanly and computes a deterministic headline insight", () => {
    const eduLayers = layersForLens("education_talent");
    expect(eduLayers.educationInstitutes).toBe(true);
    expect(eduLayers.flowTalentToCluster).toBe(true);
    expect(eduLayers.resourceBelts).toBe(false);

    const finding = computeHeadlineFinding();
    expect(finding.headline.length).toBeGreaterThan(15);
    expect(finding.detail).toContain(String(ECONOMIC_NODES.length));

    for (const code of ["CG", "MP", "GA", "JK", "ML", "BR", "UP", "GJ", "TN", "MH"]) {
      const insights = getStateInsights(code, code);
      expect(insights.flows.length).toBeGreaterThan(0);
    }

    // National default zoom (Tier 1) must cover South and Central hubs cleanly without empty pockets
    for (const stateCode of ["MP", "AP", "KA", "TN", "KL"]) {
      const tier1 = ECONOMIC_NODES.filter((n) => n.stateCode === stateCode && n.zoomTier === 1);
      expect(tier1.length).toBeGreaterThan(0);
    }
    expect(nodeById.get("ind_ballari_vijayanagar_steel")?.zoomTier).toBe(1);
    expect(nodeById.get("port_mangalore")?.zoomTier).toBe(1);
    expect(nodeById.get("port_tuticorin")?.zoomTier).toBe(1);
    expect(getStateInsights("AP", "Andhra Pradesh").profile.creditDepositRatioPct).toBe(151.1);
    expect(getStateInsights("JH", "Jharkhand").profile.creditDepositRatioPct).toBe(39.3);
    expect(getStateInsights("MP", "Madhya Pradesh").profile.topCropsLabel).toContain("Pulses");
  });

  it("exposes comparable rows, enforces provenance schemas, and normalizes field-level honesty", () => {
    expect(getComparableMatrixRows().length).toBeGreaterThanOrEqual(7);

    // Field-level honesty: every node carries an editorialNote boundary and
    // every flow carries a magnitudeStatus + methodNote after normalization.
    for (const node of ECONOMIC_NODES) {
      expect(node.editorialNote?.length).toBeGreaterThan(10);
    }
    for (const flow of ECONOMIC_FLOWS) {
      expect(flow.magnitudeStatus).toBeDefined();
      expect(flow.provenance.methodNote?.length).toBeGreaterThan(10);
      if (flow.magnitudeStatus === "observed" || flow.magnitudeStatus === "estimated") {
        expect(flow.evidenceIds?.length).toBeGreaterThan(0);
      }
    }

    const invalidDateEv = EvidenceRecordSchema.safeParse({
      id: "evid_bad",
      title: "Bad date",
      claim: "Missing ISO date",
      sourceIds: ["ipa_ports"],
      methodology: "None",
      confidence: "sourced",
      status: "observed",
      geography: "India",
      lastVerifiedAt: "2026-11",
    });
    expect(invalidDateEv.success).toBe(false);

    const missingUnitObs = MetricObservationSchema.safeParse({
      id: "obs_bad",
      subjectType: "node",
      subjectId: "port_jnpt",
      metric: "Containers",
      value: 10,
      unit: "",
      period: "2025",
      status: "observed",
      evidenceId: "evid_mh_jnpt_scale",
    });
    expect(missingUnitObs.success).toBe(false);

    useAtlasStore.getState().setStoryChapter("story_resource_to_port", 1);
    useAtlasStore.getState().setStateShading("sfurti_clusters");
    useAtlasStore.getState().resetToDefault();
    const after = useAtlasStore.getState();
    expect(after.perspective).toBe("atlas");
    expect(after.stateShading).toBe("standard");
    expect(after.compareNodeIds.length).toBe(0);

    const isolatedNodes = ECONOMIC_NODES.filter(
      (n) =>
        (incomingFlowsByNode.get(n.id)?.length ?? 0) === 0 &&
        (outgoingFlowsByNode.get(n.id)?.length ?? 0) === 0,
    );
    expect(isolatedNodes.length).toBe(0);
  });
});
