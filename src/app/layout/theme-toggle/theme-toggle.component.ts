import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '@core/services/i18n.service';
import { ThemeStore } from '@core/services/theme.store';
import { TranslationKey } from '@core/i18n/translations';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-theme-toggle',
  imports: [IconComponent, TranslatePipe],
  template: `
    <button
      type="button"
      class="icon-button"
      [attr.aria-label]="labelKey() | translate: i18n.locale()"
      [attr.title]="labelKey() | translate: i18n.locale()"
      (click)="theme.toggle()"
    >
      <app-icon [name]="theme.isDark() ? 'moon' : 'sun'" [size]="18" />
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggleComponent {
  protected readonly theme = inject(ThemeStore);
  protected readonly i18n = inject(I18nService);
  protected readonly labelKey = computed<TranslationKey>(() =>
    this.theme.isDark() ? 'actions.switchToLight' : 'actions.switchToDark',
  );
}
