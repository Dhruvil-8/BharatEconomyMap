# Data ingestion pipeline

The atlas ships as versioned static data (no runtime backend). This folder
documents how new source data enters the dataset reproducibly, instead of
hand-editing TypeScript data files.

## Pipeline stages

1. **Raw snapshot** — save the untouched source file (CSV/XLSX/PDF extract)
   under `data/raw/<source-id>/` with the retrieval date in the filename.
   Never edit raw files; they are the audit trail.
2. **Source registration** — add or update the record in `src/data/sources.ts`
   with document-level provenance: `tableRef` (document/table/page),
   `accessedAt` (ISO date verified), `license`, and `refreshCadence`.
   A publisher homepage alone is not a citation.
3. **Normalization script** — add `scripts/ingest/<source-id>.ts` that reads
   the raw snapshot and emits typed rows (see tidy format below). Scripts
   must be deterministic: same raw input -> same output, no network calls.
4. **Generated data** — script output lands in `src/data/` as reviewed
   TypeScript/JSON. Generated files carry a header comment naming the
   script and raw snapshot; hand edits to generated files are not allowed.
5. **Validation gate** — `bun run validate-data` must pass, including the
   spatial containment, magnitude/evidence, and duplicate-key rules.
6. **Release** — bump `DATASET_RELEASE.version`, update `scopeNote`, and
   record what changed in the PR description (rows added, sources refreshed).

## Tidy observation format (indicators & metrics)

One row per fact; never wide spreadsheets with years as columns:

| field            | meaning                                                    |
| ---------------- | ---------------------------------------------------------- |
| `geographyId`    | state code (or node/corridor id for subject observations)  |
| `metricId`       | key from the indicator registry (`src/data/indicators.ts`) |
| `year`           | observation year (period end for fiscal series)            |
| `value`          | finite number only; strings belong in labels, not values   |
| `unit`           | explicit unit from the registry (no implicit scaling)      |
| `status`         | `observed` \| `estimated` \| `modeled` \| `editorial`      |
| `sourceId`       | key in `src/data/sources.ts`                               |
| `higherIsBetter` | direction flag from the registry; never flip silently      |

The validator rejects duplicate `(geographyId, metricId, year)` keys, so a
revised vintage must replace the old row in the same PR, with the release
note explaining the revision.

## Adding years to the state indicator series

The current 19-indicator registry is a single-vintage snapshot
(`stateMacroMetrics.ts`, mostly FY2025). To add a historical series:

1. Register the source document with full `tableRef` (e.g. RBI Handbook
   state tables for each year, Economic Survey appendix back-series).
2. Emit tidy rows for every year/state into a generated module and switch
   `INDICATOR_OBSERVATIONS` to consume it (snapshot + series).
3. `getIndicatorSeries(metricId, geographyId)` in `src/lib/indicators.ts`
   already returns multi-year series sorted by year; charts/dossiers can
   then render trends without schema changes.
4. Only publish values present in the source document. Interpolation,
   deflation, or per-capita derivation must be a scripted, documented
   transform with `status: "estimated"` or `"derived"` provenance — never
   silent spreadsheet math.

## District geometry (implemented via NWIC/GSI)

District + state boundaries are built from the official NWIC/GSI district
dataset by `scripts/build-boundaries.ts`:

1. Download `district_nwic_geojson.zip` (71 MB, 733 districts) from
   https://nwdp.nwic.gov.in/dataset/district-boundary (CKAN API:
   `https://nwdp.nwic.gov.in/api/3/action/package_show?id=district-boundary`)
   and unzip to `data/raw/nwic/district_nwic.GeoJSON` (gitignored).
2. Run `bun run scripts/build-boundaries.ts`. The raw GeoJSON is projected
   in `WGS_1984_India_NSF_LCC` (FE/FN 4,000,000; CM 80°; SP 12.473°/35.173°;
   origin 24° — from the official companion `.prj`); the script inverts the
   LCC, asserts a Kamjong centroid sanity check, dissolves districts to the
   36 states (code overrides TS→TG, DH→DN, LK→LA), and writes
   `public/data/india-districts.topo.json` (~1.5 MB) and
   `public/data/india-states.topo.json` (~0.5 MB).
3. `bun run validate-data` then verifies every app node falls inside its
   claimed state in the new geometry (containment check).

Refresh cadence: re-download annually (or when LGD district counts change)
and re-run the builder in the same PR as the source-registry update.

## Link & freshness monitoring

- `bun run check-links` probes every registered source URL and reports
  status codes (warn-only by default; `-- --strict` exits non-zero).
- `.github/workflows/data-quality.yml` runs validation + link checks
  monthly so link rot and stale sources surface without a manual audit.
