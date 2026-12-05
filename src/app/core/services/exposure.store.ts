import { computed, Injectable, signal } from '@angular/core';
import { CORRECT_EXPOSURE_TOLERANCE, STOPS_BY_PARAMETER } from '../constants/exposure-stops';
import { DEFAULT_PRESET_ID, DEFAULT_SETTINGS, PRESET_BY_ID } from '../constants/presets';
import { SCENES } from '../constants/scenes';
import {
  ExposureAnalysis,
  ExposureParameter,
  ExposureSettings,
  ExposureStatus,
  ExifSummary,
  HistogramData,
} from '../models/exposure.model';
import { Preset } from '../models/preset.model';
import { PresetId } from '../models/scene.model';
import { blurPixelsAtDistance } from '../utils/dof.utils';
import { clampMeterStops, computeEv100, stopsToBrightness } from '../utils/ev.utils';
import { formatAperture, formatShutter } from '../utils/format.utils';
import { buildHistogram } from '../utils/histogram.utils';
import { resolveTeachingHint } from '../utils/hint.utils';
import { clamp } from '../utils/math.utils';
import { motionBlurPixels } from '../utils/motion.utils';
import { isoToNoise } from '../utils/noise.utils';
import { closestStopIndex, settingsEqual, stepStopValue } from '../utils/settings.utils';

/**
 * Single source of truth for the simulator.
 *
 * The store owns the three settings and the active scene, and exposes every
 * derived value as a `computed`. Components stay presentational: they read
 * signals and call intention-revealing actions, never re-implement physics.
 */
@Injectable({ providedIn: 'root' })
export class ExposureStore {
  private readonly _settings = signal<ExposureSettings>(DEFAULT_SETTINGS);
  private readonly _presetId = signal<PresetId>(DEFAULT_PRESET_ID);
  private readonly _lastAdjusted = signal<ExposureParameter | null>(null);
  private readonly _lockedParameter = signal<ExposureParameter | null>(null);

  readonly settings = this._settings.asReadonly();
  readonly presetId = this._presetId.asReadonly();
  readonly lastAdjusted = this._lastAdjusted.asReadonly();
  /** One control can be frozen to practise balancing with the other two. */
  readonly lockedParameter = this._lockedParameter.asReadonly();

  readonly scene = computed(() => SCENES[this._presetId()]);
  readonly preset = computed(() => PRESET_BY_ID[this._presetId()]);

  /** The preset only counts as active while the settings still match it. */
  readonly activePreset = computed<Preset | null>(() => {
    const preset = this.preset();
    return settingsEqual(preset.settings, this._settings()) ? preset : null;
  });

  readonly ev100 = computed(() => computeEv100(this._settings()));

  readonly exposureError = computed(() => this.scene().ev100 - this.ev100());

  readonly meterStops = computed(() => clampMeterStops(this.exposureError()));

  /** Meter needle position as a percentage, 0 = −3 EV, 100 = +3 EV. */
  readonly meterPercent = computed(() => ((this.meterStops() + 3) / 6) * 100);

  readonly status = computed<ExposureStatus>(() => {
    const error = this.exposureError();
    if (error > CORRECT_EXPOSURE_TOLERANCE) {
      return 'over';
    }
    if (error < -CORRECT_EXPOSURE_TOLERANCE) {
      return 'under';
    }
    return 'correct';
  });

  readonly analysis = computed<ExposureAnalysis>(() => {
    const settings = this._settings();
    const scene = this.scene();
    const ev100 = this.ev100();
    const exposureError = scene.ev100 - ev100;

    return {
      ev100,
      exposureError,
      meterStops: clampMeterStops(exposureError),
      status: this.status(),
      brightness: stopsToBrightness(exposureError),
      noise: isoToNoise(settings.iso),
      backgroundBlurPx: blurPixelsAtDistance(
        scene.backgroundDistanceM,
        scene.subjectDistanceM,
        settings.aperture,
        scene.focalLengthMm,
      ),
      midgroundBlurPx: blurPixelsAtDistance(
        scene.midgroundDistanceM,
        scene.subjectDistanceM,
        settings.aperture,
        scene.focalLengthMm,
      ),
      foregroundBlurPx: blurPixelsAtDistance(
        scene.foregroundDistanceM,
        scene.subjectDistanceM,
        settings.aperture,
        scene.focalLengthMm,
      ),
      motionBlurPx: motionBlurPixels(
        scene.subjectSpeedMps,
        settings.shutter,
        scene.focalLengthMm,
        scene.subjectDistanceM,
      ),
    };
  });

  readonly histogram = computed<HistogramData>(() => {
    const analysis = this.analysis();
    return buildHistogram(analysis.exposureError, analysis.noise);
  });

  readonly exif = computed<ExifSummary>(() => {
    const settings = this._settings();
    return {
      iso: settings.iso,
      apertureLabel: formatAperture(settings.aperture),
      shutterLabel: formatShutter(settings.shutter),
      focalLengthMm: this.scene().focalLengthMm,
      exposureCompensation: this.exposureError(),
    };
  });

  readonly hint = computed(() =>
    resolveTeachingHint(this._settings(), this.analysis(), this._lastAdjusted()),
  );

  readonly isBalanced = computed(() => this.status() === 'correct');

  /** Replaces a single control with an exact stop value. */
  setParameter(parameter: ExposureParameter, value: number): void {
    if (this._lockedParameter() === parameter) {
      return;
    }

    this._settings.update((current) => {
      switch (parameter) {
        case 'iso':
          return { ...current, iso: value };
        case 'aperture':
          return { ...current, aperture: value };
        case 'shutter':
          return { ...current, shutter: value };
        default:
          return current;
      }
    });
    this._lastAdjusted.set(parameter);
  }

  /** Moves one full stop in the given direction. */
  nudge(parameter: ExposureParameter, direction: -1 | 1): void {
    const nextValue = stepStopValue(parameter, this._settings()[parameter], direction);
    this.setParameter(parameter, nextValue);
  }

  /** Whether another stop exists in the requested direction. */
  canStep(parameter: ExposureParameter, direction: -1 | 1): boolean {
    const stops = STOPS_BY_PARAMETER[parameter];
    const index = closestStopIndex(stops, this._settings()[parameter]);
    const nextIndex = clamp(index + direction, 0, stops.length - 1);
    return nextIndex !== index;
  }

  applyPreset(presetId: PresetId): void {
    const preset = PRESET_BY_ID[presetId];
    this._presetId.set(preset.id);
    this._settings.set(preset.settings);
    this._lastAdjusted.set(null);
    this._lockedParameter.set(null);
  }

  /**
   * Freezes one control, or releases it when it is already locked. Only one
   * parameter can be locked at a time; presets and resets release the lock.
   */
  toggleLock(parameter: ExposureParameter): void {
    this._lockedParameter.update((current) => (current === parameter ? null : parameter));
  }

  reset(): void {
    this.applyPreset(DEFAULT_PRESET_ID);
  }
}
