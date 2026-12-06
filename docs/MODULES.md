# Module contract

Photography Studio is one Angular application composed of photographic modules. This document is the
checklist for opening the next module without breaking the studio shell or the existing modules.

## Catalogue

| Module                      | Id                   | Route                | Category | Status    |
| --------------------------- | -------------------- | -------------------- | -------- | --------- |
| Exposure Triangle Simulator | `exposure-triangle`  | `/exposure-triangle` | Exposure | Available |
| Depth of Field Calculator   | `depth-of-field`     | —                    | Optics   | Planned   |
| White Balance Simulator     | `white-balance`      | —                    | Color    | Planned   |
| Histogram Explorer          | `histogram-explorer` | —                    | Analysis | Planned   |
| Focal Length Visualizer     | `focal-length`       | —                    | Optics   | Planned   |
| Lens Comparison             | `lens-comparison`    | —                    | Optics   | Planned   |
| Sensor Size Comparison      | `sensor-size`        | —                    | Sensor   | Planned   |
| Color Temperature Simulator | `color-temperature`  | —                    | Color    | Planned   |
| Perspective Simulator       | `perspective`        | —                    | Optics   | Planned   |
| Crop Factor Calculator      | `crop-factor`        | —                    | Sensor   | Planned   |
| Camera Settings Playground  | `camera-settings`    | —                    | Practice | Planned   |

The source of truth is [`src/app/studio/module-registry.ts`](../src/app/studio/module-registry.ts).
Planned modules deliberately have `route: null`; the home page renders them as roadmap cards, never
as links.

## Folder layout

```
src/app/modules/<module-id>/
├─ <module-id>.routes.ts     # the only public entry point of the module
├─ pages/                    # routable screens composed from this module's features
│  └─ <page>/
│     ├─ <page>.page.ts
│     ├─ <page>.page.html
│     └─ <page>.page.scss
└─ features/                 # module-specific components
   └─ <feature>/
      ├─ <feature>.component.ts
      ├─ <feature>.component.html
      ├─ <feature>.component.scss
      └─ <feature>.component.spec.ts
```

Domain models and pure calculations go in `core/` when they are genuinely shared. The Exposure
Triangle module keeps its physics in `core/utils` because EV, depth of field, motion and noise are
reusable by future modules.

## Opening a new module

1. **Add copy first.** Add `module.<id>.name` and `module.<id>.summary` to `EN` and `ES` in
   `src/app/core/i18n/translations.ts`. The registry spec fails until both languages resolve.
2. **Create the module folder.** Add `modules/<id>/<id>.routes.ts` exporting a `Routes` array. Lazy
   load every page with `loadComponent`.
3. **Build pages and features.** Keep simulation logic in pure functions, preferably in `core/utils`.
   Components render values and dispatch intents.
4. **Register the route.** Add a `loadChildren` entry to `src/app/app.routes.ts`. Never import the
   module's pages directly from the platform.
5. **Publish it in the catalogue.** Set `status: 'available'` and the real `route` in the registry.
   The studio home picks it up automatically.
6. **Test the boundary.** Add pure-domain specs, component specs and at least one page spec. Confirm
   the production build emits a separate lazy chunk.
7. **Document the module.** Add it to the catalogue table in this file and, if it introduces a new
   domain concept, add an ADR.

## Rules

- A module may import `core` and `shared`.
- A module must not import another module, a studio page, the layout or the registry.
- `core` must not import UI, layout, pages or modules.
- `shared` must not contain photographic physics or module-specific copy.
- Do not add a module to the catalogue before its route exists.
- Do not mark a module `available` while its page is a placeholder.
- Keep module page titles specific: `Module — Photography Studio`.
- Extract shared code only when a second module needs it. Premature abstraction is a bug.

## Definition of done for a module

- [ ] Its page is reachable through a lazy route.
- [ ] The registry marks it `available` with a real route.
- [ ] Name and summary exist in English and Spanish.
- [ ] The studio home lists it as available without code changes.
- [ ] Pure calculations have unit tests; the page has a component test.
- [ ] Keyboard, focus and AA contrast are verified in dark and light themes.
- [ ] `format`, `build`, `lint` and `test:ci` pass.
- [ ] The production build shows a distinct lazy chunk for the module.
