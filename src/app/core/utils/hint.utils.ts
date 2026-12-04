import { ExposureAnalysis, ExposureParameter, ExposureSettings } from '../models/exposure.model';
import { TeachingHint } from '../models/preset.model';

/**
 * Chooses the single most useful piece of feedback for the current state.
 * Copy stays short and lives in the translation dictionaries.
 */
export function resolveTeachingHint(
  settings: ExposureSettings,
  analysis: ExposureAnalysis,
  lastAdjusted: ExposureParameter | null,
): TeachingHint {
  if (analysis.exposureError > 1.5) {
    return { key: 'hints.overexposed', tone: 'caution' };
  }

  if (analysis.exposureError < -1.5) {
    return { key: 'hints.underexposed', tone: 'caution' };
  }

  switch (lastAdjusted) {
    case 'iso':
      return settings.iso >= 1600
        ? { key: 'hints.isoHigh', tone: 'caution' }
        : { key: 'hints.isoLow', tone: 'neutral' };
    case 'aperture':
      if (settings.aperture <= 2.8) {
        return { key: 'hints.apertureWide', tone: 'neutral' };
      }
      if (settings.aperture >= 11) {
        return { key: 'hints.apertureNarrow', tone: 'neutral' };
      }
      return { key: 'hints.balanced', tone: 'positive' };
    case 'shutter':
      if (settings.shutter <= 1 / 500) {
        return { key: 'hints.shutterFast', tone: 'neutral' };
      }
      if (settings.shutter >= 1 / 30) {
        return { key: 'hints.shutterSlow', tone: 'caution' };
      }
      return { key: 'hints.balanced', tone: 'positive' };
    default:
      return { key: 'hints.welcome', tone: 'neutral' };
  }
}
