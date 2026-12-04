import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/services/i18n.service';
import { Locale } from '@core/models/preferences.model';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  selector: 'app-language-toggle',
  imports: [TranslatePipe],
  template: `
    <div
      class="language"
      role="group"
      [attr.aria-label]="'actions.language' | translate: i18n.locale()"
    >
      @for (option of locales; track option) {
        <button
          type="button"
          class="language__option"
          [class.is-active]="i18n.locale() === option"
          [attr.aria-pressed]="i18n.locale() === option"
          (click)="i18n.setLocale(option)"
        >
          {{ option.toUpperCase() }}
        </button>
      }
    </div>
  `,
  styles: `
    .language {
      display: inline-flex;
      padding: 0.15rem;
      gap: 0.1rem;
      border: 1px solid var(--border);
      border-radius: var(--radius-pill);
      background: var(--surface-1);
    }

    .language__option {
      min-width: 2.15rem;
      padding: 0.35rem 0.45rem;
      border-radius: var(--radius-pill);
      color: var(--text-muted);
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      transition:
        color var(--duration-fast) var(--ease-standard),
        background var(--duration-fast) var(--ease-standard);
    }

    .language__option:hover {
      color: var(--text);
    }

    .language__option.is-active {
      color: var(--primary-contrast);
      background: var(--primary-strong);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageToggleComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly locales: readonly Locale[] = ['en', 'es'];
}
