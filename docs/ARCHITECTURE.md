# Architecture

## 1. Goals

Photography Studio is a **standalone, single-product platform**: one Angular application, one
deployable, no monorepo and no cross-product platform. It is photography-only, and every tool must
deepen a photographic idea through an explainable model. See
[ADR 0004](adr/0004-single-product-scope.md) and [ADR 0005](adr/0005-modular-studio-architecture.md).

1. Teach photography through models that are **explainable and testable**, not through hand-tuned
   visual switches.
2. Keep the photographic domain independent from Angular so it can be reused by the modules of this
   product (sensors, lenses, RAW simulation, colour) without touching components.
3. Make the visual layer replaceable: today a layered SVG scene, tomorrow a WebGL renderer with a
   depth map.
4. Let the studio grow module by module without duplicating the shell, design system or deployment.

### Product boundary

- One application (`photography-studio`); no multi-app workspace.
- No design system or platform package consumed by other products.
- `shared/` is shared only between Photography Studio modules and pages.
- Modules are photographic; non-photography modules are out of scope.
- The Exposure Triangle is the only implemented module. The other ten are catalogue and architecture
  only.

## 2. Studio layers

```
┌──────────────────────────────────────────────────────────────────┐
│ pages/       studio home, not-found                              │
├──────────────────────────────────────────────────────────────────┤
│ studio/      module registry: ids, routes, status, icon, copy    │
├──────────────────────────────────────────────────────────────────┤
│ modules/     exposure-triangle: routes → pages → features        │
├──────────────────────────────────────────────────────────────────┤
│ layout/      header, footer, theme and language controls         │
├──────────────────────────────────────────────────────────────────┤
│ shared/      UI primitives, icon set and pipes                   │
├──────────────────────────────────────────────────────────────────┤
│ core/        models · constants · utils · stores · i18n          │
└──────────────────────────────────────────────────────────────────┘
```

- **core** never imports from `shared`, `layout`, `modules`, `studio` or `pages`.
- **shared** contains reusable UI only; it never owns photographic physics or module copy.
- **modules** may import `core` and `shared`, never another module.
- **studio** owns the product catalogue and imports only types/copy keys.
- **pages** compose the shell and the studio home.
- **components** never own simulation logic. They read `computed` values and call actions.
- **pure utilities** (`core/utils`) have no Angular dependency and are unit-tested directly.
- **stores** are `providedIn: 'root'` signal stores. There is no NgRx, no service spaghetti.

### Module contract

Every module is a lazy route group. Its folder exposes exactly one public entry point:

```ts
// src/app/modules/exposure-triangle/exposure-triangle.routes.ts
export const EXPOSURE_TRIANGLE_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./pages/simulator/simulator.page') /* ... */ },
  { path: 'learn', loadComponent: () => import('./pages/learn/learn.page') /* ... */ },
  { path: 'guide', loadComponent: () => import('./pages/guide/guide.page') /* ... */ },
];
```

The platform only references that array through `loadChildren`. Page titles, feature components,
illustrations and module-specific tests stay inside the module. The full checklist for adding a
module lives in [`MODULES.md`](MODULES.md).

### Routing

| Route                      | Owner             | Loading                   |
| -------------------------- | ----------------- | ------------------------- |
| `/`                        | `StudioPage`      | Eager, studio landing     |
| `/exposure-triangle`       | Exposure Triangle | Lazy `loadChildren`       |
| `/exposure-triangle/learn` | Exposure Triangle | Lazy child page           |
| `/exposure-triangle/guide` | Exposure Triangle | Lazy child page           |
| `/simulator`, `/learn`     | Legacy redirects  | Redirect to module routes |
| `/guide`                   | Legacy redirect   | Redirect to module route  |
| `**`                       | `NotFoundPage`    | Lazy                      |

The studio home renders available and planned modules from
`src/app/studio/module-registry.ts`. Planned modules have `route: null`, so the catalogue can show
the roadmap without dead links. A module is marked `available` only after its route exists; registry
specs enforce that rule and the ES/EN translation coverage.

## 3. State flow (Exposure Triangle module)

```
ExposureSettings ──┐
                   ├─> computeEv100 ──> exposureError ──> meter / status / brightness
SceneProfile ──────┘                              │
                                                  ├─> histogram
Settings + Scene ──> DOF model ───────────────────┤
Settings + Scene ──> motion model ────────────────┤
Settings ──────────> ISO noise model ─────────────┘
```

`ExposureStore` is the only stateful object of the module:

- `_settings` — the three camera values.
- `_presetId` — the active scene. Presets and scenes share an id.
- `_lastAdjusted` — used to choose the most relevant teaching hint.

Everything else is a `computed`. Changing one control invalidates only the derivations that depend
on it, and the zoneless scheduler renders once.

### Workspace composition

At `xl` the simulator is a no-scroll, three-column workspace. The intro compresses to a single
compact header, the footer is hidden and the rails scroll internally.

