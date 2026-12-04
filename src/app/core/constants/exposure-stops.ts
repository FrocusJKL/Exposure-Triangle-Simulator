import { ExposureParameter, ExposureStop } from '../models/exposure.model';

/** ISO stops, one full stop apart. */
export const ISO_STOPS: readonly ExposureStop[] = [
  { value: 100, label: '100' },
  { value: 200, label: '200' },
  { value: 400, label: '400' },
  { value: 800, label: '800' },
  { value: 1600, label: '1600' },
  { value: 3200, label: '3200' },
  { value: 6400, label: '6400' },
  { value: 12800, label: '12800' },
];

/** Full-stop aperture series, from wide open to closed down. */
export const APERTURE_STOPS: readonly ExposureStop[] = [
  { value: 1.4, label: 'f/1.4' },
  { value: 2, label: 'f/2' },
  { value: 2.8, label: 'f/2.8' },
  { value: 4, label: 'f/4' },
  { value: 5.6, label: 'f/5.6' },
  { value: 8, label: 'f/8' },
  { value: 11, label: 'f/11' },
  { value: 16, label: 'f/16' },
  { value: 22, label: 'f/22' },
];

/**
 * Shutter speeds in seconds, ordered from slowest to fastest. The `value` is
 * the exposure time, which is what the EV and motion models consume.
 */
export const SHUTTER_STOPS: readonly ExposureStop[] = [
  { value: 30, label: '30"' },
  { value: 15, label: '15"' },
  { value: 8, label: '8"' },
  { value: 4, label: '4"' },
  { value: 2, label: '2"' },
  { value: 1, label: '1"' },
  { value: 1 / 2, label: '1/2' },
  { value: 1 / 4, label: '1/4' },
  { value: 1 / 8, label: '1/8' },
  { value: 1 / 15, label: '1/15' },
  { value: 1 / 30, label: '1/30' },
  { value: 1 / 60, label: '1/60' },
  { value: 1 / 125, label: '1/125' },
  { value: 1 / 250, label: '1/250' },
  { value: 1 / 500, label: '1/500' },
  { value: 1 / 1000, label: '1/1000' },
  { value: 1 / 2000, label: '1/2000' },
  { value: 1 / 4000, label: '1/4000' },
];

export const STOPS_BY_PARAMETER: Record<ExposureParameter, readonly ExposureStop[]> = {
  iso: ISO_STOPS,
  aperture: APERTURE_STOPS,
  shutter: SHUTTER_STOPS,
};

/** The camera meter spans ±3 EV in third-stop increments. */
export const METER_MIN_STOPS = -3;
export const METER_MAX_STOPS = 3;
export const METER_TICKS: readonly number[] = [-3, -2, -1, 0, 1, 2, 3];

/** A scene is considered correctly exposed inside this tolerance. */
export const CORRECT_EXPOSURE_TOLERANCE = 0.25;
