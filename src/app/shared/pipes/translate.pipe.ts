import { Pipe, PipeTransform } from '@angular/core';
import { TRANSLATIONS, TranslationKey } from '@core/i18n/translations';
import { Locale } from '@core/models/preferences.model';

/**
 * Pure translation pipe.
 *
 * The active locale is an explicit argument, so the pipe stays pure and only
 * recomputes when either the key or the locale changes.
 */
@Pipe({ name: 'translate' })
export class TranslatePipe implements PipeTransform {
  transform(key: TranslationKey, locale: Locale): string {
    return TRANSLATIONS[locale][key] ?? key;
  }
}
