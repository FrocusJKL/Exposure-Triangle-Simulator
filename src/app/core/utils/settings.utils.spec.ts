import { APERTURE_STOPS, ISO_STOPS, SHUTTER_STOPS } from '../constants/exposure-stops';
import { closestStopIndex, settingsEqual, stepStopValue } from './settings.utils';

describe('stop utilities', () => {
  it('finds the closest stop in logarithmic space', () => {
    expect(closestStopIndex(SHUTTER_STOPS, 1 / 125)).toBe(12);
    expect(closestStopIndex(APERTURE_STOPS, 2.8)).toBe(2);
    expect(closestStopIndex(ISO_STOPS, 400)).toBe(2);
  });

  it('steps one full stop in both directions', () => {
    expect(stepStopValue('iso', 400, 1)).toBe(800);
    expect(stepStopValue('iso', 400, -1)).toBe(200);
    expect(stepStopValue('aperture', 2.8, 1)).toBe(4);
    expect(stepStopValue('shutter', 1 / 125, -1)).toBe(1 / 60);
  });

  it('clamps at the edges of each series', () => {
    expect(stepStopValue('iso', 100, -1)).toBe(100);
    expect(stepStopValue('iso', 12800, 1)).toBe(12800);
    expect(stepStopValue('aperture', 22, 1)).toBe(22);
    expect(stepStopValue('shutter', 1 / 4000, 1)).toBe(1 / 4000);
  });

  it('compares settings by value', () => {
    expect(
      settingsEqual(
        { iso: 200, aperture: 2, shutter: 1 / 250 },
        { iso: 200, aperture: 2, shutter: 1 / 250 },
      ),
    ).toBeTrue();
    expect(
      settingsEqual(
        { iso: 200, aperture: 2, shutter: 1 / 250 },
        { iso: 400, aperture: 2, shutter: 1 / 250 },
      ),
    ).toBeFalse();
  });
});
