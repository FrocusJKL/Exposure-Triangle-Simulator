import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APERTURE_STOPS } from '@core/constants/exposure-stops';
import { StopControlComponent } from './stop-control.component';

describe('StopControlComponent', () => {
  let fixture: ComponentFixture<StopControlComponent>;
  let component: StopControlComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StopControlComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(StopControlComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('parameter', 'aperture');
    fixture.componentRef.setInput('label', 'Aperture');
    fixture.componentRef.setInput('icon', 'aperture');
    fixture.componentRef.setInput('stops', APERTURE_STOPS);
    fixture.componentRef.setInput('index', 1);
    fixture.componentRef.setInput('valueLabel', 'f/2');
    fixture.componentRef.setInput('tradeoff', 'Shallow ↔ Deep');
    fixture.componentRef.setInput('effectLabel', 'Background blur');
    fixture.componentRef.setInput('effectValue', '12 px');
    fixture.componentRef.setInput('effectPercent', 0.3);
    fixture.componentRef.setInput('canDecrease', true);
    fixture.componentRef.setInput('canIncrease', true);
    fixture.componentRef.setInput('stepDownLabel', 'Aperture — previous stop');
    fixture.componentRef.setInput('stepUpLabel', 'Aperture — next stop');
    fixture.detectChanges();
  });

  it('renders the current stop and its accessible value', () => {
    const slider = fixture.nativeElement.querySelector('input[type="range"]') as HTMLInputElement;

    expect(slider.value).toBe('1');
    expect(slider.getAttribute('aria-valuetext')).toBe('f/2');
    expect(fixture.nativeElement.querySelector('.control__value').textContent).toContain('f/2');
  });

  it('emits the canonical photographic value when the slider moves', () => {
    const values: number[] = [];
    component.valueChange.subscribe((value) => values.push(value));

    const slider = fixture.nativeElement.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '3';
    slider.dispatchEvent(new Event('input'));

    expect(values).toEqual([4]);
  });

  it('emits step requests from both step buttons', () => {
    const steps: number[] = [];
    component.step.subscribe((direction) => steps.push(direction));

    const buttons = fixture.nativeElement.querySelectorAll('.control__step');
    buttons[0].click();
    buttons[1].click();

    expect(steps).toEqual([-1, 1]);
  });
});
