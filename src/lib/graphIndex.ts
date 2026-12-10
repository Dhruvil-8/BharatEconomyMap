import { INFRA_CORRIDORS } from "@/data/corridors";
import { EVIDENCE_RECORDS } from "@/data/evidence";
import { ECONOMIC_FLOWS } from "@/data/flows";
import { ECONOMIC_NODES } from "@/data/nodes";
import { FLOW_OBSERVATIONS } from "@/data/observations";
import { RESOURCE_BELTS } from "@/data/resourceBelts";
import { stateMacroByCode } from "@/data/stateMacroMetrics";
import { getStateProfile, STATE_PROFILES } from "@/data/states";
import { TOURISM_SITES } from "@/data/tourism";
import type {
  EconomicFlow,
  EconomicNode,
  EvidenceRecord,
  FlowObservation,
  InfraCorridor,
  ResourceBelt,
  StateMacroProfile,
  StateProfile,
  TourismSite,
} from "@/lib/schemas";

export const nodeById = new Map<string, EconomicNode>(ECONOMIC_NODES.map((n) => [n.id, n]));
export const tourismById = new Map<string, TourismSite>(TOURISM_SITES.map((t) => [t.id, t]));
export const corridorById = new Map<string, InfraCorridor>(INFRA_CORRIDORS.map((c) => [c.id, c]));
export const beltById = new Map<string, ResourceBelt>(RESOURCE_BELTS.map((b) => [b.id, b]));
export const evidenceById = new Map<string, EvidenceRecord>(EVIDENCE_RECORDS.map((e) => [e.id, e]));
export const flowObsByFlowId = new Map<string, FlowObservation[]>(
  ECONOMIC_FLOWS.map((f) => [f.id, []]),
);
for (const fo of FLOW_OBSERVATIONS) {
  flowObsByFlowId.get(fo.economicFlowId)?.push(fo);
}

export function getComparableMatrixRows() {
  return [
    { key: "state_gsdp_share", label: "Nominal GSDP Share (FY25 est.)" },
    { key: "state_credit_cdr", label: "Bank Credit-to-Deposit Ratio (Mar 2025)" },
    { key: "state_merch_export_share", label: "Merchandise Exports Share" },
    { key: "state_iti_count", label: "MSDE Sanctioned ITIs" },
    { key: "state_iti_seats", label: "ITI Craftsman Training Seats" },
    { key: "state_sfurti_clusters", label: "MSME SFURTI Functional Clusters" },
    { key: "state_sfurti_artisans", label: "SFURTI Verified Artisans" },
    { key: "gateway_cargo_mmt", label: "Major Port Gateway Throughput" },
  ];
}

export const incomingFlowsByNode = new Map<string, EconomicFlow[]>();
export const outgoingFlowsByNode = new Map<string, EconomicFlow[]>();
export const corridorsByNode = new Map<string, InfraCorridor[]>();
export const beltsByNode = new Map<string, ResourceBelt[]>();
export const nodesByStateCode = new Map<string, EconomicNode[]>();

for (const node of ECONOMIC_NODES) {
  incomingFlowsByNode.set(node.id, []);
  outgoingFlowsByNode.set(node.id, []);
  corridorsByNode.set(node.id, []);
  beltsByNode.set(node.id, []);
  const arr = nodesByStateCode.get(node.stateCode) ?? [];
  arr.push(node);
  nodesByStateCode.set(node.stateCode, arr);
}

for (const flow of ECONOMIC_FLOWS) {
  outgoingFlowsByNode.get(flow.sourceId)?.push(flow);
  incomingFlowsByNode.get(flow.targetId)?.push(flow);
}

for (const corridor of INFRA_CORRIDORS) {
  for (const nodeId of corridor.linkedNodeIds) {
    corridorsByNode.get(nodeId)?.push(corridor);
  }
}

for (const belt of RESOURCE_BELTS) {
  for (const nodeId of belt.linkedNodeIds) {
    beltsByNode.get(nodeId)?.push(belt);
  }
}

export type SelectedEntity =
  | { kind: "node"; id: string }
  | { kind: "corridor"; id: string }
  | { kind: "belt"; id: string }
  | { kind: "tourism"; id: string }
  | { kind: "state"; id: string; name?: string };

