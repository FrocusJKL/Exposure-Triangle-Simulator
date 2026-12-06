import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslationKey } from '@core/i18n/translations';
import { I18nService } from '@core/services/i18n.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

interface LearnStep {
  readonly index: string;
  readonly titleKey: TranslationKey;
  readonly bodyKey: TranslationKey;
}

@Component({
  selector: 'app-learn-page',
  imports: [TranslatePipe],
  templateUrl: './learn.page.html',
  styleUrl: './learn.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearnPage {
  protected readonly i18n = inject(I18nService);

  protected readonly steps: readonly LearnStep[] = [
    { index: '01', titleKey: 'learn.step1.title', bodyKey: 'learn.step1.body' },
    { index: '02', titleKey: 'learn.step2.title', bodyKey: 'learn.step2.body' },
    { index: '03', titleKey: 'learn.step3.title', bodyKey: 'learn.step3.body' },
  ];
}
