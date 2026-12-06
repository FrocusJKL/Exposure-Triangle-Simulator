/**
 * Repeating sensor-grain tiles.
 *
 * Both SVG turbulence tiles are rasterised once by the browser and repeated at
 * screen resolution, so the grain stays crisp at any viewport size. Only their
 * opacity changes with ISO; the textures themselves never re-render. The
 * luminance tile is fine and desaturated, the chroma tile is coarser and keeps
 * its colour for the speckles high ISOs produce.
 */
export const NOISE_TEXTURE_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.62' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * Coarser chroma-noise tile. It keeps the turbulence colour and is composited
 * with `mix-blend-mode: color`, so high ISOs gain the coloured speckles real
 * sensors show without shifting the overall luminance of the frame.
 */
export const CHROMA_NOISE_TEXTURE_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='c' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='1' seed='11' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23c)'/%3E%3C/svg%3E\")";
