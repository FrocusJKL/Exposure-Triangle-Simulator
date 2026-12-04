/** Presentation helpers for camera values. Locale-independent by design. */

export function formatAperture(fNumber: number): string {
  return `f/${fNumber}`;
}

/** Formats a shutter time in seconds the way a camera would display it. */
export function formatShutter(seconds: number): string {
  if (seconds >= 1) {
    return `${Number(seconds.toFixed(1))}"`;
  }
  return `1/${Math.round(1 / seconds)}`;
}

export function formatIso(iso: number): string {
  return `${iso}`;
}

export function formatFocalLength(focalLengthMm: number): string {
  return `${focalLengthMm} mm`;
}

export function formatEv(ev: number): string {
  return ev.toFixed(1);
}
