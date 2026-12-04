import { ISO_STOPS } from '../constants/exposure-stops';
import { clamp, log2 } from './math.utils';

const MIN_ISO = ISO_STOPS[0].value;
const MAX_ISO = ISO_STOPS[ISO_STOPS.length - 1].value;

/**
 * Normalised sensor noise for an ISO value.
 *
 * The curve is logarithmic in ISO (each stop adds the same amount of
 * amplification) but perceptually weighted: a 1.8 exponent keeps low ISOs
 * visually clean and concentrates the grain in the upper half of the range,
 * which matches how modern sensors behave in practice.
 */
export function isoToNoise(iso: number): number {
  const stops = log2(Math.max(iso, MIN_ISO) / MIN_ISO) / log2(MAX_ISO / MIN_ISO);
  return clamp(stops ** 1.8, 0, 1);
}
