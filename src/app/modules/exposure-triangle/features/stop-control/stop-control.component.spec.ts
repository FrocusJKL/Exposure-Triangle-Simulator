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
    fixture.componentRef.setInput('locked', false);
    fixture.componentRef.setInput('lockedLabel', 'Locked');
    fixture.componentRef.setInput('lockLabel', 'Lock aperture');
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

  it('disables editing and exposes its state while locked', () => {
    const values: number[] = [];
    let toggles = 0;
    component.valueChange.subscribe((value) => values.push(value));
    component.lockToggle.subscribe(() => (toggles += 1));

    fixture.componentRef.setInput('locked', true);
    fixture.detectChanges();

    const slider = fixture.nativeElement.querySelector('input[type="range"]') as HTMLInputElement;
    const buttons = fixture.nativeElement.querySelectorAll('.control__step');
    const lock = fixture.nativeElement.querySelector('.control__lock') as HTMLButtonElement;

    expect(slider.disabled).toBeTrue();
    expect((buttons[0] as HTMLButtonElement).disabled).toBeTrue();
    expect((buttons[1] as HTMLButtonElement).disabled).toBeTrue();
    expect(lock.getAttribute('aria-pressed')).toBe('true');
    expect(fixture.nativeElement.querySelector('.control__locked')?.textContent).toContain(
      'Locked',
    );

    slider.value = '3';
    slider.dispatchEvent(new Event('input'));
    lock.click();

    expect(values).toEqual([]);
    expect(toggles).toBe(1);
  });
});
