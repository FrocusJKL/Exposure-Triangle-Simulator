# ADR 0003 — Domain-first simulation core

## Status

Accepted.

## Context

The exposure triangle is easy to fake with lookup tables, but a simulator that teaches the concept
must explain _why_ a change affects the image. Mixing physics into components would make the
behaviour hard to test and impossible to reuse for future features of this product (sensor
comparison, RAW simulation, challenges).

## Decision

- All physics lives in pure functions under `core/utils`.
- All scene, preset and stop data lives in `core/constants`.
- A single `ExposureStore` composes those functions into `computed` values.
- Components only render values and dispatch actions.

## Consequences

- The domain can be tested without Angular or a DOM (42 unit tests at the end of phase 1).
- New features reuse the same model instead of re-deriving it.
- The store can grow, but it must stay a facade: new behaviour belongs in utilities first.

## Alternatives rejected

- **Logic in components:** untestable and duplicated across the meter, EXIF panel and scene.
- **NgRx:** overkill for a single-screen simulator; signals already provide derived state.
- **Server-side simulation:** unnecessary latency and complexity for a client-only educational app.
