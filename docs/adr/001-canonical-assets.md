# ADR 001: One canonical asset contract across distributions

**Status:** Retrospective record of the current implementation.

## Context

A visual asset library can drift when the website, Figma plugin, Community file and npm packages each maintain their own copies of the drawings and metadata.

## Decision

Keep canonical SVG assets and typed metadata in the repository. Generate the React components and distribution outputs from those inputs. Commit generated files so a normal install and build needs no undocumented generation step; CI verifies that generated outputs still match source inputs. Treat country maps as a distinct asset family with deterministic ingestion and documented source overrides.

## Consequences

Consumers receive consistent names, geometry and metadata across distribution channels. Maintainers must regenerate outputs after changing source assets. A shared drawing standard does not eliminate the need for cultural and cartographic review.

## Evidence

- [Generator entry point](../../scripts/generate-all.ts)
- [Generated-output verification](../../scripts/verify-generated.ts)
- [CI workflow](../../.github/workflows/ci.yml)
- [Drawing specification](../icon-spec.md)
- [Map provenance and cartography](../maps-cartography.md)
