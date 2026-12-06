# ADR 0005 — Modular studio architecture

## Status

Accepted.

## Context

Photography Studio must support eleven planned photographic tools without copying the shell or
creating a distributed system. The first module, Exposure Triangle, already has a substantial domain,
feature components, illustrations and tests.

The architecture needs a contract that lets a new module appear without changing the studio home,
navigation metadata or the domain of an existing module.

## Decision

### The registry describes the product, not the code

`src/app/studio/module-registry.ts` is the single catalogue of modules. Each entry declares:

- a stable `id`;
- a `route` only when the module is live (`null` for planned modules);
- a `status` (`available` or `planned`);
- a `category`;
- an `icon`;
- translation keys for its name and summary.

The studio home renders available and planned modules from this registry. Planned entries are never
wrapped in a link, so the roadmap cannot produce a 404.

### Every module is a lazy route group

A module lives at `src/app/modules/<module-id>/` and exports one route array:

```ts
// modules/exposure-triangle/exposure-triangle.routes.ts
export const EXPOSURE_TRIANGLE_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./pages/simulator/simulator.page') /* ... */ },
  { path: 'learn', loadComponent: () => import('./pages/learn/learn.page') /* ... */ },
  { path: 'guide', loadComponent: () => import('./pages/guide/guide.page') /* ... */ },
];
```

The platform route in `app.routes.ts` only knows the module path and the route array:

```ts
{
  path: 'exposure-triangle',
  loadChildren: () =>
    import('@modules/exposure-triangle/exposure-triangle.routes').then(
      (module) => module.EXPOSURE_TRIANGLE_ROUTES,
    ),
}
```

This keeps module internals private, produces a separate lazy chunk and lets the module own its page
titles and future child routes.

### Boundaries are one-way

```
studio home ──> registry (metadata only)
platform route ──> module route group
module page ──> module feature ──> shared UI
        │              │
        └──────────────┴──> core domain
```

- A module may import `core` and `shared`.
- A module must not import another module, a studio page, the layout or the registry.
- `core` must not import UI code.
- `shared` is internal and contains only reusable primitives, not photographic physics.
- Cross-module domain logic is promoted to `core` deliberately, with tests, when a second module
  needs it.

### The catalogue and the routes are tested together

Registry specs verify unique ids, status/route consistency, translation coverage in both languages
and that only the Exposure Triangle is currently available. A module becomes `available` only when
its `loadChildren` route exists.

## Consequences

- A new module is a folder, a route group and one registry status change.
- The studio home automatically lists the new module; navigation copy stays in the registry.
- The first paint ships the shell and catalogue, not every tool.
- The module boundary is visible in the folder tree and enforceable in review.
- No module federation, iframe or micro-frontend complexity is introduced.

## Alternatives rejected

- **Eagerly importing every module into the home:** simple today, expensive as the catalogue grows
  and it makes module boundaries cosmetic.
- **Dynamic plugin loading from a remote manifest:** over-engineering for a single deployable and a
  security/versioning cost with no user benefit.
- **A shared library per module:** reintroduces monorepo coordination for one product.
- **Deriving routes from the registry at runtime:** hides the lazy import graph from the bundler and
  weakens type safety.
