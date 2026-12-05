import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { STREET_PALETTES } from '@core/constants/scene-palettes';
import { ExposureStore } from '@core/services/exposure.store';
import { SceneViewportComponent } from './scene-viewport.component';

describe('SceneViewportComponent', () => {
  let fixture: ComponentFixture<SceneViewportComponent>;
  let store: ExposureStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SceneViewportComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    store = TestBed.inject(ExposureStore);
    fixture = TestBed.createComponent(SceneViewportComponent);
    fixture.detectChanges();
  });

  it('renders a layered SVG scene with an accessible description', () => {
    const svg = fixture.nativeElement.querySelector('.scene__svg') as SVGSVGElement;

    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toContain('Portrait');
    expect(svg.getAttribute('aria-label')).toContain('interior');
    expect(fixture.nativeElement.querySelector('.scene__interior')).not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll('feGaussianBlur').length).toBe(4);
  });

  it('switches the illustration with the preset', () => {
    const query = (selector: string) => fixture.nativeElement.querySelector(selector);

    store.applyPreset('landscape');
    fixture.detectChanges();
    expect(query('.scene__landscape')).not.toBeNull();
    expect(query('.scene__interior')).toBeNull();

    store.applyPreset('concert');
    fixture.detectChanges();
    expect(query('.scene__stage')).not.toBeNull();
    expect(query('.scene__landscape')).toBeNull();

    store.applyPreset('night');
    fixture.detectChanges();
    expect(query('.scene__street')).not.toBeNull();
    expect(query('.scene__stage')).toBeNull();
  });

  it('re-lights the sky when the preset changes', () => {
    const skyStop = () =>
      fixture.nativeElement.querySelector('#scene-sky stop')?.getAttribute('stop-color') as string;

    const daylight = skyStop();
    store.applyPreset('night');
    fixture.detectChanges();

    expect(skyStop()).not.toBe(daylight);
    expect(skyStop()).toBe(STREET_PALETTES.neon.skyTop);
  });

  it('adds sensor grain as ISO rises', () => {
    const opacity = () =>
      Number.parseFloat(
        (fixture.nativeElement.querySelector('.scene__noise') as HTMLElement).style.opacity || '0',
      );

    const clean = opacity();
    store.setParameter('iso', 12800);
    fixture.detectChanges();

    expect(clean).toBeLessThan(0.1);
    expect(opacity()).toBeGreaterThan(clean);
  });

  it('adds colour grain only at high ISO', () => {
    const chroma = () =>
      Number.parseFloat(
        (fixture.nativeElement.querySelector('.scene__noise--chroma') as HTMLElement).style
          .opacity || '0',
      );

    expect(chroma()).toBe(0);

    store.setParameter('iso', 12800);
    fixture.detectChanges();

    expect(chroma()).toBeGreaterThan(0.2);
  });

  it('veils the frame when the exposure is far off', () => {
    const veil = () => fixture.nativeElement.querySelector('.scene__veil') as HTMLElement;

    expect(Number.parseFloat(veil().style.opacity || '0')).toBe(0);

    store.setParameter('iso', 12800);
    fixture.detectChanges();

    expect(veil().style.background).toContain('255, 255, 255');
    expect(Number.parseFloat(veil().style.opacity)).toBeGreaterThan(0.2);
  });

  it('applies depth-of-field blur to the background layer', () => {
    const farBlur = () =>
      Number.parseFloat(
        fixture.nativeElement
          .querySelector('#scene-blur-far feGaussianBlur')
          ?.getAttribute('stdDeviation') ?? '0',
      );

    const wideOpen = farBlur();
    store.setParameter('aperture', 16);
    fixture.detectChanges();

    expect(wideOpen).toBeGreaterThan(0);
    expect(farBlur()).toBeLessThan(wideOpen);
  });
});
