import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExposureStore } from '@core/services/exposure.store';
import { ExposureMeterComponent } from './exposure-meter.component';

describe('ExposureMeterComponent', () => {
  let fixture: ComponentFixture<ExposureMeterComponent>;
  let store: ExposureStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExposureMeterComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    store = TestBed.inject(ExposureStore);
    fixture = TestBed.createComponent(ExposureMeterComponent);
    fixture.detectChanges();
  });

  it('describes the balanced exposure through the meter role', () => {
    const meter = fixture.nativeElement.querySelector('[role="meter"]') as HTMLElement;

    expect(Number(meter.getAttribute('aria-valuenow'))).toBeCloseTo(0, 1);
    expect(meter.getAttribute('aria-valuetext')).toBe('Correctly exposed: 0.0 EV');
    expect(fixture.nativeElement.querySelector('.status')?.textContent).toContain(
      'Correctly exposed',
    );
  });

  it('clamps the needle and reports values beyond the meter range', () => {
    store.setParameter('iso', 12800);
    fixture.detectChanges();

    const meter = fixture.nativeElement.querySelector('[role="meter"]') as HTMLElement;

    expect(meter.getAttribute('aria-valuenow')).toBe('3');
    expect(fixture.nativeElement.querySelector('.meter-card__limit')?.textContent).toContain(
      'Beyond',
    );
    expect(fixture.nativeElement.querySelectorAll('.meter-card__stat dd')[2].textContent).toContain(
      '+6.0',
    );
  });
});
