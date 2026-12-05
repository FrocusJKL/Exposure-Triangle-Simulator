import { TranslationKey } from '../i18n/translations';

/** Preset identifiers double as scene identifiers: one scene per scenario. */
export type PresetId =
  'interior' | 'golden-hour' | 'night' | 'portrait' | 'landscape' | 'sport' | 'rain' | 'concert';

/** Dominant light quality of a scene. Drives the lighting overlay. */
export type SceneLighting =
  'daylight' | 'overcast' | 'golden' | 'tungsten' | 'neon' | 'stage' | 'rain' | 'soft';

/** Layered illustration used by the scene viewport. */
export type SceneVisual = 'street' | 'landscape' | 'interior' | 'stage';

/**
 * Physical description of a scene. Distances are expressed in metres and are
 * used by the depth-of-field model; they are not pixel values.
 */
export interface SceneProfile {
  readonly id: PresetId;
  readonly nameKey: TranslationKey;
  /** Illustration that renders this scene. */
  readonly visual: SceneVisual;
  /** Scene luminance expressed as EV at ISO 100. */
  readonly ev100: number;
  readonly focalLengthMm: number;
  /** Focus distance: the subject is always the focus point. */
  readonly subjectDistanceM: number;
  readonly backgroundDistanceM: number;
  /** Street furniture, trees and lamps sit between the subject and the skyline. */
  readonly midgroundDistanceM: number;
  readonly foregroundDistanceM: number;
  /** Lateral speed of the subject, used by the motion-blur model. */
  readonly subjectSpeedMps: number;
  /** Whether the master scene renders the moving subject. */
  readonly showSubject: boolean;
  readonly lighting: SceneLighting;
  readonly temperatureK: number;
}
