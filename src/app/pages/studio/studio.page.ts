import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationKey } from '@core/i18n/translations';
import { I18nService } from '@core/services/i18n.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import {
  AVAILABLE_MODULES,
  MODULE_CATEGORY_KEYS,
  MODULE_STATUS_KEYS,
  PLANNED_MODULES,
} from '@studio/module-registry';

interface StudioFact {
  readonly icon: IconName;
  readonly key: TranslationKey;
}

@Component({
  selector: 'app-studio-page',
  imports: [RouterLink, TranslatePipe, IconComponent],
  templateUrl: './studio.page.html',
  styleUrl: './studio.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioPage {
  protected readonly i18n = inject(I18nService);

  protected readonly availableModules = AVAILABLE_MODULES;
  protected readonly plannedModules = PLANNED_MODULES;
  protected readonly statusKeys = MODULE_STATUS_KEYS;
  protected readonly categoryKeys = MODULE_CATEGORY_KEYS;

  protected readonly facts: readonly StudioFact[] = [
    { icon: 'gauge', key: 'home.fact.physics' },
    { icon: 'sun', key: 'home.fact.bilingual' },
    { icon: 'layers', key: 'home.fact.offline' },
  ];

  protected readonly architecture: readonly StudioFact[] = [
    { icon: 'layers', key: 'home.architecture.shell' },
    { icon: 'aperture', key: 'home.architecture.domains' },
    { icon: 'sparkle', key: 'home.architecture.routes' },
  ];
}
