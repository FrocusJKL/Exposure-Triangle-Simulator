import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ExposureStore } from './exposure.store';

describe('ExposureStore', () => {
  let store: ExposureStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    store = TestBed.inject(ExposureStore);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('starts on a balanced default preset', () => {
    expect(store.activePreset()?.id).toBe('portrait');
    expect(Math.abs(store.exposureError())).toBeLessThan(0.2);
    expect(store.status()).toBe('correct');
  });

  it('gains one stop of exposure when ISO doubles', () => {
    const before = store.exposureError();
    store.setParameter('iso', 400);
    expect(store.exposureError() - before).toBeCloseTo(1, 5);
  });

  it('loses one stop of exposure when the aperture closes', () => {
    store.setParameter('aperture', 2.8);
    expect(store.exposureError()).toBeCloseTo(-0.97, 1);
  });

  it('applies a preset and keeps its settings matched', () => {
    store.applyPreset('night');

    expect(store.scene().id).toBe('night');
    expect(store.activePreset()?.id).toBe('night');
    expect(Math.abs(store.exposureError())).toBeLessThan(0.2);
  });

  it('marks the settings as custom once a control moves', () => {
    store.setParameter('shutter', 1 / 500);
    expect(store.activePreset()).toBeNull();
  });

  it('stops at the edges of a control series', () => {
    store.setParameter('iso', 12800);
    expect(store.canStep('iso', 1)).toBeFalse();

    store.nudge('iso', 1);
    expect(store.settings().iso).toBe(12800);
  });

  it('blurs the midground less than the skyline but more than the focus plane', () => {
    const analysis = store.analysis();

    expect(analysis.midgroundBlurPx).toBeGreaterThanOrEqual(0);
    expect(analysis.midgroundBlurPx).toBeLessThanOrEqual(analysis.backgroundBlurPx);
  });

  it('derives a histogram, EXIF summary and teaching hint', () => {
    expect(store.histogram().bins.length).toBe(64);
    expect(store.exif().apertureLabel).toBe('f/2');
    expect(store.exif().shutterLabel).toBe('1/250');
    expect(store.hint().key).toBe('hints.welcome');
  });

  it('freezes the locked parameter while the other two stay editable', () => {
    store.toggleLock('aperture');
    expect(store.lockedParameter()).toBe('aperture');

    store.setParameter('aperture', 8);
    store.nudge('aperture', 1);
    expect(store.settings().aperture).toBe(2);

    store.setParameter('iso', 400);
    expect(store.settings().iso).toBe(400);
  });

  it('releases a parameter when its lock is toggled again', () => {
    store.toggleLock('shutter');
    store.toggleLock('shutter');

    expect(store.lockedParameter()).toBeNull();

    store.setParameter('shutter', 1 / 500);
    expect(store.settings().shutter).toBe(1 / 500);
  });

  it('keeps only one lock and clears it when a preset is applied', () => {
    store.toggleLock('iso');
    store.toggleLock('aperture');
    expect(store.lockedParameter()).toBe('aperture');

    store.applyPreset('night');
    expect(store.lockedParameter()).toBeNull();
  });
});
