import { statSync } from "node:fs";
import { CORRIDOR_BRIEFS } from "../src/data/briefs";
import { INFRA_CORRIDORS } from "../src/data/corridors";
import { EVIDENCE_RECORDS } from "../src/data/evidence";
import { ECONOMIC_FLOWS } from "../src/data/flows";
import { INDICATOR_OBSERVATIONS, INDICATORS } from "../src/data/indicators";
import { ECONOMIC_NODES } from "../src/data/nodes";
import { FLOW_OBSERVATIONS, METRIC_OBSERVATIONS } from "../src/data/observations";
import { RESOURCE_BELTS } from "../src/data/resourceBelts";
import { MAJOR_RIVERS } from "../src/data/rivers";
import { DATASET_RELEASE, SOURCES } from "../src/data/sources";
import { STATE_MACRO_PROFILES } from "../src/data/stateMacroMetrics";
import { STATE_PROFILES } from "../src/data/states";
import { STORIES } from "../src/data/stories";
import { TOURISM_SITES } from "../src/data/tourism";
import {
  CorridorBriefSchema,
  EconomicFlowSchema,
  EconomicNodeSchema,
  EvidenceRecordSchema,
  FlowObservationSchema,
  InfraCorridorSchema,
  MetricObservationSchema,
  ResourceBeltSchema,
  RiverLineSchema,
  SourceRecordSchema,
  StateMacroProfileSchema,
  StateProfileSchema,
  StoryConfigSchema,
  TourismSiteSchema,
} from "../src/lib/schemas";

const errors: string[] = [];
const CURRENT_RELEASE_YEAR = Number(DATASET_RELEASE.lastVerifiedAt.slice(0, 4));
const CURRENT_RELEASE_DATE = DATASET_RELEASE.lastVerifiedAt;

// 1. Validate Sources
for (const [key, src] of Object.entries(SOURCES)) {
  const res = SourceRecordSchema.safeParse(src);
  if (!res.success) {
    errors.push(`Source "${key}" invalid: ${res.error.message}`);
  }
  if (key !== src.id) {
    errors.push(`Source key "${key}" does not match id "${src.id}"`);
  }
  if (src.asOfYear && src.asOfYear > CURRENT_RELEASE_YEAR) {
    errors.push(`Source "${key}" has future asOfYear ${src.asOfYear} (> ${CURRENT_RELEASE_YEAR})`);
  }
}

function checkSources(label: string, sourceIds: string[]) {
  for (const id of sourceIds) {
    if (!SOURCES[id]) {
      errors.push(`${label} references missing sourceId "${id}"`);
    }
  }
}

// 2. Validate Nodes
const nodeIds = new Set<string>();
for (const node of ECONOMIC_NODES) {
  const res = EconomicNodeSchema.safeParse(node);
  if (!res.success) {
    errors.push(`Node "${node.id}" invalid: ${res.error.message}`);
  }
  if (nodeIds.has(node.id)) {
    errors.push(`Duplicate node id "${node.id}"`);
  }
  nodeIds.add(node.id);
  checkSources(`Node "${node.id}"`, node.provenance.sourceIds);
}

// 3. Validate Corridors
const corridorIds = new Set<string>();
for (const corr of INFRA_CORRIDORS) {
  const res = InfraCorridorSchema.safeParse(corr);
  if (!res.success) {
    errors.push(`Corridor "${corr.id}" invalid: ${res.error.message}`);
  }
  if (corridorIds.has(corr.id)) {
    errors.push(`Duplicate corridor id "${corr.id}"`);
  }
  corridorIds.add(corr.id);
  checkSources(`Corridor "${corr.id}"`, corr.provenance.sourceIds);
  for (const nid of corr.linkedNodeIds) {
    if (!nodeIds.has(nid)) {
      errors.push(`Corridor "${corr.id}" references missing nodeId "${nid}"`);
    }
  }
}