export interface StateInsights {
  profile: StateProfile;
  macroProfile?: StateMacroProfile;
  nodes: EconomicNode[];
  corridors: InfraCorridor[];
  belts: ResourceBelt[];
  flows: EconomicFlow[];
}

export function getStateInsights(stateCode: string, fallbackName = stateCode): StateInsights {
  const profile = getStateProfile(stateCode, fallbackName);
  const macroProfile = stateMacroByCode.get(stateCode);
  const nodes = nodesByStateCode.get(stateCode) ?? [];
  const nodeIdSet = new Set(nodes.map((n) => n.id));

  const corrSet = new Map<string, InfraCorridor>();
  for (const n of nodes) {
    for (const c of corridorsByNode.get(n.id) ?? []) {
      corrSet.set(c.id, c);
    }
  }

  const belts = RESOURCE_BELTS.filter(
    (b) =>
      b.states.some((st) => st.toLowerCase() === profile.name.toLowerCase()) ||
      b.linkedNodeIds.some((nid) => nodeIdSet.has(nid)),
  );

  const flows = ECONOMIC_FLOWS.filter(
    (f) => nodeIdSet.has(f.sourceId) || nodeIdSet.has(f.targetId),
  );

  return {
    profile,
    macroProfile,
    nodes,
    corridors: [...corrSet.values()],
    belts,
    flows,
  };
}

export function getConnectedHighlights(selected: SelectedEntity | null) {
  const nodeIds = new Set<string>();
  const flowIds = new Set<string>();
  const corridorIds = new Set<string>();
  const beltIds = new Set<string>();

  if (!selected) {
    return { nodeIds, flowIds, corridorIds, beltIds };
  }

  if (selected.kind === "node") {
    nodeIds.add(selected.id);
    const inc = incomingFlowsByNode.get(selected.id) ?? [];
    const out = outgoingFlowsByNode.get(selected.id) ?? [];
    for (const f of [...inc, ...out]) {
      flowIds.add(f.id);
      nodeIds.add(f.sourceId);
      nodeIds.add(f.targetId);
      if (f.viaCorridorId) corridorIds.add(f.viaCorridorId);
    }
    for (const c of corridorsByNode.get(selected.id) ?? []) {
      corridorIds.add(c.id);
    }
    for (const b of beltsByNode.get(selected.id) ?? []) {
      beltIds.add(b.id);
    }
  } else if (selected.kind === "corridor") {
    corridorIds.add(selected.id);
    const corr = corridorById.get(selected.id);
    if (corr) {
      for (const nid of corr.linkedNodeIds) nodeIds.add(nid);
    }
    for (const f of ECONOMIC_FLOWS) {
      if (f.viaCorridorId === selected.id) flowIds.add(f.id);
    }
  } else if (selected.kind === "belt") {
    beltIds.add(selected.id);
    const belt = beltById.get(selected.id);
    if (belt) {
      for (const nid of belt.linkedNodeIds) {
        nodeIds.add(nid);
        for (const f of [
          ...(incomingFlowsByNode.get(nid) ?? []),
          ...(outgoingFlowsByNode.get(nid) ?? []),
        ]) {
          if (belt.linkedNodeIds.includes(f.sourceId) || belt.linkedNodeIds.includes(f.targetId)) {
            flowIds.add(f.id);
          }
        }
      }
    }
  } else if (selected.kind === "state") {
    const stateNodes = nodesByStateCode.get(selected.id) ?? [];
    for (const n of stateNodes) {
      nodeIds.add(n.id);
      for (const f of [
        ...(incomingFlowsByNode.get(n.id) ?? []),
        ...(outgoingFlowsByNode.get(n.id) ?? []),
      ]) {
        flowIds.add(f.id);
      }
      for (const c of corridorsByNode.get(n.id) ?? []) {
        corridorIds.add(c.id);
      }
      for (const b of beltsByNode.get(n.id) ?? []) {
        beltIds.add(b.id);
      }
    }
  }

  return { nodeIds, flowIds, corridorIds, beltIds };
}

