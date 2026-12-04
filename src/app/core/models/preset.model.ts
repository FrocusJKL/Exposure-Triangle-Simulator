import { PresetId } from './scene.model';
import { TranslationKey } from '../i18n/translations';
import { ExposureSettings } from './exposure.model';

/** A curated scenario that sets both the scene light and a balanced exposure. */
export interface Preset {
  readonly id: PresetId;
  readonly nameKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly sceneId: PresetId;
  readonly settings: ExposureSettings;
}

/** Tone of a teaching hint, mapped to a semantic colour in the UI. */
export type HintTone = 'neutral' | 'positive' | 'caution';

export interface TeachingHint {
  readonly key: TranslationKey;
  readonly tone: HintTone;
}
