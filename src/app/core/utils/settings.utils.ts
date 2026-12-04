import { STOPS_BY_PARAMETER } from '../constants/exposure-stops';
import { ExposureParameter, ExposureSettings, ExposureStop } from '../models/exposure.model';
import { clamp, log2 } from './math.utils';

/**
 * Index of the stop closest to `value`, compared in logarithmic space so that
 * shutter speeds and apertures are compared by photographic distance rather
 * than arithmetic difference.
 */
export function closestStopIndex(stops: readonly ExposureStop[], value: number): number {
  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;

  stops.forEach((stop, index) => {
    const distance = Math.abs(log2(stop.value / value));
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  });

  return bestIndex;
}

/** Moves one full stop in `direction`, clamped to the available series. */
export function stepStopValue(
  parameter: ExposureParameter,
  currentValue: number,
  direction: -1 | 1,
): number {
  const stops = STOPS_BY_PARAMETER[parameter];
  const currentIndex = closestStopIndex(stops, currentValue);
  const nextIndex = clamp(currentIndex + direction, 0, stops.length - 1);
  return stops[nextIndex].value;
}

export function settingsEqual(a: ExposureSettings, b: ExposureSettings): boolean {
  return a.iso === b.iso && a.aperture === b.aperture && a.shutter === b.shutter;
}
