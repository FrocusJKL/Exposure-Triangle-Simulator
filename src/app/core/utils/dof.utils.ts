import { clamp } from './math.utils';

/** Full-frame sensor width used as the reference for circle-of-confusion maths. */
export const FULL_FRAME_WIDTH_MM = 36;

/** Logical width of the rendered scene, in CSS pixels. */
export const REFERENCE_VIEWPORT_WIDTH_PX = 1500;

/** Upper bound so a very fast lens cannot blur the frame into mush. */
const MAX_BLUR_PX = 40;

/**
 * Circle of confusion produced by a point at `distanceM` when focus is set at
 * `focusM`.
 *
 *   c = (f² / N) · |d − s| / (d · (s − f))
 *
 * All distances are converted to millimetres to keep the result in mm, which is
 * then scaled to the viewport.
 */
export function circleOfConfusionMm(
  distanceM: number,
  focusM: number,
  aperture: number,
  focalLengthMm: number,
): number {
  const distance = distanceM * 1000;
  const focus = focusM * 1000;
  const focal = focalLengthMm;

  if (distance <= focal || focus <= focal || aperture <= 0) {
    return 0;
  }

  return ((focal * focal) / aperture) * (Math.abs(distance - focus) / (distance * (focus - focal)));
}

/** Converts a circle of confusion into a blur radius for the rendered scene. */
export function blurPixelsAtDistance(
  distanceM: number,
  focusM: number,
  aperture: number,
  focalLengthMm: number,
  sensorWidthMm = FULL_FRAME_WIDTH_MM,
  viewportWidthPx = REFERENCE_VIEWPORT_WIDTH_PX,
): number {
  const cocMm = circleOfConfusionMm(distanceM, focusM, aperture, focalLengthMm);
  const pixels = (cocMm / sensorWidthMm) * viewportWidthPx;
  return clamp(pixels, 0, MAX_BLUR_PX);
}
