import { motionBlurPixels } from './motion.utils';

describe('motion blur model', () => {
  it('freezes the subject with a fast shutter', () => {
    const fast = motionBlurPixels(5, 1 / 1000, 50, 3);
    const slow = motionBlurPixels(5, 1 / 60, 50, 3);

    expect(fast).toBeLessThan(3);
    expect(slow).toBeGreaterThan(fast * 10);
  });

  it('does not blur a static subject', () => {
    expect(motionBlurPixels(0, 1 / 30, 50, 3)).toBe(0);
  });

  it('never exceeds the visual cap', () => {
    expect(motionBlurPixels(100, 30, 200, 1)).toBeLessThanOrEqual(48);
  });

  it('returns zero for invalid inputs', () => {
    expect(motionBlurPixels(5, 0, 50, 3)).toBe(0);
    expect(motionBlurPixels(5, 1 / 60, 50, 0)).toBe(0);
  });
});
