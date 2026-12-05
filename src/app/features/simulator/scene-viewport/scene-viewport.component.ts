import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { getScenePalette } from '@core/constants/scene-palettes';
import { TranslationKey } from '@core/i18n/translations';
import { SceneVisual } from '@core/models/scene.model';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { formatStops } from '@core/utils/ev.utils';
import { formatFocalLength } from '@core/utils/format.utils';
import { clamp } from '@core/utils/math.utils';
import { IconComponent } from '@shared/ui/icon/icon.component';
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

/** Artwork bounds and viewer limits. */
const ARTWORK_WIDTH = 1600;
const ARTWORK_HEIGHT = 900;
const ARTWORK_ASPECT = ARTWORK_WIDTH / ARTWORK_HEIGHT;
const ZOOM_STEPS = [1, 1.5, 2, 2.5, 3, 4] as const;
const MAX_ZOOM = ZOOM_STEPS[ZOOM_STEPS.length - 1];

const roundViewBox = (value: number): number => Math.round(value * 100) / 100;

@Component({
  selector: 'app-scene-viewport',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './scene-viewport.component.html',
  styleUrl: './scene-viewport.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SceneViewportComponent {
  private readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);

  private readonly destroyRef = inject(DestroyRef);
  private readonly sceneRef = viewChild.required<ElementRef<HTMLElement>>('sceneFrame');

  private readonly aspect = signal(ARTWORK_ASPECT);
  private readonly center = signal({ x: ARTWORK_WIDTH / 2, y: ARTWORK_HEIGHT / 2 });
  private readonly zoom = signal(1);
  protected readonly isDragging = signal(false);
  private lastPresetId = this.store.presetId();

  private drag: {
    readonly pointerId: number;
    readonly startX: number;
    readonly startY: number;
    readonly centerX: number;
    readonly centerY: number;
    readonly scaleX: number;
    readonly scaleY: number;
    readonly width: number;
    readonly height: number;
  } | null = null;

  constructor() {
    afterNextRender(() => {
      const element = this.sceneRef().nativeElement;
      const observer = new ResizeObserver(([entry]) => {
        const width = entry?.contentRect.width ?? 0;
        const height = entry?.contentRect.height ?? 0;
        if (width > 0 && height > 0) {
          this.aspect.set(width / height);
        }
      });
      observer.observe(element);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });

    effect(() => {
      const presetId = this.store.presetId();
      if (presetId === this.lastPresetId) {
        return;
      }
      this.lastPresetId = presetId;
      if (presetId !== null) {
        this.resetZoom();
      }
    });
  }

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

  /**
   * Zoom is expressed as a viewBox crop of the 1600×900 artwork. The neutral
   * crop matches the rendered aspect ratio, so the artwork never stretches and
   * the view stays identical to the old `slice` framing at 100%.
   */
  private readonly baseCrop = computed(() => {
    const aspect = this.aspect();
    return aspect < ARTWORK_ASPECT
      ? { width: ARTWORK_HEIGHT * aspect, height: ARTWORK_HEIGHT }
      : { width: ARTWORK_WIDTH, height: ARTWORK_WIDTH / aspect };
  });

  protected readonly viewBox = computed(() => {
    const crop = this.cropFor(this.zoom());
    const center = this.clampCenter(this.center(), crop.width, crop.height);
    const x = roundViewBox(center.x - crop.width / 2);
    const y = roundViewBox(center.y - crop.height / 2);
    return `${x} ${y} ${roundViewBox(crop.width)} ${roundViewBox(crop.height)}`;
  });

  protected readonly zoomPercent = computed(() => `${Math.round(this.zoom() * 100)}%`);
  protected readonly canZoomIn = computed(() => this.zoom() < MAX_ZOOM - 0.001);
  protected readonly canZoomOut = computed(() => this.zoom() > 1 + 0.001);
  protected readonly isZoomed = computed(() => this.zoom() > 1 + 0.001);

  protected zoomIn(): void {
    const next = ZOOM_STEPS.find((step) => step > this.zoom() + 0.001) ?? MAX_ZOOM;
    this.applyZoom(next);
  }

  protected zoomOut(): void {
    const next = ZOOM_STEPS.slice()
      .reverse()
      .find((step) => step < this.zoom() - 0.001);
    this.applyZoom(next ?? 1);
  }

  protected resetZoom(): void {
    this.zoom.set(1);
    this.center.set({ x: ARTWORK_WIDTH / 2, y: ARTWORK_HEIGHT / 2 });
  }

  protected onWheel(event: WheelEvent): void {
    // Plain scrolling keeps scrolling the page until the viewer is engaged.
    // Ctrl/⌘ + wheel is also what a trackpad pinch emits, so pinch maps to zoom.
    if (!event.ctrlKey && !event.metaKey && !this.isZoomed()) {
      return;
    }

    event.preventDefault();

    const previous = this.zoom();
    const next = clamp(previous * Math.exp(-event.deltaY * 0.0015), 1, MAX_ZOOM);
    if (Math.abs(next - previous) < 0.0001) {
      return;
    }

    const element = event.currentTarget as Element;
    const rect = element.getBoundingClientRect();
    if (next > 1.001 && rect.width > 0 && rect.height > 0) {
      const crop = this.cropFor(previous);
      const center = this.clampCenter(this.center(), crop.width, crop.height);
      const ratioX = (event.clientX - rect.left) / rect.width;
      const ratioY = (event.clientY - rect.top) / rect.height;
      const anchorX = center.x - crop.width / 2 + ratioX * crop.width;
      const anchorY = center.y - crop.height / 2 + ratioY * crop.height;
      const nextCrop = this.cropFor(next);

      this.zoom.set(next);
      this.center.set(
        this.clampCenter(
          {
            x: anchorX - (ratioX - 0.5) * nextCrop.width,
            y: anchorY - (ratioY - 0.5) * nextCrop.height,
          },
          nextCrop.width,
          nextCrop.height,
        ),
      );
      return;
    }

    this.applyZoom(next);
  }

  protected onKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case '+':
      case '=':
        event.preventDefault();
        this.zoomIn();
        return;
      case '-':
      case '_':
        event.preventDefault();
        this.zoomOut();
        return;
      case '0':
        event.preventDefault();
        this.resetZoom();
        return;
    }

    if (!this.isZoomed()) {
      return;
    }

    const crop = this.cropFor(this.zoom());
    const stepX = crop.width * 0.12;
    const stepY = crop.height * 0.12;
    let dx = 0;
    let dy = 0;

    switch (event.key) {
      case 'ArrowLeft':
        dx = -stepX;
        break;
      case 'ArrowRight':
        dx = stepX;
        break;
      case 'ArrowUp':
        dy = -stepY;
        break;
      case 'ArrowDown':
        dy = stepY;
        break;
      default:
        return;
    }

    event.preventDefault();
    const center = this.center();
    this.center.set(
      this.clampCenter({ x: center.x + dx, y: center.y + dy }, crop.width, crop.height),
    );
  }

  protected onPointerDown(event: PointerEvent): void {
    if (!this.isZoomed() || event.button !== 0) {
      return;
    }

    const element = event.currentTarget as Element;
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const crop = this.cropFor(this.zoom());
    const center = this.clampCenter(this.center(), crop.width, crop.height);

    this.drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      centerX: center.x,
      centerY: center.y,
      scaleX: crop.width / rect.width,
      scaleY: crop.height / rect.height,
      width: crop.width,
      height: crop.height,
    };
    this.isDragging.set(true);
    event.preventDefault();

    try {
      element.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic pointers have no active capture target.
    }
  }

  protected onPointerMove(event: PointerEvent): void {
    const drag = this.drag;
    if (!drag || event.pointerId !== drag.pointerId) {
      return;
    }

    this.center.set(
      this.clampCenter(
        {
          x: drag.centerX - (event.clientX - drag.startX) * drag.scaleX,
          y: drag.centerY - (event.clientY - drag.startY) * drag.scaleY,
        },
        drag.width,
        drag.height,
      ),
    );
  }

  protected onPointerUp(event: PointerEvent): void {
    if (!this.drag || event.pointerId !== this.drag.pointerId) {
      return;
    }

    const element = event.currentTarget as Element;
    this.drag = null;
    this.isDragging.set(false);

    try {
      if (element.hasPointerCapture(event.pointerId)) {
        element.releasePointerCapture(event.pointerId);
      }
    } catch {
      // The pointer may already be gone.
    }
  }

  private cropFor(zoom: number): { width: number; height: number } {
    const base = this.baseCrop();
    return { width: base.width / zoom, height: base.height / zoom };
  }

  private clampCenter(
    center: { x: number; y: number },
    width: number,
    height: number,
  ): { x: number; y: number } {
    return {
      x:
        width >= ARTWORK_WIDTH
          ? ARTWORK_WIDTH / 2
          : clamp(center.x, width / 2, ARTWORK_WIDTH - width / 2),
      y:
        height >= ARTWORK_HEIGHT
          ? ARTWORK_HEIGHT / 2
          : clamp(center.y, height / 2, ARTWORK_HEIGHT - height / 2),
    };
  }

  private applyZoom(next: number): void {
    const zoom = clamp(next, 1, MAX_ZOOM);
    this.zoom.set(zoom);

    if (zoom <= 1.001) {
      this.center.set({ x: ARTWORK_WIDTH / 2, y: ARTWORK_HEIGHT / 2 });
      return;
    }

    const crop = this.cropFor(zoom);
    this.center.set(this.clampCenter(this.center(), crop.width, crop.height));
  }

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
