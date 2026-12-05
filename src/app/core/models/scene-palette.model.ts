import { SceneVisual } from './scene.model';

/**
 * Colour palette for a layered SVG scene.
 *
 * Palettes are pure presentation: the scene profile owns distances, EV and
 * motion, while the palette only decides how that scene is lit. Each visual
 * shares the common sky/grade fields and adds the colours its own layers need.
 */
export interface BaseScenePalette {
  readonly skyTop: string;
  readonly skyBottom: string;
  readonly sun: string;
  readonly sunGlow: string;
  readonly cloud: string;
  readonly cloudOpacity: number;
  readonly starOpacity: number;
  readonly lampGlow: string;
  /** CSS gradient used as a soft-light colour grade over the frame. */
  readonly grade: string;
  readonly gradeOpacity: number;
  readonly vignette: number;
  readonly rainOpacity: number;
}

/** Urban street: pedestrian, cars, skyline and street furniture. */
export interface StreetScenePalette extends BaseScenePalette {
  readonly visual: 'street';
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
  readonly subject: string;
  readonly subjectDark: string;
  readonly carA: string;
  readonly carB: string;
  readonly carDark: string;
}

/** Lakeside landscape: mountains, water, meadow, flowers and a pier. */
export interface LandscapeScenePalette extends BaseScenePalette {
  readonly visual: 'landscape';
  readonly mountainFar: string;
  readonly mountainNear: string;
  readonly mountainSnow: string;
  readonly hillFar: string;
  readonly hillNear: string;
  readonly water: string;
  readonly waterGlint: string;
  readonly meadow: string;
  readonly meadowDark: string;
  readonly foliage: string;
  readonly foliageDark: string;
  readonly bloomA: string;
  readonly bloomB: string;
  readonly bloomC: string;
  readonly cabin: string;
  readonly cabinRoof: string;
  readonly trunk: string;
}

/** Interior/portrait: window light, furniture, plant and a seated subject. */
export interface InteriorScenePalette extends BaseScenePalette {
  readonly visual: 'interior';
  readonly wallTop: string;
  readonly wallBottom: string;
  readonly floor: string;
  readonly skirting: string;
  readonly windowLight: string;
  readonly windowViewTop: string;
  readonly windowViewBottom: string;
  readonly curtain: string;
  readonly furniture: string;
  readonly furnitureDark: string;
  readonly plant: string;
  readonly plantDark: string;
  readonly frame: string;
  readonly accent: string;
  readonly subject: string;
  readonly subjectDark: string;
}

/** Concert stage: truss, beams, speakers, performer and crowd. */
export interface StageScenePalette extends BaseScenePalette {
  readonly visual: 'stage';
  readonly backdropTop: string;
  readonly backdropBottom: string;
  readonly stageFloor: string;
  readonly stageGlint: string;
  readonly truss: string;
  readonly speaker: string;
  readonly speakerDark: string;
  readonly spotA: string;
  readonly spotB: string;
  readonly haze: string;
  readonly crowd: string;
  readonly crowdDark: string;
  readonly led: string;
  readonly subject: string;
  readonly subjectDark: string;
}

export type ScenePalette =
  StreetScenePalette | LandscapeScenePalette | InteriorScenePalette | StageScenePalette;

/** Normalised colours used by the tiny preset thumbnails. */
export interface SceneThumb {
  readonly visual: SceneVisual;
  readonly skyTop: string;
  readonly skyBottom: string;
  readonly sun: string;
  readonly far: string;
  readonly mid: string;
  readonly ground: string;
  readonly groundDark: string;
  readonly accent: string;
}
