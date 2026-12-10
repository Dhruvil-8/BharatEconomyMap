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
bun test
bun run build
bun run check-links   # probe registered source URLs (warn-only)
```

## Data quality

Every release is validated at build time (`bun run validate-data`): referential
integrity, flow-magnitude honesty (a flow's linkage may be sourced while its
magnitude stays modeled unless a dated numeric observation backs it), node
coordinates inside their claimed state boundary, duplicate/orphan detection,
and duplicate indicator keys. The validator prints a quality scorecard plus
non-fatal warnings (stale sources, boundary tolerance, co-located hubs); the
same scorecard is visible in the in-app **Methodology** panel. To add or
refresh source data, follow `scripts/ingest/README.md` — raw snapshot first,
document-level citation (`tableRef`, `accessedAt`, license), normalization
script, then validation. A monthly GitHub Action re-runs validation and
source-link probes.

## Basemap & boundary credits

Attribution is shown on the map (attribution control) and in the in-app
**Methodology** panel. Summary of sources used:

- **Topo basemap (default):** [Esri World Topo Map](https://www.esri.com/en-us/arcgis/products/arcgis-online/resources/basemap-terms) — © Esri and contributors. Free for app embedding with attribution; no API key, no share-alike. Wholesale tile redistribution/offline extraction is restricted by Esri terms.
- **Satellite basemap:** Esri World Imagery — © Esri and contributors, same attribution terms as Topo.
- **State & district boundaries:** National Water Informatics Centre (NWIC) / Geological Survey of India district dataset (733 districts; Survey of India source agency), reprojected and dissolved to states by `scripts/build-boundaries.ts`: https://nwdp.nwic.gov.in/dataset/district-boundary
- **Regional backdrop:** Natural Earth landmasses.
- OpenTopoMap (CC-BY-SA) was evaluated for the topo layer and not adopted: its share-alike condition goes beyond attribution. Source discovery for boundary datasets was assisted by the [India Geodata](https://github.com/yashveeeeeeer/india-geodata) open catalog (CC BY 4.0); its Survey of India outline-map PDFs are reference images and are not used as data.

## License

[MIT](LICENSE)
