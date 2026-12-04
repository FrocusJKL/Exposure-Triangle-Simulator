import { REFERENCE_VIEWPORT_WIDTH_PX, FULL_FRAME_WIDTH_MM } from './dof.utils';
import { clamp } from './math.utils';

/** Longest motion trail rendered, in CSS pixels. */
const MAX_MOTION_BLUR_PX = 48;

/**
 * Length of the motion trail left by a subject moving across the frame.
 *
 * The sensor-plane speed of the subject is `v · f / d`. Multiplying by the
 * exposure time gives the distance travelled during the exposure; the panning
 * factor models a photographer partially tracking the subject.
 */
export function motionBlurPixels(
  speedMps: number,
  shutterSeconds: number,
  focalLengthMm: number,
  distanceM: number,
  sensorWidthMm = FULL_FRAME_WIDTH_MM,
  viewportWidthPx = REFERENCE_VIEWPORT_WIDTH_PX,
  panningFactor = 0.65,
): number {
  if (distanceM <= 0 || shutterSeconds <= 0) {
    return 0;
  }

  const sensorSpeedMmPerSecond = (speedMps * focalLengthMm) / distanceM;
  const pixelsPerMm = viewportWidthPx / sensorWidthMm;
  const trail = sensorSpeedMmPerSecond * shutterSeconds * pixelsPerMm * panningFactor;

  return clamp(trail, 0, MAX_MOTION_BLUR_PX);
}
