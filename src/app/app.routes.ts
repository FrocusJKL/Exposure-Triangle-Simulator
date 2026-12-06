import { Routes } from '@angular/router';
import { StudioPage } from '@pages/studio/studio.page';

/**
 * Photography Studio routing.
 *
 * The studio home is the landing experience. Every tool is a lazy-loaded module
 * route group, so the first paint only ships the shell and the catalogue.
 */
export const routes: Routes = [
  {
    path: '',
    component: StudioPage,
    title: 'Photography Studio — Interactive photography lab',
  },
  {
    path: 'exposure-triangle',
    loadChildren: () =>
      import('@modules/exposure-triangle/exposure-triangle.routes').then(
        (module) => module.EXPOSURE_TRIANGLE_ROUTES,
      ),
  },
  { path: 'simulator', redirectTo: 'exposure-triangle', pathMatch: 'full' },
  { path: 'learn', redirectTo: 'exposure-triangle/learn', pathMatch: 'full' },
  { path: 'guide', redirectTo: 'exposure-triangle/guide', pathMatch: 'full' },
  {
    path: '**',
    loadComponent: () =>
      import('@pages/not-found/not-found.page').then((module) => module.NotFoundPage),
    title: 'Frame not found — Photography Studio',
  },
];
