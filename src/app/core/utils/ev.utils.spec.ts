import {
  clampMeterStops,
  computeEv100,
  computeExposureError,
  formatStops,
  stopsToBrightness,
} from './ev.utils';

describe('EV utilities', () => {
  it('matches the Sunny 16 reference exposure', () => {
    const ev = computeEv100({ iso: 100, aperture: 16, shutter: 1 / 125 });
    expect(ev).toBeCloseTo(14.97, 1);
  });

  it('lowers the EV100 of the settings when ISO increases', () => {
    const base = computeEv100({ iso: 100, aperture: 4, shutter: 1 / 125 });
    const pushed = computeEv100({ iso: 400, aperture: 4, shutter: 1 / 125 });
    expect(base - pushed).toBeCloseTo(2, 5);
  });

  it('reports overexposure as a positive error', () => {
    const error = computeExposureError(12, { iso: 400, aperture: 5.6, shutter: 1 / 125 });
    expect(error).toBeCloseTo(2.06, 1);
  });

  it('clamps the meter to the ±3 EV scale', () => {
    expect(clampMeterStops(5.4)).toBe(3);
    expect(clampMeterStops(-7)).toBe(-3);
    expect(clampMeterStops(0.7)).toBe(0.7);
  });

  it('maps zero stops to unchanged brightness and keeps extremes bounded', () => {
    expect(stopsToBrightness(0)).toBe(1);
    expect(stopsToBrightness(3)).toBeGreaterThan(1);
    expect(stopsToBrightness(-3)).toBeLessThan(1);
    expect(stopsToBrightness(9)).toBeLessThanOrEqual(3);
  });

  it('formats signed stop values for the readout', () => {
    expect(formatStops(0)).toBe('0.0');
    expect(formatStops(1.26)).toBe('+1.3');
    expect(formatStops(-0.7)).toBe('−0.7');
  });
});
