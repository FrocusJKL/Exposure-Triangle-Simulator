# ADR 0004 — Standalone, single-product platform scope

## Status

Accepted. Supersedes the earlier single-tool interpretation of this repository.

## Context

Photography Studio is a learning platform made of focused photographic modules. The product must be
able to grow for years without turning into a monorepo, a multi-app workspace or a shared design
system consumed by unrelated products.

The earlier exposure-triangle-only scope protected independence but could not express the platform
brief. The new scope keeps the independence requirement and adds internal modularity.

## Decision

- One Angular application (`photography-studio`) in this repository, built and deployed on its own.
- No monorepo, no shared platform package and no design system shared with other applications.
- `src/app/shared` is internal to Photography Studio: it is shared between this product's modules,
  never published or consumed elsewhere.
- The product is photography-only. Non-photography modules (music, audio, generic dashboards or
  unrelated utilities) are out of scope.
- Each photographic tool is an **internal module** under `src/app/modules/<module-id>`, with its own
  routes, pages, features and tests.
- The studio shell, module catalogue, theme, i18n, layout and cross-module domain utilities are
  owned by the platform, not by a module.
- Only the Exposure Triangle module is implemented today. The remaining modules exist in the
  catalogue and architecture; they do not ship UI or routes until they are built.

## Consequences

- The platform can grow one focused tool at a time while keeping one bundle, one test suite and one
  deployment.
- Shared code stays honest: it is extracted because two modules need it, not because a future
  platform might.
- A module can be developed and tested in isolation behind a lazy route.
- The product remains completely independent from any other application or ecosystem.
- The bundle still ships the studio shell once; module code loads on demand.

## Alternatives rejected

- **Monorepo with shared libraries:** unnecessary coordination and deployment complexity for one
  product.
- **Multi-purpose suite:** dilutes the photography focus and the portfolio story.
- **Separate app per tool:** duplicates shell, theming, i18n, accessibility and deployment.
- **One giant feature folder:** makes module boundaries invisible and couples unrelated tools.
