import {
  getScenePalette,
  INTERIOR_PALETTES,
  LANDSCAPE_PALETTES,
  SCENE_PALETTES,
  STAGE_PALETTES,
  STREET_PALETTES,
} from './scene-palettes';
import { SCENES } from './scenes';
import { ScenePalette } from '../models/scene-palette.model';
import { SceneVisual } from '../models/scene.model';

const COMMON_COLOR_KEYS = [
  'skyTop',
  'skyBottom',
  'sun',
  'sunGlow',
  'cloud',
  'lampGlow',
  'grade',
] as const;

const COMMON_OPACITY_KEYS = [
  'cloudOpacity',
  'starOpacity',
  'gradeOpacity',
  'vignette',
  'rainOpacity',
] as const;

const VISUAL_COLOR_KEYS: Record<SceneVisual, readonly string[]> = {
  street: [
    'farBuilding',
    'midBuilding',
    'window',
    'roadTop',
    'roadBottom',
    'sidewalk',
    'lane',
    'tree',
    'treeDark',
    'lamp',
    'subject',
    'subjectDark',
    'carA',
    'carB',
    'carDark',
  ],
  landscape: [
    'mountainFar',
    'mountainNear',
    'mountainSnow',
    'hillFar',
    'hillNear',
    'water',
    'waterGlint',
    'meadow',
    'meadowDark',
    'foliage',
    'foliageDark',
    'bloomA',
    'bloomB',
    'bloomC',
    'cabin',
    'cabinRoof',
    'trunk',
  ],
  interior: [
    'wallTop',
    'wallBottom',
    'floor',
    'skirting',
    'windowLight',
    'windowViewTop',
    'windowViewBottom',
    'curtain',
    'furniture',
    'furnitureDark',
    'plant',
    'plantDark',
    'frame',
    'accent',
    'subject',
    'subjectDark',
  ],
  stage: [
    'backdropTop',
    'backdropBottom',
    'stageFloor',
    'stageGlint',
    'truss',
    'speaker',
    'speakerDark',
    'spotA',
    'spotB',
    'haze',
    'crowd',
    'crowdDark',
    'led',
    'subject',
    'subjectDark',
  ],
};

const asRecord = (palette: ScenePalette): Record<string, unknown> =>
  palette as unknown as Record<string, unknown>;

function paletteMap(visual: SceneVisual) {
  switch (visual) {
    case 'street':
      return STREET_PALETTES;
    case 'landscape':
      return LANDSCAPE_PALETTES;
    case 'interior':
      return INTERIOR_PALETTES;
    case 'stage':
      return STAGE_PALETTES;
  }
}

describe('scene palettes', () => {
  it('defines a complete palette for every scene', () => {
    for (const scene of Object.values(SCENES)) {
      const palette = getScenePalette(scene);
      const record = asRecord(palette);

      expect(palette.visual).toBe(scene.visual);

      for (const key of COMMON_COLOR_KEYS) {
        expect(record[key]).toBeTruthy();
      }

      for (const key of COMMON_OPACITY_KEYS) {
        expect(record[key]).toBeGreaterThanOrEqual(0);
        expect(record[key]).toBeLessThanOrEqual(1);
      }

      for (const key of VISUAL_COLOR_KEYS[scene.visual]) {
        expect(record[key]).toBeTruthy();
      }
    }
  });

  it('covers the lighting of every scene', () => {
    for (const scene of Object.values(SCENES)) {
      expect(paletteMap(scene.visual)[scene.lighting]).toBeDefined();
    }
  });

  it('defines every visual', () => {
    expect(Object.keys(SCENE_PALETTES).sort()).toEqual([
      'interior',
      'landscape',
      'stage',
      'street',
    ]);

    for (const visual of Object.keys(SCENE_PALETTES) as SceneVisual[]) {
      expect(Object.keys(SCENE_PALETTES[visual]).length).toBeGreaterThan(0);
    }
  });

  it('keeps the midground between the subject and the skyline', () => {
    for (const scene of Object.values(SCENES)) {
      expect(scene.midgroundDistanceM).toBeGreaterThan(scene.subjectDistanceM);
      expect(scene.midgroundDistanceM).toBeLessThan(scene.backgroundDistanceM);
    }
  });
});
