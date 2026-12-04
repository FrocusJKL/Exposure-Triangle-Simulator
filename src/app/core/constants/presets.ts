import { Preset } from '../models/preset.model';
import { PresetId } from '../models/scene.model';

export type { PresetId };

/**
 * Every preset pairs a scene with a technically sound starting exposure, so
 * the meter reads roughly zero before the user starts experimenting.
 */
export const PRESETS: readonly Preset[] = [
  {
    id: 'interior',
    nameKey: 'preset.interior.name',
    descriptionKey: 'preset.interior.description',
    sceneId: 'interior',
    settings: { iso: 800, aperture: 2.8, shutter: 1 / 60 },
  },
  {
    id: 'golden-hour',
    nameKey: 'preset.golden-hour.name',
    descriptionKey: 'preset.golden-hour.description',
    sceneId: 'golden-hour',
    settings: { iso: 100, aperture: 4, shutter: 1 / 250 },
  },
  {
    id: 'night',
    nameKey: 'preset.night.name',
    descriptionKey: 'preset.night.description',
    sceneId: 'night',
    settings: { iso: 3200, aperture: 1.4, shutter: 1 / 60 },
  },
  {
    id: 'portrait',
    nameKey: 'preset.portrait.name',
    descriptionKey: 'preset.portrait.description',
    sceneId: 'portrait',
    settings: { iso: 200, aperture: 2, shutter: 1 / 250 },
  },
  {
    id: 'landscape',
    nameKey: 'preset.landscape.name',
    descriptionKey: 'preset.landscape.description',
    sceneId: 'landscape',
    settings: { iso: 100, aperture: 8, shutter: 1 / 125 },
  },
  {
    id: 'sport',
    nameKey: 'preset.sport.name',
    descriptionKey: 'preset.sport.description',
    sceneId: 'sport',
    settings: { iso: 100, aperture: 2.8, shutter: 1 / 1000 },
  },
  {
    id: 'rain',
    nameKey: 'preset.rain.name',
    descriptionKey: 'preset.rain.description',
    sceneId: 'rain',
    settings: { iso: 200, aperture: 4, shutter: 1 / 60 },
  },
  {
    id: 'concert',
    nameKey: 'preset.concert.name',
    descriptionKey: 'preset.concert.description',
    sceneId: 'concert',
    settings: { iso: 3200, aperture: 2.8, shutter: 1 / 250 },
  },
];

export const PRESET_BY_ID: Record<PresetId, Preset> = PRESETS.reduce(
  (registry, preset) => ({ ...registry, [preset.id]: preset }),
  {} as Record<PresetId, Preset>,
);

export const DEFAULT_PRESET_ID: PresetId = 'portrait';

export const DEFAULT_SETTINGS = PRESET_BY_ID[DEFAULT_PRESET_ID].settings;
