import { SCENE_PALETTES } from './scene-palettes';
import { SCENES } from './scenes';
import { SceneLighting } from '../models/scene.model';
import { ScenePalette } from '../models/scene-palette.model';

const COLOR_KEYS: readonly (keyof ScenePalette)[] = [
  'skyTop',
  'skyBottom',
  'sun',
  'sunGlow',
  'cloud',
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
  'lampGlow',
  'subject',
  'subjectDark',
  'carA',
  'carB',
  'carDark',
  'grade',
];

const OPACITY_KEYS: readonly (keyof ScenePalette)[] = [
  'cloudOpacity',
  'starOpacity',
  'windowLit',
  'gradeOpacity',
  'vignette',
  'rainOpacity',
];

describe('scene palettes', () => {
  it('defines a complete palette for every lighting mood', () => {
    const lightings = Object.keys(SCENE_PALETTES) as SceneLighting[];

    expect(lightings.length).toBeGreaterThan(0);

    for (const lighting of lightings) {
      const palette = SCENE_PALETTES[lighting];

      for (const key of COLOR_KEYS) {
        expect(palette[key]).toBeTruthy();
      }

      for (const key of OPACITY_KEYS) {
        expect(palette[key]).toBeGreaterThanOrEqual(0);
        expect(palette[key]).toBeLessThanOrEqual(1);
      }
    }
  });

  it('covers the lighting of every scene', () => {
    for (const scene of Object.values(SCENES)) {
      expect(SCENE_PALETTES[scene.lighting]).toBeDefined();
    }
  });

  it('keeps the midground between the subject and the skyline', () => {
    for (const scene of Object.values(SCENES)) {
      expect(scene.midgroundDistanceM).toBeGreaterThan(scene.subjectDistanceM);
      expect(scene.midgroundDistanceM).toBeLessThan(scene.backgroundDistanceM);
    }
  });
});
