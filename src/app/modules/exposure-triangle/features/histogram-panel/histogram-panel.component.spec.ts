import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExposureStore } from '@core/services/exposure.store';
import { HistogramPanelComponent } from './histogram-panel.component';

describe('HistogramPanelComponent', () => {
  let fixture: ComponentFixture<HistogramPanelComponent>;
  let store: ExposureStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistogramPanelComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    store = TestBed.inject(ExposureStore);
    fixture = TestBed.createComponent(HistogramPanelComponent);
    fixture.detectChanges();
  });

  it('renders a normalised tonal curve with an accessible description', () => {
    const polygon = fixture.nativeElement.querySelector('polygon') as SVGPolygonElement;
    const chart = fixture.nativeElement.querySelector('[role="img"]') as HTMLElement;

    expect(polygon.getAttribute('points')?.split(' ').length).toBeGreaterThan(60);
    expect(chart.getAttribute('aria-label')).toContain('Histogram');
    expect(chart.getAttribute('aria-label')).toContain('0% Shadows');
  });

  it('does not flag clipping on a balanced frame', () => {
    const edges = fixture.nativeElement.querySelectorAll('.histogram__edge');

    expect(edges[0].classList).not.toContain('is-clipped');
    expect(edges[1].classList).not.toContain('is-clipped');
  });

  it('flags clipped highlights when the frame is overexposed', () => {
    store.setParameter('iso', 12800);
    fixture.detectChanges();

    const edges = fixture.nativeElement.querySelectorAll('.histogram__edge');
    expect(edges[0].classList).not.toContain('is-clipped');
    expect(edges[1].classList).toContain('is-clipped');
  });
});