// 4. Validate Evidence Records (before Flows, Observations, and Briefs reference them)
const evidenceMap = new Map<string, (typeof EVIDENCE_RECORDS)[number]>();
for (const ev of EVIDENCE_RECORDS) {
  const res = EvidenceRecordSchema.safeParse(ev);
  if (!res.success) {
    errors.push(`EvidenceRecord "${ev.id}" invalid: ${res.error.message}`);
  }
  if (evidenceMap.has(ev.id)) {
    errors.push(`Duplicate evidenceId "${ev.id}"`);
  }
  evidenceMap.set(ev.id, ev);
  checkSources(`EvidenceRecord "${ev.id}"`, ev.sourceIds);
  if (ev.lastVerifiedAt > CURRENT_RELEASE_DATE) {
    errors.push(
      `EvidenceRecord "${ev.id}" lastVerifiedAt "${ev.lastVerifiedAt}" is in the future (> ${CURRENT_RELEASE_DATE})`,
    );
  }
  if (ev.status === "modeled" && (!ev.caveat?.trim() || !ev.methodology.trim())) {
    errors.push(`Modeled EvidenceRecord "${ev.id}" requires explicit methodology and caveat`);
  }
  if (ev.status === "observed" || ev.status === "estimated") {
    for (const field of [ev.periodStart, ev.periodEnd, ev.publishedAt]) {
      if (!field) continue;
      const yearMatch = field.match(/^(\d{4})/);
      if (yearMatch && Number(yearMatch[1]) > CURRENT_RELEASE_YEAR) {
        errors.push(
          `EvidenceRecord "${ev.id}" has future ${ev.status} period "${field}" (> ${CURRENT_RELEASE_YEAR})`,
        );
      }
    }
  }
}

function checkEvidenceIds(label: string, ids: string[]) {
  for (const id of ids) {
    if (!evidenceMap.has(id)) {
      errors.push(`${label} references unknown evidenceId "${id}"`);
    }
  }
}

// 5. Validate Flows
const flowIds = new Set<string>();
for (const flow of ECONOMIC_FLOWS) {
  const res = EconomicFlowSchema.safeParse(flow);
  if (!res.success) {
    errors.push(`Flow "${flow.id}" invalid: ${res.error.message}`);
  }
  if (flowIds.has(flow.id)) {
    errors.push(`Duplicate flow id "${flow.id}"`);
  }
  flowIds.add(flow.id);
  if (!nodeIds.has(flow.sourceId)) {
    errors.push(`Flow "${flow.id}" sourceId "${flow.sourceId}" missing`);
  }
  if (!nodeIds.has(flow.targetId)) {
    errors.push(`Flow "${flow.id}" targetId "${flow.targetId}" missing`);
  }
  if (flow.viaCorridorId && !corridorIds.has(flow.viaCorridorId)) {
    errors.push(`Flow "${flow.id}" viaCorridorId "${flow.viaCorridorId}" missing`);
  }
  checkSources(`Flow "${flow.id}"`, flow.provenance.sourceIds);
  if (flow.evidenceIds) {
    checkEvidenceIds(`Flow "${flow.id}"`, flow.evidenceIds);
  }
}

// 6. Validate Resource & Tourism Belts
const beltIds = new Set<string>();
for (const belt of RESOURCE_BELTS) {
  const res = ResourceBeltSchema.safeParse(belt);
  if (!res.success) {
    errors.push(`ResourceBelt "${belt.id}" invalid: ${res.error.message}`);
  }
  if (beltIds.has(belt.id)) {
    errors.push(`Duplicate belt id "${belt.id}"`);
  }
  beltIds.add(belt.id);
  checkSources(`ResourceBelt "${belt.id}"`, belt.provenance.sourceIds);
  for (const nid of belt.linkedNodeIds) {
    if (!nodeIds.has(nid)) {
      errors.push(`ResourceBelt "${belt.id}" references missing nodeId "${nid}"`);
    }
  }
}

// 7. Validate Corridor Briefs (validate before observations so brief subjectIds resolve)
const briefIds = new Set<string>();
for (const brief of CORRIDOR_BRIEFS) {
  const res = CorridorBriefSchema.safeParse(brief);
  if (!res.success) {
    errors.push(`CorridorBrief "${brief.id}" invalid: ${res.error.message}`);
  }
  if (briefIds.has(brief.id)) {
    errors.push(`Duplicate brief id "${brief.id}"`);
  }
  briefIds.add(brief.id);
  if (brief.lastVerifiedAt > CURRENT_RELEASE_DATE) {
    errors.push(`CorridorBrief "${brief.id}" lastVerifiedAt is in the future`);
  }
  for (const nid of [...brief.primaryNodeIds, ...brief.gatewayNodeIds]) {
    if (!nodeIds.has(nid)) {
      errors.push(`CorridorBrief "${brief.id}" references missing nodeId "${nid}"`);
    }
  }
  for (const cid of brief.corridorIds) {
    if (!corridorIds.has(cid)) {
      errors.push(`CorridorBrief "${brief.id}" references missing corridorId "${cid}"`);
    }
  }
  for (const code of brief.stateCodes) {
    if (!STATE_PROFILES[code]) {
      errors.push(`CorridorBrief "${brief.id}" references unknown stateCode "${code}"`);
    }
  }
  checkEvidenceIds(`CorridorBrief "${brief.id}"`, brief.evidenceIds);
  checkEvidenceIds(`CorridorBrief "${brief.id}".takeaway`, brief.takeaway.evidenceIds);
  for (const ch of [...brief.whatChanged.since2020, ...brief.whatChanged.through2030]) {
    checkEvidenceIds(`CorridorBrief "${brief.id}" change "${ch.label}"`, [ch.evidenceId]);
  }
}

