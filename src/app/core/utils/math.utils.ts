/** Small, dependency-free numeric helpers shared by the simulation models. */

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function round(value: number, decimals = 0): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/** Safe logarithm base 2 for strictly positive inputs. */
export function log2(value: number): number {
  return Math.log2(Math.max(value, Number.EPSILON));
}
