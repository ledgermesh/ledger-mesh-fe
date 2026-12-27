import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'ledger-mesh-theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly _theme = signal<ThemeMode>(this.resolveInitialTheme());

  /** Current active theme mode ('light' | 'dark'). */
  readonly theme = this._theme.asReadonly();

  /** Convenience signal indicating whether dark mode is active. */
  readonly isDark = computed(() => this._theme() === 'dark');

  constructor() {
    effect(() => {
      const mode = this._theme();
      const root = this.document.documentElement;

      root.classList.remove('light', 'dark');
      root.classList.add(mode);
      root.style.colorScheme = mode;

      try {
        localStorage.setItem(STORAGE_KEY, mode);
      } catch {
        // Ignore storage errors in restricted contexts
      }
    });
  }

  toggle(): void {
    this._theme.update((current) => (current === 'light' ? 'dark' : 'light'));
  }

  setTheme(mode: ThemeMode): void {
    this._theme.set(mode);
  }

  private resolveInitialTheme(): ThemeMode {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // Ignore storage errors
    }

    const prefersDark =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;

    return prefersDark ? 'dark' : 'light';
  }
}
