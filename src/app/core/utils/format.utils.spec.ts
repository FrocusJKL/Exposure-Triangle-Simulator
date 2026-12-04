import { formatAperture, formatFocalLength, formatShutter } from './format.utils';

describe('camera value formatting', () => {
  it('formats shutter times like a camera display', () => {
    expect(formatShutter(1 / 125)).toBe('1/125');
    expect(formatShutter(1 / 2)).toBe('1/2');
    expect(formatShutter(1)).toBe('1"');
    expect(formatShutter(30)).toBe('30"');
  });

  it('formats aperture and focal length', () => {
    expect(formatAperture(2.8)).toBe('f/2.8');
    expect(formatFocalLength(35)).toBe('35 mm');
  });
});