// 8. Validate Metric & Flow Observations
const metricObsIds = new Set<string>();
for (const obs of METRIC_OBSERVATIONS) {
  const res = MetricObservationSchema.safeParse(obs);
  if (!res.success) {
    errors.push(`MetricObservation "${obs.id}" invalid: ${res.error.message}`);
  }
  if (metricObsIds.has(obs.id)) {
    errors.push(`Duplicate MetricObservation id "${obs.id}"`);
  }
  metricObsIds.add(obs.id);
  checkEvidenceIds(`MetricObservation "${obs.id}"`, [obs.evidenceId]);
  if (obs.subjectType === "node" && !nodeIds.has(obs.subjectId)) {
    errors.push(`MetricObservation "${obs.id}" unknown node "${obs.subjectId}"`);
  } else if (obs.subjectType === "corridor" && !corridorIds.has(obs.subjectId)) {
    errors.push(`MetricObservation "${obs.id}" unknown corridor "${obs.subjectId}"`);
  } else if (obs.subjectType === "state" && !STATE_PROFILES[obs.subjectId]) {
    errors.push(`MetricObservation "${obs.id}" unknown state "${obs.subjectId}"`);
  } else if (obs.subjectType === "brief" && !briefIds.has(obs.subjectId)) {
    errors.push(`MetricObservation "${obs.id}" unknown brief "${obs.subjectId}"`);
  }
  if (obs.status === "observed" || obs.status === "estimated") {
    if (!Number.isFinite(obs.value) || !obs.unit.trim() || !obs.period.trim()) {
      errors.push(
        `Observed/estimated MetricObservation "${obs.id}" must include finite value, unit, and period`,
      );
    }
    const yr = obs.period.match(/\b(20\d{2})\b/);
    if (yr && Number(yr[1]) > CURRENT_RELEASE_YEAR) {
      errors.push(
        `Observed/estimated MetricObservation "${obs.id}" has future year in period "${obs.period}"`,
      );
    }
  }
}

const flowObsIds = new Set<string>();
for (const fobs of FLOW_OBSERVATIONS) {
  const res = FlowObservationSchema.safeParse(fobs);
  if (!res.success) {
    errors.push(`FlowObservation "${fobs.id}" invalid: ${res.error.message}`);
  }
  if (flowObsIds.has(fobs.id)) {
    errors.push(`Duplicate FlowObservation id "${fobs.id}"`);
  }
  flowObsIds.add(fobs.id);
  if (!flowIds.has(fobs.economicFlowId)) {
    errors.push(`FlowObservation "${fobs.id}" unknown economicFlowId "${fobs.economicFlowId}"`);
  }
  checkEvidenceIds(`FlowObservation "${fobs.id}"`, [fobs.evidenceId]);
  const ev = evidenceMap.get(fobs.evidenceId);
  if (fobs.status === "modeled") {
    if (!fobs.caveat?.trim() || !ev?.methodology.trim()) {
      errors.push(
        `Modeled FlowObservation "${fobs.id}" must specify a caveat and linked evidence methodology`,
      );
    }
  }
  if ((fobs.status === "observed" || fobs.status === "estimated") && fobs.value !== undefined) {
    if (!fobs.unit?.trim() || !fobs.period?.trim()) {
      errors.push(
        `Numeric observed/estimated FlowObservation "${fobs.id}" must include unit and period`,
      );
    }
  }
}

// 9. Validate Stories
for (const story of STORIES) {
  const res = StoryConfigSchema.safeParse(story);
  if (!res.success) {
    errors.push(`Story "${story.id}" invalid: ${res.error.message}`);
  }
  for (const ch of story.chapters) {
    checkSources(`Story "${story.id}/${ch.id}"`, ch.sourceIds);
    if (ch.briefId && !briefIds.has(ch.briefId)) {
      errors.push(`Story "${story.id}/${ch.id}" references unknown briefId "${ch.briefId}"`);
    }
    for (const nid of ch.highlightNodeIds) {
      if (!nodeIds.has(nid)) {
        errors.push(`Story "${story.id}/${ch.id}" references missing nodeId "${nid}"`);
      }
    }
    for (const fid of ch.highlightFlowIds) {
      if (!flowIds.has(fid)) {
        errors.push(`Story "${story.id}/${ch.id}" references missing flowId "${fid}"`);
      }
    }
    for (const cid of ch.highlightCorridorIds) {
      if (!corridorIds.has(cid)) {
        errors.push(`Story "${story.id}/${ch.id}" references missing corridorId "${cid}"`);
      }
    }
  }
}

