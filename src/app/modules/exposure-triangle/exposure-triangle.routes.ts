import { Routes } from '@angular/router';

/**
 * Exposure Triangle module boundary.
 *
 * The platform only knows this route group; every page and feature below belongs
 * to the module and can evolve without touching the studio shell.
 */
export const EXPOSURE_TRIANGLE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/simulator/simulator.page').then((module) => module.SimulatorPage),
    title: 'Exposure Triangle — Photography Studio',
  },
  {
    path: 'learn',
    loadComponent: () => import('./pages/learn/learn.page').then((module) => module.LearnPage),
    title: 'Learning lab — Exposure Triangle · Photography Studio',
  },
  {
    path: 'guide',
    loadComponent: () => import('./pages/guide/guide.page').then((module) => module.GuidePage),
    title: 'Field guide — Exposure Triangle · Photography Studio',
  },
];
