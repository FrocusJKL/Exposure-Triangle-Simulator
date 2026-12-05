# ADR 0002 — Layered SVG scene renderer

## Status

Accepted.

## Context

The scene must communicate four effects simultaneously: exposure brightness, depth of field,
motion blur and sensor noise. Options considered:

1. CSS filters over a single photograph.
2. Layered SVG illustration with per-layer filters.
3. Canvas compositing of licensed photographs.
4. WebGL shader with a depth map.

## Decision

Start with a **layered SVG illustration**. Each depth layer (far background, midground, subject,
foreground) gets its own Gaussian blur derived from the circle-of-confusion model. Exposure is
applied as a tone-mapped brightness plus clipping overlays. Noise is a single cached SVG turbulence
tile whose opacity follows the ISO model.

Four compositions — street, lakeside landscape, interior portrait and concert stage — are selected
by `SceneProfile.visual` and re-lit through a per-visual palette map. Presets remain the only
scenario selector: there is no separate scene picker.

The renderer is isolated inside `SceneViewportComponent`, so a WebGL implementation can replace it
without touching the store or the control deck.

## Consequences

- No licensing cost, no raster variants, crisp at any DPR.
- Per-layer blur is an approximation of continuous depth, not true bokeh.
- SVG filters must be measured on low-end mobile; blur values are discrete (one per stop) to keep
  filter invalidation cheap.
- Motion blur is directional but not physically exact; ghosting sells the effect.

## Alternatives rejected

- **Single photograph + CSS filters:** cannot blur the background independently from the subject.
- **Canvas with licensed photos:** higher realism, but layer separation, asset weight and licensing
  make it a poor first milestone.
- **WebGL first:** best fidelity, disproportionate complexity for phase 3.