// 10. Validate State Profiles
for (const [code, profile] of Object.entries(STATE_PROFILES)) {
  const res = StateProfileSchema.safeParse(profile);
  if (!res.success) {
    errors.push(`StateProfile "${code}" invalid: ${res.error.message}`);
  }
  checkSources(`StateProfile "${code}"`, profile.provenance.sourceIds);
}

// 10b. Validate Tourism Sites
for (const site of TOURISM_SITES) {
  const res = TourismSiteSchema.safeParse(site);
  if (!res.success) {
    errors.push(`TourismSite "${site.id}" invalid: ${res.error.message}`);
  }
}

// 10c. Validate state macro indicators (previously unvalidated numeric panel)
const macroCodes = new Set<string>();
for (const profile of STATE_MACRO_PROFILES) {
  const res = StateMacroProfileSchema.safeParse(profile);
  if (!res.success) {
    errors.push(`StateMacroProfile "${profile.state_code}" invalid: ${res.error.message}`);
  }
  if (macroCodes.has(profile.state_code)) {
    errors.push(`Duplicate StateMacroProfile code "${profile.state_code}"`);
  }
  macroCodes.add(profile.state_code);
  if (!STATE_PROFILES[profile.state_code]) {
    errors.push(`StateMacroProfile "${profile.state_code}" has no StateProfile`);
  }
}
for (const code of Object.keys(STATE_PROFILES)) {
  if (!macroCodes.has(code)) errors.push(`StateProfile "${code}" has no StateMacroProfile`);
}

// 10d. Validate rivers
const riverIds = new Set<string>();
for (const river of MAJOR_RIVERS) {
  const res = RiverLineSchema.safeParse(river);
  if (!res.success) {
    errors.push(`River "${river.id}" invalid: ${res.error.message}`);
  }
  if (riverIds.has(river.id)) errors.push(`Duplicate river id "${river.id}"`);
  riverIds.add(river.id);
  for (const [lng, lat] of river.coordinates) {
    if (lng < 67 || lng > 98 || lat < 6 || lat > 38) {
      errors.push(`River "${river.id}" has out-of-India coordinate [${lng}, ${lat}]`);
    }
  }
}

// 10e. Validate the analytical indicator registry
const metricIds = new Set(INDICATORS.map((i) => i.id));
for (const indicator of INDICATORS) {
  checkSources(`Indicator "${indicator.id}"`, [indicator.sourceId]);
  if (indicator.id.length === 0) errors.push("Indicator ids must not be empty");
}
for (const observation of INDICATOR_OBSERVATIONS) {
  if (!metricIds.has(observation.metricId)) {
    errors.push(`IndicatorObservation references unknown metric "${observation.metricId}"`);
  }
  if (!macroCodes.has(observation.geographyId)) {
    errors.push(`IndicatorObservation references unknown state "${observation.geographyId}"`);
  }
  if (!Number.isFinite(observation.value)) {
    errors.push(
      `IndicatorObservation "${observation.geographyId}/${observation.metricId}" is non-finite`,
    );
  }
  if (!SOURCES[observation.sourceId]) {
    errors.push(
      `IndicatorObservation "${observation.geographyId}/${observation.metricId}" has missing source`,
    );
  }
}

// 11. Enforce geometry size budget (< 2 MB per file)
const MAX_BYTES = 2 * 1024 * 1024;
for (const geoPath of [
  "public/data/india-states.topo.json",
  "public/data/south-asia-backdrop.topo.json",
]) {
  const bytes = statSync(geoPath).size;
  if (bytes > MAX_BYTES) {
    errors.push(`${geoPath} exceeds 2 MB browser budget (${bytes} bytes)`);
  }
}

if (errors.length > 0) {
  console.error(`Data validation failed:\n${errors.map((e) => ` - ${e}`).join("\n")}`);
  process.exit(1);
}

console.log(
  `Validation passed (${DATASET_RELEASE.version}): ${ECONOMIC_NODES.length} nodes, ${ECONOMIC_FLOWS.length} flows, ${INFRA_CORRIDORS.length} corridors, ${RESOURCE_BELTS.length} resource/tourism belts, ${Object.keys(STATE_PROFILES).length} state profiles, ${MAJOR_RIVERS.length} rivers, ${STORIES.length} stories, ${Object.keys(SOURCES).length} sources, ${EVIDENCE_RECORDS.length} evidence records, ${METRIC_OBSERVATIONS.length} metrics, ${FLOW_OBSERVATIONS.length} flow observations, ${CORRIDOR_BRIEFS.length} corridor briefs.`,
);
