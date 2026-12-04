import { Routes } from '@angular/router';
import { SimulatorPage } from '@pages/simulator/simulator.page';

/**
 * The simulator is the landing experience, so it ships in the initial bundle.
 * Secondary pages are lazy-loaded to keep the first paint small.
 */
export const routes: Routes = [
  {
    path: '',
    component: SimulatorPage,
    title: 'Exposure Triangle — Interactive Photography Simulator',
  },
  {
    path: 'learn',
    loadComponent: () => import('@pages/learn/learn.page').then((module) => module.LearnPage),
    title: 'Learning lab — Exposure Triangle',
  },
  {
    path: 'guide',
    loadComponent: () => import('@pages/guide/guide.page').then((module) => module.GuidePage),
    title: 'Field guide — Exposure Triangle',
  },
  {
    path: '**',
    loadComponent: () =>
      import('@pages/not-found/not-found.page').then((module) => module.NotFoundPage),
    title: 'Frame not found — Exposure Triangle',
  },
];
