import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent } from '@shared/ui/icon/icon.component';

interface HistogramView {
  readonly areaPoints: string;
  readonly linePoints: string;
  readonly shadowPct: number;
  readonly highlightPct: number;
  readonly ariaLabel: string;
}

@Component({
  selector: 'app-histogram-panel',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './histogram-panel.component.html',
  styleUrl: './histogram-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistogramPanelComponent {
  private readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);

  protected readonly chart = computed<HistogramView>(() => {
    const histogram = this.store.histogram();
    const count = histogram.bins.length;

    const points = histogram.bins.map((bin, index) => {
      const x = count > 1 ? (index / (count - 1)) * 100 : 0;
      const y = 100 - Math.min(1, Math.max(0, bin)) * 96;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });
    const linePoints = points.join(' ');

    const shadowPct = Math.round(histogram.clippedShadows * 100);
    const highlightPct = Math.round(histogram.clippedHighlights * 100);
    const title = this.i18n.translate('histogram.title');
    const shadows = this.i18n.translate('histogram.shadows');
    const highlights = this.i18n.translate('histogram.highlights');

    return {
      areaPoints: `0,100 ${linePoints} 100,100`,
      linePoints,
      shadowPct,
      highlightPct,
      ariaLabel: `${title}: ${shadowPct}% ${shadows}, ${highlightPct}% ${highlights}.`,
    };
  });
}
