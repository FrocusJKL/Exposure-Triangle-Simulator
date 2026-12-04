import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslationKey } from '@core/i18n/translations';
import { I18nService } from '@core/services/i18n.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

interface GuideSection {
  readonly icon: IconName;
  readonly titleKey: TranslationKey;
  readonly bodyKey: TranslationKey;
  readonly tipKey: TranslationKey;
}

@Component({
  selector: 'app-guide-page',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './guide.page.html',
  styleUrl: './guide.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuidePage {
  protected readonly i18n = inject(I18nService);

  protected readonly sections: readonly GuideSection[] = [
    {
      icon: 'camera',
      titleKey: 'guide.iso.title',
      bodyKey: 'guide.iso.body',
      tipKey: 'guide.iso.tip',
    },
    {
      icon: 'aperture',
      titleKey: 'guide.aperture.title',
      bodyKey: 'guide.aperture.body',
      tipKey: 'guide.aperture.tip',
    },
    {
      icon: 'clock',
      titleKey: 'guide.shutter.title',
      bodyKey: 'guide.shutter.body',
      tipKey: 'guide.shutter.tip',
    },
  ];
}
