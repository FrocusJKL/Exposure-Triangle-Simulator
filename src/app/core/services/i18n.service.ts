import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';
import { STORAGE_KEYS } from '../constants/storage-keys';
import { TRANSLATIONS, TranslationKey } from '../i18n/translations';
import { Locale } from '../models/preferences.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(StorageService);
  private readonly _locale = signal<Locale>(this.detectInitialLocale());

  readonly locale = this._locale.asReadonly();

  constructor() {
    effect(() => {
      const locale = this._locale();
      this.document.documentElement.lang = locale;
      this.storage.write(STORAGE_KEYS.locale, locale);
    });
  }

  setLocale(locale: Locale): void {
    this._locale.set(locale);
  }

  toggle(): void {
    this._locale.update((locale) => (locale === 'en' ? 'es' : 'en'));
  }

  translate(key: TranslationKey): string {
    return TRANSLATIONS[this._locale()][key];
  }

  private detectInitialLocale(): Locale {
    const stored = this.storage.read(STORAGE_KEYS.locale);
    if (stored === 'en' || stored === 'es') {
      return stored;
    }

    return globalThis.navigator?.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
  }
}
