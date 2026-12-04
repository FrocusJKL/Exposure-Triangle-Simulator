/** The three creative controls that form the exposure triangle. */
export type ExposureParameter = 'iso' | 'aperture' | 'shutter';

/** Relative exposure state derived from the scene and the current settings. */
export type ExposureStatus = 'under' | 'correct' | 'over';

/**
 * A discrete camera setting. `value` is the canonical number used by the
 * simulation (ISO speed, f-number or shutter time in seconds) and `label` is
 * the human-readable representation shown in the UI.
 */
export interface ExposureStop {
  readonly value: number;
  readonly label: string;
}

/** The current position of the three controls. */
export interface ExposureSettings {
  readonly iso: number;
  readonly aperture: number;
  /** Shutter time in seconds. */
  readonly shutter: number;
}

/**
 * Everything the visual layer needs to render a frame. All values are derived
 * from `ExposureSettings` + `SceneProfile`, never stored independently.
 */
export interface ExposureAnalysis {
  /** EV of the current settings normalised to ISO 100. */
  readonly ev100: number;
  /** Exposure error in stops. Positive means overexposed. */
  readonly exposureError: number;
  /** `exposureError` clamped to the ±3 EV range of a camera meter. */
  readonly meterStops: number;
  readonly status: ExposureStatus;
  /** Multiplier applied to the rendered frame (tone-mapped, not physical). */
  readonly brightness: number;
  /** Normalised sensor noise, 0 (ISO 100) to 1 (ISO 12800). */
  readonly noise: number;
  readonly backgroundBlurPx: number;
  readonly midgroundBlurPx: number;
  readonly foregroundBlurPx: number;
  readonly motionBlurPx: number;
}

/** Simplified luminance distribution used by the histogram panel. */
export interface HistogramData {
  readonly bins: readonly number[];
  readonly clippedShadows: number;
  readonly clippedHighlights: number;
}

/** Lightroom-style summary of the current exposure. */
export interface ExifSummary {
  readonly iso: number;
  readonly apertureLabel: string;
  readonly shutterLabel: string;
  readonly focalLengthMm: number;
  /** Exposure compensation implied by the meter, in stops. */
  readonly exposureCompensation: number;
}
