# Bharat Economy Map

Static web map exploring Indian state-level economic indicators, industrial/port nodes, agricultural/mineral belts, and corridor linkages.

**Status:** Early open-source prototype. State metrics come from published public sources (Economic Survey 2025-26 Statistical Appendix, RBI, IPA Ports, MSDE/DGT, Ministry of MSME SFURTI), while inter-node flow arcs and 2026–2030 corridor timelines are modeled or editorial representations rather than live telemetry. Check the in-app **Methodology** panel for exact sources and caveats.

## Local Setup

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run dev
```

Checks and production build:

```bash
bun run lint
bun run check:emojis
bun test
bun run build
```

## License

[MIT](LICENSE)
