# Architecture

## 1. Goals

1. Teach a physical concept through a model that is **explainable and testable**, not through
   hand-tuned visual switches.
2. Keep the domain independent from Angular so the simulation can be reused, tested and extended
   (new sensors, lenses, RAW simulation) without touching components.
3. Make the visual layer replaceable: today a layered SVG scene, tomorrow a WebGL renderer with a
   depth map.

## 2. Layers

```
┌──────────────────────────────────────────────────────────────┐
│ pages/          route entry points, compose features          │
├──────────────────────────────────────────────────────────────┤
│ features/       simulator panels, learning components         │
├──────────────────────────────────────────────────────────────┤
│ shared/         UI primitives, pipes, animation definitions   │
├──────────────────────────────────────────────────────────────┤
│ core/           models · constants · utils · stores · i18n    │
└──────────────────────────────────────────────────────────────┘
```

- **core** never imports from `shared`, `features`, `pages` or `layout`.
- **components** never own simulation logic. They read `computed` values and call actions.
- **pure utilities** (`core/utils`) have no Angular dependency and are unit-tested directly.
- **stores** are `providedIn: 'root'` signal stores. There is no NgRx, no service spaghetti.

## 3. State flow

```
ExposureSettings ──┐
                   ├─> computeEv100 ──> exposureError ──> meter / status / brightness
SceneProfile ──────┘                              │
                                                  ├─> histogram
Settings + Scene ──> DOF model ───────────────────┤
Settings + Scene ──> motion model ────────────────┤
Settings ──────────> ISO noise model ─────────────┘
```

`ExposureStore` is the only stateful object:

- `_settings` — the three camera values.
- `_presetId` — the active scene. Presets and scenes share an id.
- `_lastAdjusted` — used to choose the most relevant teaching hint.

Everything else is a `computed`. Changing one control invalidates only the derivations that depend
on it, and the zoneless scheduler renders once.

### Workspace composition (Phase 2)

```
SimulatorPage
├─ ExposureMeter      role="meter", ±3 EV scale, scene/settings/difference stats
├─ ControlDeck        three StopControl sliders + reset
├─ TeachingHint       live region, tone-driven icon and copy
├─ PresetPicker       eight scenarios, active state and Custom badge
├─ HistogramPanel     64-bin SVG curve, shadow/highlight clipping
└─ ExifPanel          deferred with @defer (on viewport), Lightroom-style rows
```

Each panel is presentational: it injects `ExposureStore` and `I18nService`, derives a view model
with `computed`, and emits intents back to the store. `StopControl` is the only component that
knows about stop indices; it converts a native range position into the canonical photographic value
before emitting, so the store stays free of slider concerns.

## 4. Simulation model

### Exposure

```
EV100(settings) = log2(N² / t) − log2(ISO / 100)
exposureError   = EV100(scene) − EV100(settings)     (+ overexposed)
meterStops      = clamp(exposureError, −3, +3)
```

The scene EV is fixed per preset. The simulator never auto-exposes: compensating with the three
controls is the lesson.

`stopsToBrightness` applies a deliberate `0.6` exponent so ±3 EV remains visible without turning
the frame into pure white or black. The physical 2× per stop is preserved in the EV maths.

### Depth of field

```
c(d) = (f² / N) · |d − s| / (d · (s − f))     [mm]
blurPx = c / sensorWidth · viewportWidth
```

Focus is always on the subject. Each scene layer has its own distance, so wide apertures blur the
background and the foreground independently. The full-frame circle of confusion (0.03 mm) is the
reference; sensor formats are an extension point.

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

The scene is a **layered SVG illustration** (sky, buildings, foliage/bokeh, subject, foreground).
Each layer receives its own blur from the DOF model, brightness comes from the exposure model, and
noise is a cached canvas texture regenerated only when the ISO bucket changes.

Why SVG first:

- No licensing or asset-pipeline cost.
- Crisp at any DPR and responsive without raster variants.
- Per-layer filters map naturally to depth.
- The renderer sits behind a `SceneRenderer` contract, so a WebGL implementation (true bokeh with a
  depth map, per-pixel motion blur) is an additive change.

## 6. Theming and i18n

- Semantic CSS custom properties (`--surface-1`, `--text-muted`, `--accent`). Themes only redefine
  tokens under `[data-theme]`.
- An inline script in `index.html` applies the stored theme before first paint to avoid FOUC.
- `EN` is the canonical dictionary. `TranslationKey` is derived from it and `ES` is typed as a
  complete record, so missing translations fail the build.
- The translate pipe takes the locale as an explicit argument, keeping it pure and reactive.

## 7. Accessibility

- Native `<input type="range">` keeps keyboard and AT behaviour free; each slider exposes the
  canonical value through `aria-valuetext`.
- The exposure meter uses `role="meter"` with `aria-valuemin/max/now/valuetext`.
- Teaching hints use `aria-live="polite"` and `aria-atomic`.
- Skip link, visible focus rings, AA contrast targets, `prefers-reduced-motion` overrides.
- The scene has a textual alternative describing what is being simulated.

## 8. Performance

- Zoneless change detection + `OnPush` on every component.
- Signals and `computed` for memoisation; no template function calls that recompute physics.
- Route-level lazy loading for everything except the landing simulator.
- `@defer (on viewport)` for the EXIF panel, which splits into its own lazy chunk; the histogram
  stays eager because it is core feedback.
- Grain textures cached per ISO bucket; blur values are discrete stops.
- Budgets enforced by the Angular builder.

## 9. Testing

- Pure utilities: EV, DOF, motion, noise, histogram, stop navigation, hint selection.
- Store: preset balance, one-stop behaviour, custom state, boundaries.
- Component tests: exposure meter, control deck, stop control, preset picker and histogram panel.
- 57 specs in total, run with Karma/Jasmine and ChromeHeadless for CI (`npm run test:ci`).

## 10. Extension points

| Future feature                        | Where it plugs in                                                       |
| ------------------------------------- | ----------------------------------------------------------------------- |
| Sensor formats (APS-C, medium format) | `FULL_FRAME_WIDTH_MM` becomes a sensor profile consumed by DOF          |
| Lens simulation                       | Focal length and maximum aperture become scene/lens configuration       |
| RAW simulation                        | A second render pipeline behind `SceneRenderer`                         |
| White balance                         | Scene temperature already exists; add a tint model to the scene overlay |
| Camera comparison                     | New store that composes two `ExposureAnalysis` values                   |
| Challenges                            | `Challenge` model + pure evaluator, reusing the store's analysis        |

## ADRs

- [0001 — Zoneless Angular with signal stores](adr/0001-zoneless-signals.md)
- [0002 — Layered SVG scene renderer](adr/0002-layered-svg-renderer.md)
- [0003 — Domain-first simulation core](adr/0003-domain-first-core.md)
