import { SOURCES } from "../src/data/sources";

/**
 * Probe every registered source URL and report reachability.
 * Default mode is warn-only (exit 0) for local use; pass --strict in CI
 * monitoring to fail on any unreachable or >=400 source.
 */
const strict = process.argv.includes("--strict");
const TIMEOUT_MS = 15_000;

let failures = 0;
for (const [id, source] of Object.entries(SOURCES)) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(source.url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "BharatEconomyMap source-link-check" },
    });
    const ok = response.status < 400;
    if (!ok) failures += 1;
    console.log(`${ok ? "OK  " : "FAIL"} ${id} -> ${response.status} ${source.url}`);
  } catch (error) {
    failures += 1;
    const message = error instanceof Error ? error.message : String(error);
    console.log(`FAIL ${id} -> ${message} ${source.url}`);
  } finally {
    clearTimeout(timer);
  }
}

console.log(
  `\n${Object.keys(SOURCES).length - failures}/${Object.keys(SOURCES).length} source links reachable.`,
);
if (strict && failures > 0) {
  process.exit(1);
}
