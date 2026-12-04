import { isoToNoise } from './noise.utils';

describe('ISO noise model', () => {
  it('starts clean at ISO 100', () => {
    expect(isoToNoise(100)).toBe(0);
  });

  it('reaches full noise at the highest stop', () => {
    expect(isoToNoise(12800)).toBe(1);
  });

  it('grows monotonically with ISO', () => {
    const values = [100, 400, 1600, 6400, 12800].map((iso) => isoToNoise(iso));
    const sorted = [...values].sort((a, b) => a - b);
    expect(values).toEqual(sorted);
  });

  it('is normalised between 0 and 1', () => {
    expect(isoToNoise(1)).toBe(0);
    expect(isoToNoise(1_000_000)).toBe(1);
  });

  it('keeps low ISOs visually clean', () => {
    expect(isoToNoise(200)).toBeLessThan(0.1);
    expect(isoToNoise(400)).toBeLessThan(0.2);
  });
});
