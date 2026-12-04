import { ExposureAnalysis } from '../models/exposure.model';
import { resolveTeachingHint } from './hint.utils';

function analysisWith(exposureError: number): ExposureAnalysis {
  return {
    ev100: 0,
    exposureError,
    meterStops: exposureError,
    status: 'correct',
    brightness: 1,
    noise: 0,
    backgroundBlurPx: 0,
    midgroundBlurPx: 0,
    foregroundBlurPx: 0,
    motionBlurPx: 0,
  };
}

describe('teaching hints', () => {
  it('prioritises a severe exposure problem over parameter tips', () => {
    const hint = resolveTeachingHint(
      { iso: 6400, aperture: 1.4, shutter: 1 / 30 },
      analysisWith(2.5),
      'iso',
    );

    expect(hint.key).toBe('hints.overexposed');
    expect(hint.tone).toBe('caution');
  });

  it('explains ISO trade-offs', () => {
    expect(
      resolveTeachingHint({ iso: 6400, aperture: 4, shutter: 1 / 125 }, analysisWith(0), 'iso').key,
    ).toBe('hints.isoHigh');
    expect(
      resolveTeachingHint({ iso: 100, aperture: 4, shutter: 1 / 125 }, analysisWith(0), 'iso').key,
    ).toBe('hints.isoLow');
  });

  it('explains aperture trade-offs', () => {
    expect(
      resolveTeachingHint(
        { iso: 100, aperture: 1.4, shutter: 1 / 125 },
        analysisWith(0),
        'aperture',
      ).key,
    ).toBe('hints.apertureWide');
    expect(
      resolveTeachingHint({ iso: 100, aperture: 16, shutter: 1 / 125 }, analysisWith(0), 'aperture')
        .key,
    ).toBe('hints.apertureNarrow');
  });

  it('explains shutter trade-offs', () => {
    expect(
      resolveTeachingHint({ iso: 100, aperture: 4, shutter: 1 / 1000 }, analysisWith(0), 'shutter')
        .key,
    ).toBe('hints.shutterFast');
    expect(
      resolveTeachingHint({ iso: 100, aperture: 4, shutter: 1 / 15 }, analysisWith(0), 'shutter')
        .key,
    ).toBe('hints.shutterSlow');
  });

  it('welcomes the user before any interaction', () => {
    expect(
      resolveTeachingHint({ iso: 100, aperture: 4, shutter: 1 / 125 }, analysisWith(0), null).key,
    ).toBe('hints.welcome');
  });
});
