import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExposureStore } from '@core/services/exposure.store';
import { PresetPickerComponent } from './preset-picker.component';

describe('PresetPickerComponent', () => {
  let fixture: ComponentFixture<PresetPickerComponent>;
  let store: ExposureStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PresetPickerComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    store = TestBed.inject(ExposureStore);
    fixture = TestBed.createComponent(PresetPickerComponent);
    fixture.detectChanges();
  });

  it('renders every preset with its exposure summary', () => {
    const presets = fixture.nativeElement.querySelectorAll('.preset');

    expect(presets.length).toBe(8);
    expect(presets[3].textContent).toContain('Portrait');
    expect(presets[3].textContent).toContain('f/2 · 1/250 · ISO 200');
    expect(presets[3].getAttribute('aria-pressed')).toBe('true');
  });

  it('applies a preset when its card is clicked', () => {
    const presets = fixture.nativeElement.querySelectorAll('.preset');
    presets[2].click();
    fixture.detectChanges();

    expect(store.presetId()).toBe('night');
    expect(store.settings()).toEqual({ iso: 3200, aperture: 1.4, shutter: 1 / 60 });
    expect(presets[2].classList).toContain('is-active');
  });

  it('marks the exposure as custom after a manual change', () => {
    store.setParameter('iso', 400);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.presets__badge')?.textContent).toContain('Custom');
    expect(fixture.nativeElement.querySelector('.preset.is-active')).toBeTruthy();
  });
});
