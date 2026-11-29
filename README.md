# African Icon Library

African Icon Library is a free, open-source SVG collection for everyday African visual references, starting with Nigeria. One canonical asset system supports web, Figma and npm distribution.

[Architecture decision](docs/adr/001-canonical-assets.md) · [Continuous integration](https://github.com/neustackdesign/african-icon-library/actions)

## Architecture

```mermaid
flowchart TD
  A[Canonical icon SVGs] --> C[Validate assets and metadata]
  B[Map sources and overrides] --> C
  C --> D[Generate distribution assets]
  D --> E[Website and ZIPs]
  D --> F[React and npm packages]
  D --> G[Figma plugin and Community builder]
  D --> H[Verify generated output in CI]
```

**What works:** shared SVG and metadata contracts, deterministic map ingestion, generated components and distribution checks.

**Current limits:** the release uses one regular icon weight; additional weights require new drawing and review. Map outlines preserve shape, not relative area or geographic scale. Cultural and cartographic choices require human review.

**v0.3.0: 30 icons · 7 categories · 54 country maps · 24 px grid · regular weight · MIT licensed.**

- **Website** — [icons.neustackstudio.com](https://icons.neustackstudio.com)
- **Downloads** — complete SVG bundle, category packs and metadata from the website
- **Figma** — [Community file](https://www.figma.com/community/file/1688005719745631513/african-icon-library-v2) and [plugin](https://www.figma.com/community/plugin/1687997071772751842/african-icon-library), generated from the same canonical release set
- **npm** — `@african-icon-library/react`, `icons`, `maps` and `metadata` (see [Packages](#packages))
- **Source SVGs** — `packages/icons/svg/regular` (icons), `packages/maps/svg` (country maps)
- **Metadata** — `packages/metadata`

## V2 release set

| Category            |  Icons |
| ------------------- | -----: |
| Music, Art & Play   |      4 |
| Food & Drink        |      6 |
| Fashion & Textiles  |      2 |
| Culture & People    |      5 |
| Transport           |      4 |
| Identity & State    |      3 |
| Commerce & Industry |      6 |
| **Total**           | **30** |

See [docs/v2-release-manifest.md](docs/v2-release-manifest.md) for the complete named list.

## Country maps

Country maps are a second asset type alongside icons — not an icon category. There is one outline for each of Africa's 54 countries, grouped by AIL's regional grouping:

| Region          |   Maps |
| --------------- | -----: |
| North Africa    |      7 |
| West Africa     |     15 |
| Central Africa  |      8 |
| East Africa     |     16 |
| Southern Africa |      8 |
| **Total**       | **54** |

Each map is a standalone `currentColor` SVG with a 1.5 stroke, a tight viewBox and its real proportions (no square canvas, no distortion). Every map is drawn at the same longest side, so maps do not show relative geographic size. `npm run maps:ingest` builds them deterministically from the sources declared in `packages/maps/source/manifest.json`: 50 come straight from the original master sheet, and four come from documented overrides that supersede it (Morocco without Western Sahara; Tanzania with Zanzibar; Mauritius with Rodrigues; Equatorial Guinea with Annobón). See [docs/maps-cartography.md](docs/maps-cartography.md). Never edit `packages/maps/svg` by hand.

> AIL follows a documented cartographic treatment for disputed territories. Boundary representations do not imply endorsement of territorial claims. Metadata (names, ISO 3166-1 codes, aliases) lives in `packages/metadata/src/data/maps.json` and is searchable by name, alias, ISO2/ISO3 or region.

```ts
import { renderMapSvg } from '@african-icon-library/maps';
renderMapSvg('nigeria', { size: 128, title: 'Nigeria' });
```

Downloads: `african-icon-library-maps-<version>.zip` (maps only) and `african-icon-library-complete-<version>.zip` (icons and maps). The icon-only ZIP is unchanged.

## Packages

Four public packages, released together at the same version:

```bash
npm install @african-icon-library/react     # React icon components
npm install @african-icon-library/icons     # canonical icon SVGs and render helpers
npm install @african-icon-library/maps      # country-map SVGs and render helpers
npm install @african-icon-library/metadata  # typed icon, category and map metadata and search
```

`@african-icon-library/react` provides icon components only; country maps are used through
`@african-icon-library/maps`.

## Use the icons

The easiest route is the website: browse, copy individual SVGs, or download the complete ZIP.

To work from source:

```bash
npm install
npm run check
```

Useful development commands:

```bash
npm run dev:web
npm run dev:plugin
npm run release:build
```

`npm run check` runs formatting, linting, icon validation, generated-output verification, type checks, tests and builds.

## Repository layout

```text
apps/
  web/               website and direct downloads
  figma-plugin/      Figma plugin
  figma-community-builder/  Community-file builder
packages/
  icons/             canonical released SVG assets
  maps/              country-map SVGs, their sources (master, overrides, manifest) and helpers
  metadata/          typed icon, category and map metadata and search
  react/             generated React icon components
scripts/             validation, generation and release tooling
docs/                specification, contribution and publishing documentation
```

## Drawing standard

Released icons use a shared 24 × 24 viewBox, `currentColor` paint and a consistent regular-weight drawing system. Validation checks geometry, unsupported elements, embedded text, hard-coded colour, duplicate IDs, metadata/asset agreement and release completeness.

The regular weight is the V2 baseline. Additional weights should be deliberately drawn and reviewed rather than generated by mechanically changing stroke width.

## Figma

- **Community file** — [African Icon Library on Figma Community](https://www.figma.com/community/file/1688005719745631513/african-icon-library-v2)
- **Plugin** — [African Icon Library plugin](https://www.figma.com/community/plugin/1687997071772751842/african-icon-library): Icons and Maps modes, offline

Both are generated from the same canonical released set as the website. The repository remains the source of truth: changes are made here and regenerated, never edited only in Figma.

Publishing guidance lives in:

- [docs/figma-community-file-spec.md](docs/figma-community-file-spec.md)
- [docs/figma-plugin-publishing.md](docs/figma-plugin-publishing.md)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). New icons should extend the existing visual system and use grounded cultural references and naming rather than assumptions.

## Licence

[MIT](LICENSE), covering the code, metadata and original drawings in the release. Third-party trademarks remain the property of their owners. See the [licence scope note](docs/governance/rights-policy.md#licence-scope) for what the grant cannot cover.
