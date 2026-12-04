import { METER_MAX_STOPS, METER_MIN_STOPS } from '../constants/exposure-stops';
import { ExposureSettings } from '../models/exposure.model';
import { clamp, log2 } from './math.utils';

/**
 * Exposure value of the current settings, normalised to ISO 100.
 *
 *   EV100 = log2(N² / t) − log2(ISO / 100)
 *
 * Raising ISO lowers the EV100 of the settings, which is exactly why a higher
 * ISO can expose a darker scene with the same aperture and shutter.
 */
export function computeEv100({ iso, aperture, shutter }: ExposureSettings): number {
  return log2((aperture * aperture) / shutter) - log2(iso / 100);
}

/**
 * Difference between the light the scene provides and the light the settings
 * admit. Positive values are overexposed, negative values underexposed.
 */
export function computeExposureError(sceneEv100: number, settings: ExposureSettings): number {
  return sceneEv100 - computeEv100(settings);
}

/** Clamps an exposure error to the physical range of a camera meter. */
export function clampMeterStops(stops: number): number {
  return clamp(stops, METER_MIN_STOPS, METER_MAX_STOPS);
}

/**
 * Maps stops of error to a display brightness multiplier. The 0.6 exponent is
 * a deliberate tone-mapping choice: it keeps ±3 EV visible without blowing the
 * rendered frame to pure white or black.
 */
export function stopsToBrightness(stops: number): number {
  return clamp(2 ** (clamp(stops, METER_MIN_STOPS, METER_MAX_STOPS) * 0.6), 0.3, 3);
}

/** Formats a stop value with an explicit sign, e.g. `+1.3`, `−0.7`, `0.0`. */
export function formatStops(stops: number): string {
  const rounded = Math.round(stops * 10) / 10;
  if (Math.abs(rounded) < 0.05) {
    return '0.0';
  }
  const sign = rounded > 0 ? '+' : '−';
  return `${sign}${Math.abs(rounded).toFixed(1)}`;
}
