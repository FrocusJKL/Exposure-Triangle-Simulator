/**
 * Colour palette for the layered SVG scene.
 *
 * Palettes are pure presentation: the scene profile owns distances, EV and
 * motion, while the palette only decides how that scene is lit. Keeping them
 * separate means a new lighting mood never touches the physics.
 */
export interface ScenePalette {
  readonly skyTop: string;
  readonly skyBottom: string;
  readonly sun: string;
  readonly sunGlow: string;
  readonly cloud: string;
  readonly cloudOpacity: number;
  readonly starOpacity: number;
  readonly farBuilding: string;
  readonly midBuilding: string;
  readonly window: string;
  readonly windowLit: number;
  readonly roadTop: string;
  readonly roadBottom: string;
  readonly sidewalk: string;
  readonly lane: string;
  readonly tree: string;
  readonly treeDark: string;
  readonly lamp: string;
  readonly lampGlow: string;
  readonly subject: string;
  readonly subjectDark: string;
  readonly carA: string;
  readonly carB: string;
  readonly carDark: string;
  /** CSS gradient used as a soft-light colour grade over the frame. */
  readonly grade: string;
  readonly gradeOpacity: number;
  readonly vignette: number;
  readonly rainOpacity: number;
}
