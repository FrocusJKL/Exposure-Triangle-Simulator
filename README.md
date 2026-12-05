# Exposure Triangle Simulator

An interactive photography lab that teaches how **aperture**, **shutter speed** and **ISO** shape a
photograph. Every control feeds a small physical model: exposure, depth of field, motion blur and
sensor noise are derived values, never hard-coded UI states.

> **Status:** the interactive workspace is live: a full-height three-column lab with four illustrated
> scenarios tied to the presets, exposure meter, stop-by-stop controls, live histogram, EXIF panel
> and teaching hints. Animations, learning challenges and the final audit are the next milestones.

## Highlights

- **Real photographic model.** EV100, exposure error, circle of confusion and motion trail are
  computed from first principles in pure TypeScript functions.
- **Living frame.** Four illustrated scenarios — street, lakeside landscape, interior portrait and
  concert stage — are re-lit per preset. Depth-of-field blur, motion trail, exposure clipping,
  vignette and dual luminance/chroma grain all react to the current settings.
- **Zoomable scene viewer.** Inspect any illustration from 100% to 400% with the on-frame controls,
  Ctrl + scroll or a trackpad pinch, and drag to pan. Applying a preset returns to the full frame.
- **Parameter lock.** Freeze aperture, shutter speed or ISO from its padlock and balance the exposure
  triangle with the other two controls.
- **Signals-first Angular 20.** Standalone components, zoneless change detection, `OnPush`
  everywhere and a single signal store.
- **Bilingual UI.** English and Spanish dictionaries with compile-time key coverage.
- **Graphite, copper and teal.** A Cupra-inspired colour standard with semantic tokens, dark-first
  surfaces and AA contrast in both themes.
- **Dark and light themes.** Semantic design tokens; no component knows which theme is active.
- **PWA ready.** Manifest, service worker and self-hosted Inter variable font.
- **Accessible by construction.** Native range inputs, a `role="meter"` exposure readout, live
  regions for teaching hints and full keyboard navigation.

## Stack

Angular 20 · TypeScript 5.9 · SCSS · Signals · Angular Animations · ESLint · Prettier · Karma/Jasmine

No Bootstrap, no jQuery, no Angular Material.

## Getting started

```bash
npm install
npm start          # http://localhost:4200
```

```bash
npm run build      # production build
npm run lint       # ESLint
npm test           # Karma (watch mode)
npm run test:ci    # Karma headless, single run
npm run format     # Prettier
```

Requires Node `>= 20.19`. The project was verified on Node 26 and npm 11; npm 11.20+ honours the
`allowScripts` field in `package.json` so esbuild and the native watchers install correctly.

## Project structure

```
src/app/
├─ core/          # domain: models, constants, pure utilities, signal stores, i18n
├─ shared/        # reusable UI primitives, pipes and animation definitions
├─ features/      # feature-level components (simulator, learning)
├─ pages/         # routable entry points that compose features
├─ layout/        # header, footer and shell-level controls
└─ styles/        # tokens, reset, typography and layout primitives
```

The dependency rule is one-way: `pages → features → shared`, with `core` available to everyone and
never depending on UI code.

## The simulation in one screen

```
EV100(settings) = log2(N² / t) − log2(ISO / 100)
exposureError   = EV100(scene) − EV100(settings)
meter           = clamp(exposureError, −3, +3)
```

| Derived value  | Model                                                                                         |
| -------------- | --------------------------------------------------------------------------------------------- |
| Depth of field | Circle of confusion `c = (f²/N)· \| d−s \| / (d·(s−f))`, per layer, scaled to viewport pixels |
| Motion blur    | Sensor-plane speed `v·f/d` multiplied by exposure time and a panning factor                   |
| Noise          | Normalised ISO curve (1.8 perceptual exponent) between ISO 100 and ISO 12800                  |
| Histogram      | Scene luminance distribution shifted by exposure error, with clipping at both ends            |

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full design, the ADRs in
[`docs/adr`](docs/adr) and [`docs/COLOR_SYSTEM.md`](docs/COLOR_SYSTEM.md) for the colour standard.

## Roadmap

| Phase | Scope                                                              | State   |
| ----- | ------------------------------------------------------------------ | ------- |
| 0     | Foundations: tooling, design tokens, themes, shell, i18n, PWA      | Done    |
| 1     | Simulation core: constants, pure physics, signal store, tests      | Done    |
| 2     | Control deck: meter, sliders, presets, histogram, EXIF, live hints | Done    |
| 3     | Full-height workspace + layered SVG scene renderer                 | Done    |
| 4     | Animations and didactic polish                                     | Next    |
| 5     | Learning mode with graded challenges and local progress            | Planned |
| 6     | Accessibility audit, performance budget, deployment                | Planned |

## Testing

The domain layer is covered by unit tests that run without a browser: EV maths, Sunny 16
validation, depth of field, motion blur, ISO noise, histogram clipping, stop navigation and the
store's derived state. Phase 3 adds component specs for visual switching, palette completeness,
parameter locks, viewBox zoom and midground blur, alongside the existing panel specs — 79 tests in
total.

## License

Portfolio and educational project. All rights reserved.
