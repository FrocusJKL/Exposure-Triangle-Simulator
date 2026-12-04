/**
 * Repeating sensor-grain tile.
 *
 * A 140 px SVG turbulence tile is rasterised once by the browser and repeated
 * at screen resolution, so the grain stays crisp at any viewport size. Only the
 * overlay opacity changes with ISO; the texture itself never re-renders.
 */
export const NOISE_TEXTURE_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")";
