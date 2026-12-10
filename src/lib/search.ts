import type { SearchCandidate } from "@/lib/graphIndex";

/**
 * Deterministic retrieval over the static atlas index: normalized token
 * matching with city-name alias expansion and bounded typo tolerance.
 * Every match is explainable token-by-token — no embeddings, no guessing
 * beyond the curated index, and no claims beyond the indexed fields.
 */
export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const normalizeCache = new WeakMap<
  SearchCandidate,
  { titleTokens: string[]; keywordTokens: string[] }
>();

function candidateTokens(candidate: SearchCandidate) {
  let tokens = normalizeCache.get(candidate);
  if (!tokens) {
    tokens = {
      titleTokens: normalizeText(candidate.title).split(" ").filter(Boolean),
      keywordTokens: normalizeText(candidate.keywords).split(" ").filter(Boolean),
    };
    normalizeCache.set(candidate, tokens);
  }
  return tokens;
}

/** Historical / colloquial place names mapped to their modern atlas names. */
const CITY_ALIASES: Record<string, string> = {
  madras: "chennai",
  bombay: "mumbai",
  bangalore: "bengaluru",
  calcutta: "kolkata",
  poona: "pune",
  gurgaon: "gurugram",
  trivandrum: "thiruvananthapuram",
  baroda: "vadodara",
  mysore: "mysuru",
  mangalore: "mangaluru",
  cochin: "kochi",
  pondicherry: "puducherry",
  allahabad: "prayagraj",
  benaras: "varanasi",
  banaras: "varanasi",
};

/**
 * All equivalent tokens for one query token: itself, its modern alias when
 * the token is a historical name, and every historical name when the token
 * is the modern one (titles still say "IIT Madras").
 */
function aliasAlternatives(token: string): string[] {
  const group = new Set<string>([token]);
  const alias = CITY_ALIASES[token];
  if (alias) group.add(alias);
  for (const [oldName, modern] of Object.entries(CITY_ALIASES)) {
    if (modern === token) group.add(oldName);
  }
  return [...group];
}

export function expandQueryTokens(query: string): string[] {
  const raw = normalizeText(query).split(" ").filter(Boolean);
  const expanded = new Set<string>(raw);
  for (const token of raw) {
    for (const alternative of aliasAlternatives(token)) expanded.add(alternative);
  }
  return [...expanded];
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 99;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = new Array<number>(b.length + 1).fill(i);
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[b.length];
}

function fuzzyBudget(token: string): number {
  if (token.length >= 8) return 2;
  if (token.length >= 5) return 1;
  return 0;
}

/**
 * Best score for one query token against a candidate's tokens.
 * Title matches outweigh keyword-only matches; exact > prefix > fuzzy.
 */
function tokenScore(token: string, titleTokens: string[], keywordTokens: string[]): number {
  if (titleTokens.includes(token)) return 10;
  if (keywordTokens.includes(token)) return 6;

  let best = 0;
  if (token.length >= 3) {
    for (const t of titleTokens) if (t.startsWith(token)) best = Math.max(best, 4);
    for (const t of keywordTokens) if (t.startsWith(token)) best = Math.max(best, 2.5);
  }
  if (best > 0) return best;

  // Substring containment for glued queries like "jnpt" inside longer tokens.
  for (const t of titleTokens) if (t.includes(token)) best = Math.max(best, 3);
  for (const t of keywordTokens) if (t.includes(token)) best = Math.max(best, 1.5);
  if (best > 0) return best;

  const budget = fuzzyBudget(token);
  if (budget > 0) {
    for (const t of titleTokens) if (levenshtein(token, t) <= budget) return 2;
    for (const t of keywordTokens) if (levenshtein(token, t) <= budget) return 1;
  }
  return 0;
}

export interface ScoredCandidate {
  candidate: SearchCandidate;
  score: number;
}

/**
 * Rank candidates for a free-text query. All *original* query tokens must
 * match (alias expansions are alternatives for their source token), so
 * "iit madras" narrows correctly while "bangalore" still finds Bengaluru.
 */
export function searchCandidates(
  candidates: SearchCandidate[],
  query: string,
  limit = 12,
): ScoredCandidate[] {
  const originalTokens = normalizeText(query).split(" ").filter(Boolean);
  if (originalTokens.length === 0) return [];

  const scored: ScoredCandidate[] = [];
  for (const candidate of candidates) {
    const { titleTokens, keywordTokens } = candidateTokens(candidate);
    let score = 0;
    let matchedAll = true;
    for (const token of originalTokens) {
      const bestForToken = Math.max(
        ...aliasAlternatives(token).map((alt) => tokenScore(alt, titleTokens, keywordTokens)),
      );
      if (bestForToken <= 0) {
        matchedAll = false;
        break;
      }
      score += bestForToken;
    }
    if (matchedAll) scored.push({ candidate, score });
  }

  scored.sort((a, b) => b.score - a.score || a.candidate.title.length - b.candidate.title.length);
  return scored.slice(0, limit);
}
