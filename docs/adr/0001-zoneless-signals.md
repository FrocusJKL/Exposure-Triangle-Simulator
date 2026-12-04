# ADR 0001 — Zoneless Angular with signal stores

## Status

Accepted.

## Context

Angular 20 supports zoneless change detection as a stable feature. The application is highly
interactive: dragging a control can update a meter, a scene, a histogram and several readouts in
the same frame. Zone.js would schedule change detection for every browser event, including
irrelevant ones, and would make the rendering cost harder to reason about.

## Decision

- Bootstrap with `provideZonelessChangeDetection()`.
- Use signals for all state and `computed` for all derivations.
- Mark every component `ChangeDetectionStrategy.OnPush`.
- Keep a single `ExposureStore` as the source of truth.

## Consequences

- Rendering is driven by signal reads, which makes performance predictable.
- Tests must provide `provideZonelessChangeDetection()` when they instantiate the injector.
- Any future asynchronous boundary must notify Angular explicitly (signals or `markForCheck`).

## Alternatives considered

- **Zone.js (default):** simpler for ad-hoc async code, but unnecessary for a self-contained
  simulator and harder to profile.
- **RxJS store:** more ceremony than the problem requires; signals express derived values directly.
