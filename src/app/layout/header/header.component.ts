import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslationKey } from '@core/i18n/translations';
import { I18nService } from '@core/services/i18n.service';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { LanguageToggleComponent } from '@layout/language-toggle/language-toggle.component';
import { ThemeToggleComponent } from '@layout/theme-toggle/theme-toggle.component';

interface NavLink {
  readonly path: string;
  readonly key: TranslationKey;
}

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    IconComponent,
    LanguageToggleComponent,
    ThemeToggleComponent,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected readonly i18n = inject(I18nService);

  protected readonly links: readonly NavLink[] = [
    { path: '/', key: 'nav.studio' },
    { path: '/exposure-triangle', key: 'nav.exposure' },
    { path: '/exposure-triangle/learn', key: 'nav.learn' },
    { path: '/exposure-triangle/guide', key: 'nav.guide' },
  ];
}
