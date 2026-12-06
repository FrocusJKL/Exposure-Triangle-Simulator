import { EN, ES, TranslationKey } from '@core/i18n/translations';
import {
  AVAILABLE_MODULES,
  MODULE_CATEGORY_KEYS,
  MODULE_STATUS_KEYS,
  PLANNED_MODULES,
  STUDIO_MODULES,
} from './module-registry';

describe('studio module registry', () => {
  it('catalogues the full studio roadmap', () => {
    expect(STUDIO_MODULES.length).toBe(11);
    expect(AVAILABLE_MODULES.length).toBe(1);
    expect(PLANNED_MODULES.length).toBe(10);
  });

  it('keeps module ids unique', () => {
    const ids = STUDIO_MODULES.map((studioModule) => studioModule.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only links modules that are already available', () => {
    const available = STUDIO_MODULES.filter((studioModule) => studioModule.status === 'available');
    const planned = STUDIO_MODULES.filter((studioModule) => studioModule.status === 'planned');

    expect(available.every((studioModule) => studioModule.route?.startsWith('/'))).toBeTrue();
    expect(planned.every((studioModule) => studioModule.route === null)).toBeTrue();
  });

  it('exposes the exposure triangle as the only live module', () => {
    expect(AVAILABLE_MODULES[0].id).toBe('exposure-triangle');
    expect(AVAILABLE_MODULES[0].route).toBe('/exposure-triangle');
  });

  it('resolves every module key in both languages', () => {
    const keys: TranslationKey[] = [
      ...STUDIO_MODULES.flatMap((studioModule) => [studioModule.nameKey, studioModule.summaryKey]),
      ...Object.values(MODULE_STATUS_KEYS),
      ...Object.values(MODULE_CATEGORY_KEYS),
    ];

    for (const key of keys) {
      expect(EN[key]).withContext(key).toBeTruthy();
      expect(ES[key]).withContext(key).toBeTruthy();
    }
  });
});