export interface SearchCandidate {
  kind: SelectedEntity["kind"];
  id: string;
  title: string;
  subtitle: string;
  keywords: string;
  lat?: number;
  lng?: number;
}

export const SEARCH_INDEX: SearchCandidate[] = [
  ...Object.values(STATE_PROFILES).map((st) => {
    const firstNode = (nodesByStateCode.get(st.code) ?? [])[0];
    return {
      kind: "state" as const,
      id: st.code,
      title: st.name,
      subtitle: `State Profile · ${st.economicRole}`,
      keywords:
        `${st.name} ${st.code} ${st.economicRole} ${st.topSectors.join(" ")} ${st.anchorCompanies.join(" ")} ${st.topInstitutions.join(" ")}`.toLowerCase(),
      lat: firstNode?.lat,
      lng: firstNode?.lng,
    };
  }),
  ...ECONOMIC_NODES.map((n) => ({
    kind: "node" as const,
    id: n.id,
    title: n.name,
    subtitle: `${n.regionLabel} · ${n.pillar.replace("_", " ")}`,
    keywords:
      `${n.name} ${n.regionLabel} ${n.stateCode} ${n.sector} ${n.specializations.join(" ")} ${(n.anchorOrganizations ?? []).join(" ")}`.toLowerCase(),
    lat: n.lat,
    lng: n.lng,
  })),
  ...INFRA_CORRIDORS.map((c) => {
    const mid = c.coordinates[Math.floor(c.coordinates.length / 2)];
    return {
      kind: "corridor" as const,
      id: c.id,
      title: c.name,
      subtitle: `${c.infraType.replace(/_/g, " ")} · ${c.status.replace(/_/g, " ")}`,
      keywords: `${c.name} ${c.infraType} ${c.era} ${c.summary}`.toLowerCase(),
      lng: mid?.[0],
      lat: mid?.[1],
    };
  }),
  ...RESOURCE_BELTS.map((b) => {
    const ring = b.coordinates[0] ?? [];
    const avgLng = ring.reduce((acc, pt) => acc + pt[0], 0) / Math.max(1, ring.length);
    const avgLat = ring.reduce((acc, pt) => acc + pt[1], 0) / Math.max(1, ring.length);
    return {
      kind: "belt" as const,
      id: b.id,
      title: b.name,
      subtitle: `${b.states.join(", ")} · ${b.commodities.slice(0, 2).join(", ")}`,
      keywords: `${b.name} ${b.commodities.join(" ")} ${b.states.join(" ")}`.toLowerCase(),
      lng: avgLng,
      lat: avgLat,
    };
  }),
  ...TOURISM_SITES.map((t) => ({
    kind: "tourism" as const,
    id: t.id,
    title: t.name,
    subtitle: `${t.circuitTag} · ${t.stateName}`,
    keywords:
      `${t.name} ${t.circuitTag} ${t.category.replace(/_/g, " ")} ${t.stateName} ${t.districtOrRegion} ${t.scriptureRef ?? ""}`.toLowerCase(),
    lng: t.lng,
    lat: t.lat,
  })),
];

/** Compute a deterministic headline insight directly from the curated graph. */
export function computeHeadlineFinding() {
  const talentLinks = ECONOMIC_FLOWS.filter((f) => f.flowType === "talent_to_cluster");
  const topTechHub = ECONOMIC_NODES.find((n) => n.id === "ind_bengaluru_tech_aero");
  const inboundCount = topTechHub ? (incomingFlowsByNode.get(topTechHub.id)?.length ?? 0) : 0;
  const pipelineCount =
    ECONOMIC_NODES.filter((n) => n.status !== "operational").length +
    INFRA_CORRIDORS.filter((c) => c.status !== "operational").length;

  return {
    headline: "India's economy moves across interlocked resource, talent, and freight spines.",
    detail: `Mapping ${ECONOMIC_NODES.length} industrial, university, and gateway hubs, ${ECONOMIC_FLOWS.length} macro corridors (${talentLinks.length} campus-to-cluster talent pipelines, ${inboundCount} feeding Bengaluru), and ${pipelineCount} 2026–2030 infrastructure catalysts.`,
  };
}
