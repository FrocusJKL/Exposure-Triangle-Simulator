import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExposureStore } from '@core/services/exposure.store';
import { ControlDeckComponent } from './control-deck.component';

describe('ControlDeckComponent', () => {
  let fixture: ComponentFixture<ControlDeckComponent>;
  let store: ExposureStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlDeckComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    store = TestBed.inject(ExposureStore);
    fixture = TestBed.createComponent(ControlDeckComponent);
    fixture.detectChanges();
  });

  it('renders the three exposure controls', () => {
    const controls = fixture.nativeElement.querySelectorAll('app-stop-control');

    expect(controls.length).toBe(3);
    expect(fixture.nativeElement.querySelector('#control-deck-title')?.textContent).toContain(
      'Exposure controls',
    );
  });

  it('resets the simulator to the default portrait preset', () => {
    store.setParameter('iso', 12800);
    fixture.detectChanges();

    const reset = fixture.nativeElement.querySelector('.deck__reset') as HTMLButtonElement;
    reset.click();
    fixture.detectChanges();

    expect(store.settings().iso).toBe(200);
    expect(store.activePreset()?.id).toBe('portrait');
  });

  it('locks one control and disables its slider', () => {
    const locks = fixture.nativeElement.querySelectorAll(
      '.control__lock',
    ) as NodeListOf<HTMLButtonElement>;
    locks[1].click();
    fixture.detectChanges();

    expect(store.lockedParameter()).toBe('aperture');

    const slider = fixture.nativeElement.querySelector('#control-aperture') as HTMLInputElement;
    expect(slider.disabled).toBeTrue();
    expect(fixture.nativeElement.querySelector('.control--locked')?.textContent).toContain(
      'Locked',
    );

    locks[1].click();
    fixture.detectChanges();

    expect(store.lockedParameter()).toBeNull();
    expect(slider.disabled).toBeFalse();
  });
});
