import { buildHistogram, HISTOGRAM_BINS } from './histogram.utils';

describe('histogram model', () => {
  it('returns 64 normalised bins', () => {
    const histogram = buildHistogram(0, 0);

    expect(histogram.bins.length).toBe(HISTOGRAM_BINS);
    expect(Math.max(...histogram.bins)).toBe(1);
    expect(histogram.bins.every((bin) => bin >= 0 && bin <= 1)).toBeTrue();
  });

  it('clips highlights when the frame is overexposed', () => {
    const histogram = buildHistogram(4, 0);

    expect(histogram.clippedHighlights).toBeGreaterThan(0.05);
    expect(histogram.clippedHighlights).toBeGreaterThan(histogram.clippedShadows);
  });

  it('clips shadows when the frame is underexposed', () => {
    const histogram = buildHistogram(-4, 0);

    expect(histogram.clippedShadows).toBeGreaterThan(0.05);
    expect(histogram.clippedShadows).toBeGreaterThan(histogram.clippedHighlights);
  });

  it('keeps clipping fractions normalised to the full tonal mass', () => {
    const histogram = buildHistogram(10, 0);

    expect(histogram.clippedHighlights).toBeLessThan(0.6);
    expect(histogram.clippedHighlights).toBeGreaterThan(0.1);
  });

  it('does not clip a correctly exposed frame', () => {
    const histogram = buildHistogram(0, 0.3);

    expect(histogram.clippedShadows).toBe(0);
    expect(histogram.clippedHighlights).toBe(0);
  });
});
