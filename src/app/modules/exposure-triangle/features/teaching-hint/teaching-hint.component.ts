import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ExposureStore } from '@core/services/exposure.store';
import { I18nService } from '@core/services/i18n.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-teaching-hint',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './teaching-hint.component.html',
  styleUrl: './teaching-hint.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeachingHintComponent {
  protected readonly store = inject(ExposureStore);
  protected readonly i18n = inject(I18nService);

  protected readonly icon = computed<IconName>(() => {
    switch (this.store.hint().tone) {
      case 'positive':
        return 'check';
      case 'caution':
        return 'alert';
      default:
        return 'sparkle';
    }
  });
}
