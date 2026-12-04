import { blurPixelsAtDistance, circleOfConfusionMm } from './dof.utils';

describe('depth of field model', () => {
  it('produces no blur at the focus plane', () => {
    expect(circleOfConfusionMm(3, 3, 1.4, 50)).toBe(0);
    expect(blurPixelsAtDistance(3, 3, 1.4, 50)).toBe(0);
  });

  it('blurs the background far more with a wide aperture', () => {
    const wideOpen = blurPixelsAtDistance(25, 3, 1.4, 50);
    const closedDown = blurPixelsAtDistance(25, 3, 16, 50);

    expect(wideOpen).toBeGreaterThan(5);
    expect(wideOpen).toBeGreaterThan(closedDown * 5);
  });

  it('softens foreground elements at wide apertures', () => {
    expect(blurPixelsAtDistance(0.8, 3, 1.4, 50)).toBeGreaterThan(1);
  });

  it('keeps the rendered blur within the visual cap', () => {
    expect(blurPixelsAtDistance(1000, 0.5, 1.4, 200)).toBeLessThanOrEqual(40);
  });

  it('returns zero for invalid distances', () => {
    expect(circleOfConfusionMm(0.01, 3, 2, 50)).toBe(0);
    expect(blurPixelsAtDistance(3, 0.01, 2, 50)).toBe(0);
  });
});