```
SimulatorPage
├─ PresetPicker       eight thumbnail frames, each previewing its own visual
├─ SceneViewport      four layered SVG scenes, 100–400% viewBox zoom viewer
├─ rail--controls
│  └─ ControlDeck     three StopControl sliders with per-control locks + reset
└─ rail--learn
   ├─ ExposureMeter   role="meter", ±3 EV scale, scene/settings/difference stats
   ├─ TeachingHint    live region, tone-driven icon and copy
   ├─ HistogramPanel  64-bin SVG curve, shadow/highlight clipping
   └─ ExifPanel       deferred with @defer (on viewport), Lightroom-style rows
```

Below `xl` the workspace collapses to two columns (`lg`) and then a single column with the scene
first. Each panel is presentational: it injects `ExposureStore` and `I18nService`, derives a view
model with `computed`, and emits intents back to the store. `StopControl` is the only component that
knows about stop indices; it converts a native range position into the canonical photographic value
before emitting, so the store stays free of slider concerns. It also disables itself when the store
reports that its parameter is locked.

## 4. Simulation model

### Exposure

```
EV100(settings) = log2(N² / t) − log2(ISO / 100)
exposureError   = EV100(scene) − EV100(settings)     (+ overexposed)
meterStops      = clamp(exposureError, −3, +3)
```

The scene EV is fixed per preset. The simulator never auto-exposes: compensating with the three
controls is the lesson.

### Parameter lock

Any one of the three controls can be frozen from its padlock button. A locked parameter rejects
`setParameter` and `nudge`, while the other two stay editable, so the learner has to compensate with
the rest of the triangle. This is a teaching constraint rather than a camera auto-exposure mode;
applying a preset or resetting releases the lock.

`stopsToBrightness` applies a deliberate `0.6` exponent so ±3 EV remains visible without turning
the frame into pure white or black. The physical 2× per stop is preserved in the EV maths.

### Depth of field

```
c(d) = (f² / N) · |d − s| / (d · (s − f))     [mm]
blurPx = c / sensorWidth · viewportWidth
```

Focus is always on the subject. Each scene layer has its own distance (`backgroundDistanceM`,
`midgroundDistanceM`, `foregroundDistanceM`), so wide apertures blur the skyline, street furniture
and foreground bokeh independently. The full-frame circle of confusion (0.03 mm) is the reference;
sensor formats are an extension point.

### Motion

```
sensorSpeed = v · f / d                        [mm/s]
trailPx     = sensorSpeed · t · pxPerMm · panningFactor
```

A `0.65` panning factor models a photographer partially tracking the subject. The result is capped
so a 30-second exposure does not destroy the composition.

### Noise and histogram

Noise interpolates logarithmically between ISO 100 (0) and ISO 12800 (1) and applies a `1.8`
perceptual exponent, so low ISOs stay clean and grain concentrates in the upper range. The
histogram is a deterministic two-peak luminance distribution shifted by the exposure error; mass
pushed outside `[0, 1]` piles up on the corresponding edge, which is how clipping is communicated.

## 5. Rendering strategy

The scene is a set of **four layered SVG illustrations**, selected by `SceneProfile.visual`:

| Visual      | Presets                | Composition                                                        |
| ----------- | ---------------------- | ------------------------------------------------------------------ |
| `street`    | night, sport, rain     | Skyline, street furniture, road, crosswalk, cars and pedestrian    |
| `landscape` | landscape, golden hour | Mountains, lake, cabin, tree, pier and out-of-focus meadow flowers |
| `interior`  | portrait, interior     | Window, curtains, furniture, plant, ceiling fan and seated subject |
| `stage`     | concert                | Truss, LED wall, spotlights, speakers, performer and crowd         |

All four share the sky, exposure filter, depth-of-field filters, motion filter, grade, vignette,
grain and clipping veils. `SCENE_PALETTES` is a pure presentation map nested by visual and then by
`SceneLighting`; `getScenePalette(scene)` resolves the right palette with a per-visual fallback.
Palettes never own physics: distances, EV and motion live in the scene profile. Preset thumbnails
reuse the same palette through `toSceneThumb`, so each button previews its actual scene instead of a
generic silhouette.

The renderer consumes only `ExposureAnalysis`:

- Far, midground and foreground groups each receive a `feGaussianBlur` from the DOF model.
- The moving group receives a directional motion blur.
- `feComponentTransfer` applies the brightness slope and a `feColorMatrix` adjusts saturation.
- White/black veils communicate clipping beyond the ±3 EV meter, a vignette frames the shot and a
  rain tile overlays the overcast scenes.
- Grain uses two cached SVG turbulence tiles — a 140 px luminance tile and a 160 px chroma tile —
  composited at opacities derived from the ISO noise model. High ISOs gain both luminance and colour
  speckles; the textures never re-render, only their opacity changes.

The viewer zooms by rewriting the SVG `viewBox`, never by scaling a raster. A `ResizeObserver` keeps
the neutral crop aligned with the viewport aspect ratio, so 100% reproduces the previous `slice`
framing and every level stays crisp. The grain, grade, vignette and exposure veils stay in screen
space because they model the sensor and lens rather than the illustration; applying a preset returns
the viewer to 100%.

Why SVG first:

