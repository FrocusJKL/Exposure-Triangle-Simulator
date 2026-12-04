import { HistogramData } from '../models/exposure.model';
import { clamp } from './math.utils';

export const HISTOGRAM_BINS = 64;

const BASE_SHADOW_CENTER = 0.34;
const BASE_HIGHLIGHT_CENTER = 0.67;

function gaussian(value: number, center: number, width: number): number {
  const distance = (value - center) / width;
  return Math.exp(-0.5 * distance * distance);
}

/** A plausible two-peak luminance distribution for the master scene. */
function sceneLuminance(value: number, width: number): number {
  return (
    0.62 * gaussian(value, BASE_SHADOW_CENTER, width) +
    0.38 * gaussian(value, BASE_HIGHLIGHT_CENTER, width * 0.82) +
    0.04
  );
}

/**
 * Builds a deterministic histogram from the exposure error and ISO noise.
 *
 * The scene distribution is shifted by the exposure error: brighter frames push
 * mass towards the highlights and eventually clip there, darker frames pile up
 * against the shadows. Noise widens both peaks.
 */
export function buildHistogram(exposureError: number, noise: number): HistogramData {
  const shift = clamp(exposureError * 0.085, -0.42, 0.42);
  const width = 0.15 + noise * 0.09;
  const bins = new Array<number>(HISTOGRAM_BINS).fill(0);

  for (let index = 0; index < HISTOGRAM_BINS; index += 1) {
    const position = (index + 0.5) / HISTOGRAM_BINS;
    const source = position - shift;
    bins[index] = source >= 0 && source <= 1 ? sceneLuminance(source, width) : 0;
  }

  // Mass pushed outside [0, 1] piles up on the corresponding edge, mirroring
  // how a real sensor clips shadows and highlights.
  let totalMass = 0;
  let clippedShadows = 0;
  let clippedHighlights = 0;
  const samples = 256;
  for (let sample = 0; sample < samples; sample += 1) {
    const source = (sample + 0.5) / samples;
    const mass = sceneLuminance(source, width) / samples;
    totalMass += mass;
    if (shift > 0 && source > 1 - shift) {
      clippedHighlights += mass;
    } else if (shift < 0 && source < -shift) {
      clippedShadows += mass;
    }
  }

  if (clippedHighlights > 0) {
    bins[HISTOGRAM_BINS - 1] += clippedHighlights * HISTOGRAM_BINS;
  }
  if (clippedShadows > 0) {
    bins[0] += clippedShadows * HISTOGRAM_BINS;
  }

  const max = Math.max(...bins) || 1;
  const total = totalMass || 1;

  return {
    bins: bins.map((value) => Math.round((value / max) * 1000) / 1000),
    clippedShadows: Math.round((clippedShadows / total) * 1000) / 1000,
    clippedHighlights: Math.round((clippedHighlights / total) * 1000) / 1000,
  };
}
