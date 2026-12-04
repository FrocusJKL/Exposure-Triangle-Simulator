import { Injectable } from '@angular/core';

/**
 * Thin, failure-safe wrapper around localStorage. Browsers can throw when
 * storage is disabled or full; preferences should never break the app.
 */
@Injectable({ providedIn: 'root' })
export class StorageService {
  read(key: string): string | null {
    try {
      return globalThis.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  write(key: string, value: string): void {
    try {
      globalThis.localStorage?.setItem(key, value);
    } catch {
      // Storage is a progressive enhancement: ignore quota or privacy errors.
    }
  }
}
