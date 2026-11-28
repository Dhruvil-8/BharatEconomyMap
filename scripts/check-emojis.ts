import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const ROOTS = ["src", "scripts", "index.html", "README.md"];
const ALLOWED_EXTENSIONS = new Set([".ts", ".tsx", ".css", ".html", ".md", ".json"]);
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

const violations: string[] = [];

function scanFile(filePath: string) {
  const ext = extname(filePath);
  if (ext && !ALLOWED_EXTENSIONS.has(ext)) return;
  const content = readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const match = lines[idx].match(EMOJI_REGEX);
    if (match) {
      violations.push(`${filePath}:${idx + 1} contains disallowed symbol "${match[0]}"`);
    }
  }
}

function walk(target: string) {
  if (!existsSync(target)) return;
  const stats = statSync(target);
  if (stats.isFile()) {
    scanFile(target);
    return;
  }
  for (const entry of readdirSync(target)) {
    if (entry === "node_modules" || entry === "dist") continue;
    walk(join(target, entry));
  }
}

for (const root of ROOTS) {
  walk(root);
}

if (violations.length > 0) {
  console.error(`Emoji check failed:\n${violations.join("\n")}`);
  process.exit(1);
}

console.log("Emoji check passed: zero emojis across source files.");
