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

### Workspace composition (Phase 3)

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
- Two grain tiles cached at their native size; only their opacity animates. Blur values are discrete
  stops.
- Budgets enforced by the Angular builder.

## 9. Testing

- Pure utilities: EV, DOF, motion, noise, histogram, stop navigation, hint selection.
- Store: preset balance, one-stop behaviour, custom state, boundaries.
- Component tests: exposure meter, control deck, stop control, preset picker, histogram panel and
  scene viewport (visual switching, palette changes, parameter locks, viewBox zoom and panning,
  grain, exposure veil, depth-of-field filters).
- Scene data tests: every scene resolves a complete palette with every colour key for its visual,
  and every scene has a midground between the subject and the skyline.
- 79 specs in total, run with Karma/Jasmine and ChromeHeadless for CI (`npm run test:ci`).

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
