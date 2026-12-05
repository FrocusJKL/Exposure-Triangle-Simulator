import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { getScenePalette } from '@core/constants/scene-palettes';
import { TranslationKey } from '@core/i18n/translations';
import { SceneVisual } from '@core/models/scene.model';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { formatStops } from '@core/utils/ev.utils';
import { formatFocalLength } from '@core/utils/format.utils';
import { clamp } from '@core/utils/math.utils';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { CHROMA_NOISE_TEXTURE_URL, NOISE_TEXTURE_URL } from './noise-texture';

/** Fixed star field; positions are illustration data, not simulation state. */
const STARS: readonly (readonly [number, number, number])[] = [
  [96, 84, 1.6],
  [188, 142, 1.1],
  [274, 64, 1.3],
  [356, 118, 0.9],
  [430, 76, 1.5],
  [520, 156, 1.1],
  [612, 58, 1.2],
  [704, 132, 0.9],
  [798, 92, 1.4],
  [884, 168, 1],
  [966, 70, 1.2],
  [1046, 126, 0.9],
  [1128, 96, 1.5],
  [1216, 62, 1.1],
  [1302, 148, 1.2],
  [1392, 88, 1],
  [1478, 130, 1.4],
  [1544, 68, 1],
  [240, 208, 0.8],
  [748, 206, 0.8],
  [1090, 200, 0.9],
  [1450, 198, 0.8],
];

/** Perspective crosswalk stripes, converging towards the horizon. */
const CROSSWALK: readonly string[] = Array.from({ length: 9 }, (_, index) => {
  const offset = index - 4;
  const topX = 800 + offset * 46;
  const bottomX = 800 + offset * 66;
  const topWidth = 24;
  const bottomWidth = 38;

  return [
    `${topX - topWidth / 2},700`,
    `${topX + topWidth / 2},700`,
    `${bottomX + bottomWidth / 2},882`,
    `${bottomX - bottomWidth / 2},882`,
  ].join(' ');
});

/** Accessible description per illustration. */
const SCENE_ALT_KEYS: Record<SceneVisual, TranslationKey> = {
  street: 'scene.alt.street',
  landscape: 'scene.alt.landscape',
  interior: 'scene.alt.interior',
  stage: 'scene.alt.stage',
};

@Component({
  selector: 'app-scene-viewport',
  imports: [TranslatePipe],
  templateUrl: './scene-viewport.component.html',
  styleUrl: './scene-viewport.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SceneViewportComponent {
  private readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);

  protected readonly scene = this.store.scene;
  protected readonly analysis = this.store.analysis;
  protected readonly isCustom = computed(() => this.store.activePreset() === null);
  protected readonly palette = computed(() => getScenePalette(this.store.scene()));
  protected readonly streetPalette = computed(() => {
    const palette = this.palette();
    return palette.visual === 'street' ? palette : null;
  });
  protected readonly landscapePalette = computed(() => {
    const palette = this.palette();
    return palette.visual === 'landscape' ? palette : null;
  });
  protected readonly interiorPalette = computed(() => {
    const palette = this.palette();
    return palette.visual === 'interior' ? palette : null;
  });
  protected readonly stagePalette = computed(() => {
    const palette = this.palette();
    return palette.visual === 'stage' ? palette : null;
  });
  protected readonly sceneName = computed(() => this.i18n.translate(this.store.scene().nameKey));

  protected readonly ariaLabel = computed(
    () => `${this.sceneName()}. ${this.i18n.translate(SCENE_ALT_KEYS[this.scene().visual])}`,
  );

  protected readonly exifLine = computed(() => {
    const exif = this.store.exif();
    return `${formatFocalLength(exif.focalLengthMm)} · ${exif.apertureLabel} · ${exif.shutterLabel} · ISO ${exif.iso}`;
  });

  protected readonly exposureLabel = computed(
    () => `${formatStops(this.store.exposureError())} EV`,
  );

  protected readonly brightness = computed(() => this.analysis().brightness);
  protected readonly saturation = computed(() => clamp(0.85 + this.brightness() * 0.1, 0.85, 1.1));
  protected readonly blurFar = computed(() => this.analysis().backgroundBlurPx);
  protected readonly blurMid = computed(() => this.analysis().midgroundBlurPx);
  protected readonly blurForeground = computed(() => this.analysis().foregroundBlurPx);

  protected readonly motionDeviation = computed(() => {
    const blur = this.analysis().motionBlurPx;
    return blur < 0.2 ? '0 0' : `${(blur / 2).toFixed(2)} 0.5`;
  });

  protected readonly subjectScale = computed(() =>
    clamp(3.2 / this.store.scene().subjectDistanceM, 0.5, 1.4),
  );

  protected readonly veil = computed(() => {
    const error = this.store.exposureError();
    if (error > 0) {
      return { color: '#ffffff', opacity: clamp((error - 1) / 12, 0, 0.7) };
    }
    return { color: '#000000', opacity: clamp((-error - 1) / 10, 0, 0.6) };
  });

  protected readonly noiseOpacity = computed(() => clamp(this.analysis().noise * 0.68, 0, 0.68));
  protected readonly chromaNoiseOpacity = computed(() =>
    clamp((this.analysis().noise - 0.28) * 0.44, 0, 0.28),
  );
  protected readonly noiseTexture = NOISE_TEXTURE_URL;
  protected readonly chromaNoiseTexture = CHROMA_NOISE_TEXTURE_URL;
  protected readonly stars = STARS;
  protected readonly crosswalk = CROSSWALK;
}
