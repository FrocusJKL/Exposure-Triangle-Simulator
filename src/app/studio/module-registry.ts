import { TranslationKey } from '@core/i18n/translations';
import { IconName } from '@shared/ui/icon/icon.component';

/**
 * Platform catalogue for Photography Studio.
 *
 * The registry describes the product surface, never the implementation. A module
 * is only marked `available` once its `loadChildren` route exists, so the studio
 * home can advertise the roadmap without shipping dead links.
 */
export type StudioModuleStatus = 'available' | 'planned';

export type StudioModuleCategory =
  'exposure' | 'optics' | 'color' | 'analysis' | 'sensor' | 'practice';

export interface StudioModule {
  readonly id: string;
  readonly route: string | null;
  readonly status: StudioModuleStatus;
  readonly category: StudioModuleCategory;
  readonly icon: IconName;
  readonly nameKey: TranslationKey;
  readonly summaryKey: TranslationKey;
}

export const STUDIO_MODULES = [
  {
    id: 'exposure-triangle',
    route: '/exposure-triangle',
    status: 'available',
    category: 'exposure',
    icon: 'aperture',
    nameKey: 'module.exposure-triangle.name',
    summaryKey: 'module.exposure-triangle.summary',
  },
  {
    id: 'depth-of-field',
    route: null,
    status: 'planned',
    category: 'optics',
    icon: 'focus',
    nameKey: 'module.depth-of-field.name',
    summaryKey: 'module.depth-of-field.summary',
  },
  {
    id: 'white-balance',
    route: null,
    status: 'planned',
    category: 'color',
    icon: 'droplet',
    nameKey: 'module.white-balance.name',
    summaryKey: 'module.white-balance.summary',
  },
  {
    id: 'histogram-explorer',
    route: null,
    status: 'planned',
    category: 'analysis',
    icon: 'histogram',
    nameKey: 'module.histogram-explorer.name',
    summaryKey: 'module.histogram-explorer.summary',
  },
  {
    id: 'focal-length',
    route: null,
    status: 'planned',
    category: 'optics',
    icon: 'camera',
    nameKey: 'module.focal-length.name',
    summaryKey: 'module.focal-length.summary',
  },
  {
    id: 'lens-comparison',
    route: null,
    status: 'planned',
    category: 'optics',
    icon: 'layers',
    nameKey: 'module.lens-comparison.name',
    summaryKey: 'module.lens-comparison.summary',
  },
  {
    id: 'sensor-size',
    route: null,
    status: 'planned',
    category: 'sensor',
    icon: 'gauge',
    nameKey: 'module.sensor-size.name',
    summaryKey: 'module.sensor-size.summary',
  },
  {
    id: 'color-temperature',
    route: null,
    status: 'planned',
    category: 'color',
    icon: 'thermometer',
    nameKey: 'module.color-temperature.name',
    summaryKey: 'module.color-temperature.summary',
  },
  {
    id: 'perspective',
    route: null,
    status: 'planned',
    category: 'optics',
    icon: 'frame',
    nameKey: 'module.perspective.name',
    summaryKey: 'module.perspective.summary',
  },
  {
    id: 'crop-factor',
    route: null,
    status: 'planned',
    category: 'sensor',
    icon: 'crop',
    nameKey: 'module.crop-factor.name',
    summaryKey: 'module.crop-factor.summary',
  },
  {
    id: 'camera-settings',
    route: null,
    status: 'planned',
    category: 'practice',
    icon: 'sliders',
    nameKey: 'module.camera-settings.name',
    summaryKey: 'module.camera-settings.summary',
  },
] as const satisfies readonly StudioModule[];

export const AVAILABLE_MODULES = STUDIO_MODULES.filter(
  (studioModule) => studioModule.status === 'available',
);

export const PLANNED_MODULES = STUDIO_MODULES.filter(
  (studioModule) => studioModule.status === 'planned',
);

export const MODULE_STATUS_KEYS: Record<StudioModuleStatus, TranslationKey> = {
  available: 'module.status.available',
  planned: 'module.status.planned',
};

export const MODULE_CATEGORY_KEYS: Record<StudioModuleCategory, TranslationKey> = {
  exposure: 'module.category.exposure',
  optics: 'module.category.optics',
  color: 'module.category.color',
  analysis: 'module.category.analysis',
  sensor: 'module.category.sensor',
  practice: 'module.category.practice',
};
