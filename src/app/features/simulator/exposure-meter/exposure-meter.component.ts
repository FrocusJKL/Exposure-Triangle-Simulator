import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { METER_TICKS } from '@core/constants/exposure-stops';
import { TranslationKey } from '@core/i18n/translations';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { formatStops } from '@core/utils/ev.utils';
import { formatEv } from '@core/utils/format.utils';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-exposure-meter',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './exposure-meter.component.html',
  styleUrl: './exposure-meter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExposureMeterComponent {
  protected readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);
  protected readonly ticks = METER_TICKS;

  protected readonly statusKey = computed<TranslationKey>(() => {
    switch (this.store.status()) {
      case 'under':
        return 'status.under';
      case 'over':
        return 'status.over';
      default:
        return 'status.correct';
    }
  });

  protected readonly reading = computed(() => formatStops(this.store.meterStops()));

  protected readonly ariaText = computed(
    () =>
      `${this.i18n.translate(this.statusKey())}: ${this.reading()} ${this.i18n.translate('units.ev')}`,
  );

  protected readonly sceneEv = computed(() => `${formatEv(this.store.scene().ev100)} EV`);
  protected readonly settingsEv = computed(() => `${formatEv(this.store.ev100())} EV`);
  protected readonly errorEv = computed(() => `${formatStops(this.store.exposureError())} EV`);
  protected readonly isClamped = computed(() => Math.abs(this.store.exposureError()) > 3.001);
}
