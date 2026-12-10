import { describe, expect, it } from "vitest";
import { SEARCH_INDEX } from "@/lib/graphIndex";
import { expandQueryTokens, normalizeText, searchCandidates } from "@/lib/search";

describe("intelligent atlas search", () => {
  it("normalizes case, punctuation and diacritics", () => {
    expect(normalizeText("  IIT–Madras!! ")).toBe("iit madras");
    expect(normalizeText("Bengaluru")).toBe("bengaluru");
  });

  it("expands historical place-name aliases both ways", () => {
    expect(expandQueryTokens("madras")).toContain("chennai");
    expect(expandQueryTokens("chennai")).toContain("madras");
    expect(expandQueryTokens("bangalore")).toContain("bengaluru");
  });

  it("finds Chennai via the old name Madras and vice versa", () => {
    const viaOldName = searchCandidates(SEARCH_INDEX, "madras");
    expect(viaOldName.some((r) => r.candidate.id === "edu_iit_madras")).toBe(true);

    const viaModern = searchCandidates(SEARCH_INDEX, "chennai iit");
    expect(viaModern.some((r) => r.candidate.id === "edu_iit_madras")).toBe(true);
  });

  it("finds Bengaluru via Bangalore alias", () => {
    const results = searchCandidates(SEARCH_INDEX, "bangalore");
    expect(results.some((r) => r.candidate.title.includes("Bengaluru"))).toBe(true);
  });

  it("tolerates a one-letter typo on long tokens", () => {
    const results = searchCandidates(SEARCH_INDEX, "bangaluru");
    expect(results.some((r) => r.candidate.title.includes("Bengaluru"))).toBe(true);
  });

  it("requires every original token to match (multi-token narrowing)", () => {
    const results = searchCandidates(SEARCH_INDEX, "iit madras");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.candidate.id).toBe("edu_iit_madras");
    expect(searchCandidates(SEARCH_INDEX, "iit zzzqqq").length).toBe(0);
  });

  it("returns no results for an empty query instead of the whole index", () => {
    expect(searchCandidates(SEARCH_INDEX, "   ").length).toBe(0);
  });
});