- No licensing or asset-pipeline cost.
- Crisp at any DPR and responsive without raster variants.
- Per-layer filters map naturally to depth.
- The renderer is isolated inside `SceneViewportComponent`, so a WebGL implementation (true bokeh
  with a depth map, per-pixel motion blur) can replace it without touching the store or the
  controls.

## 6. Theming and i18n

- A Cupra-inspired **graphite / copper / teal** standard, documented in
  [`COLOR_SYSTEM.md`](COLOR_SYSTEM.md). Copper marks actions, teal marks data and learning feedback,
  and mint/amber/red are reserved for exposure status.
- Semantic CSS custom properties (`--surface-1`, `--text-muted`, `--accent`). Themes only redefine
  tokens under `[data-theme]`.
- An inline script in `index.html` applies the stored theme before first paint to avoid FOUC.
- `EN` is the canonical dictionary. `TranslationKey` is derived from it and `ES` is typed as a
  complete record, so missing translations fail the build.
- The module registry references `TranslationKey`, so a module cannot be catalogued without ES/EN
  copy. Registry specs also assert the status and category labels in both languages.
- The translate pipe takes the locale as an explicit argument, keeping it pure and reactive.

## 7. Accessibility

- Native `<input type="range">` keeps keyboard and AT behaviour free; each slider exposes the
  canonical value through `aria-valuetext`.
- The exposure meter uses `role="meter"` with `aria-valuemin/max/now/valuetext`.
- Teaching hints use `aria-live="polite"` and `aria-atomic`.
- Skip link, visible focus rings, AA contrast targets, `prefers-reduced-motion` overrides.
- Module cards expose their state as text, not colour alone; planned modules are not links.
- The scene has a textual alternative describing what is being simulated.

## 8. Performance

- Zoneless change detection + `OnPush` on every component.
- Signals and `computed` for memoisation; no template function calls that recompute physics.
- The studio home is the only eager route. Every module is a `loadChildren` boundary with its own
  lazy chunk; the Exposure Triangle pages are lazy `loadComponent` entries inside that boundary.
- `@defer (on viewport)` for the EXIF panel, which splits into its own lazy chunk; the histogram
  stays eager because it is core feedback.
- Two grain tiles cached at their native size; only their opacity animates. Blur values are discrete
  stops.
- Budgets enforced by the Angular builder. The home card grid uses CSS only; there are no image
  assets or icon fonts.

## 9. Testing

- Pure utilities: EV, DOF, motion, noise, histogram, stop navigation, hint selection.
- Store: preset balance, one-stop behaviour, custom state, boundaries.
- Component tests: exposure meter, control deck, stop control, preset picker, histogram panel and
  scene viewport (visual switching, palette changes, parameter locks, viewBox zoom and panning,
  grain, exposure veil, depth-of-field filters).
- Scene data tests: every scene resolves a complete palette with every colour key for its visual,
  and every scene has a midground between the subject and the skyline.
- Studio tests: registry ids, status/route consistency, ES/EN coverage and the home page rendering
  available and planned modules.
- 86 specs in total, run with Karma/Jasmine and ChromeHeadless for CI (`npm run test:ci`).

## 10. Module extension points

| Module                      | Reuses                                                 | New domain                                      |
| --------------------------- | ------------------------------------------------------ | ----------------------------------------------- |
| Exposure Triangle           | EV, DOF, motion, noise, histogram                      | Implemented                                     |
| Depth of Field Calculator   | `dof.utils`, scene distances                           | Focus distance input and sensor profiles        |
| White Balance Simulator     | Scene lighting and colour tokens                       | Light-source temperature and tint model         |
| Histogram Explorer          | `histogram.utils`, exposure analysis                   | Interactive tonal analysis                      |
| Focal Length Visualizer     | Scene framing and focal length                         | Field-of-view and working-distance model        |
| Lens Comparison             | FOV + aperture limits                                  | Two-lens comparison state                       |
| Sensor Size Comparison      | `FULL_FRAME_WIDTH_MM`, DOF                             | Sensor profile catalogue and crop maths         |
| Color Temperature Simulator | White-balance model                                    | Kelvin/tint controls and mixed lighting         |
| Perspective Simulator       | Scene distance layers                                  | Camera position and compression model           |
| Crop Factor Calculator      | Sensor profiles                                        | Equivalent focal length and aperture conversion |
| Camera Settings Playground  | Exposure analysis, scene profiles, challenge evaluator | Scenario presets and grading                    |

The existing future-feature extension points remain valid: sensor formats become a profile consumed
by DOF, lens simulation consumes scene/lens configuration, RAW simulation adds a second render
pipeline behind the scene renderer, and challenges add a pure evaluator over the store's analysis.

## ADRs

- [0001 — Zoneless Angular with signal stores](adr/0001-zoneless-signals.md)
- [0002 — Layered SVG scene renderer](adr/0002-layered-svg-renderer.md)
- [0003 — Domain-first simulation core](adr/0003-domain-first-core.md)
- [0004 — Standalone, single-product platform scope](adr/0004-single-product-scope.md)
- [0005 — Modular studio architecture](adr/0005-modular-studio-architecture.md)
