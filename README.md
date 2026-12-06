# Photography Studio

An interactive studio for learning photography through focused, visual tools. The first module — the
**Exposure Triangle Simulator** — is live; the rest of the catalogue is designed and registered, not
implemented.

Every control feeds a small physical model: exposure, depth of field, motion blur and sensor noise
are derived values, never hard-coded UI states.

> **Status:** the studio shell, module catalogue and the Exposure Triangle module are complete: a
> full-height three-column lab with four illustrated scenarios tied to the presets, exposure meter,
> stop-by-stop controls, live histogram, EXIF panel, parameter locks and zoomable scene. Animations,
> learning challenges and the final audit are the next milestones.

## Product scope

This is a **standalone, single-product platform**: one Angular application, one build, one
deployment. It is not a monorepo and it shares no architecture with other applications. The
`shared/` folder is internal to Photography Studio.

The product is photography-only. Every module must teach a photographic idea and share the studio
shell, design system and domain rules. Non-photography modules (music, audio, generic utilities) are
out of scope.

## Modules

| Module                      | Category | Status    |
| --------------------------- | -------- | --------- |
| Exposure Triangle Simulator | Exposure | Available |
| Depth of Field Calculator   | Optics   | Planned   |
| White Balance Simulator     | Color    | Planned   |
| Histogram Explorer          | Analysis | Planned   |
| Focal Length Visualizer     | Optics   | Planned   |
| Lens Comparison             | Optics   | Planned   |
| Sensor Size Comparison      | Sensor   | Planned   |
| Color Temperature Simulator | Color    | Planned   |
| Perspective Simulator       | Optics   | Planned   |
| Crop Factor Calculator      | Sensor   | Planned   |
| Camera Settings Playground  | Practice | Planned   |

The catalogue lives in [`src/app/studio/module-registry.ts`](src/app/studio/module-registry.ts).
Only modules with a real lazy route can be marked `available`; planned entries have no link, so the
studio never advertises a dead page. See [`docs/MODULES.md`](docs/MODULES.md) for the module contract
and the checklist for opening the next module.

## Highlights

- **Modular by design.** The studio home, theme, i18n and shared UI form one shell. Each photographic
  tool is an isolated, lazy-loaded route group with its own pages, features and tests.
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
├─ core/          # shared photographic domain: models, constants, pure utils, stores, i18n
├─ shared/        # UI primitives and pipes internal to Photography Studio
├─ studio/        # module registry and platform-level metadata
├─ layout/        # header, footer, theme and language controls
├─ modules/
│  └─ exposure-triangle/
│     ├─ exposure-triangle.routes.ts
│     ├─ pages/       # simulator, learning lab, field guide
│     └─ features/    # control deck, scene, meter, histogram, presets, EXIF
├─ pages/         # studio home and not-found
└─ styles/        # tokens, reset, typography and layout primitives
```

Dependency rules:

```
pages ──> studio ──> modules ──> shared ──> (no app imports)
  │          │           │
  └──────────┴───────────┴──> core (domain, available to everyone)
```

- `core` never imports UI, pages, layout or a module.
- A module may import `core` and `shared`, but never another module or a studio page.
- `shared/` is extracted only when two parts of the product need it; it is not a public package.
- The studio shell composes modules through lazy route groups, not direct component imports.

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

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full design, [`docs/MODULES.md`](docs/MODULES.md)
for the module contract, the ADRs in [`docs/adr`](docs/adr) and
[`docs/COLOR_SYSTEM.md`](docs/COLOR_SYSTEM.md) for the colour standard.

## Roadmap

| Phase | Scope                                                              | State   |
| ----- | ------------------------------------------------------------------ | ------- |
| 0     | Foundations: tooling, design tokens, themes, shell, i18n, PWA      | Done    |
| 1     | Simulation core: constants, pure physics, signal store, tests      | Done    |
| 2     | Control deck: meter, sliders, presets, histogram, EXIF, live hints | Done    |
| 3     | Full-height workspace + layered SVG scene renderer                 | Done    |
| 3.5   | Studio shell, module catalogue and lazy module routing             | Done    |
| 4     | Animations and didactic polish                                     | Next    |
| 5     | Learning mode with graded challenges and local progress            | Planned |
| 6     | Accessibility audit, performance budget, deployment                | Planned |

After the Exposure Triangle module is polished, the next module opens by following
[`docs/MODULES.md`](docs/MODULES.md): Depth of Field, White Balance and Histogram Explorer are the
first candidates because they reuse existing domain utilities.

## Testing

The domain layer is covered by unit tests that run without a browser: EV maths, Sunny 16
validation, depth of field, motion blur, ISO noise, histogram clipping, stop navigation and the
store's derived state. Component specs cover visual switching, palette completeness, parameter
locks, viewBox zoom and midground blur. Registry specs guarantee that every module advertises valid
translations and that only live modules expose links. See the exact count in
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#9-testing).

## License

Portfolio and educational project. All rights reserved.
