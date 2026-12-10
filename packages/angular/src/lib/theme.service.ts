import { DOCUMENT } from '@angular/common';
import { Injectable, InjectionToken, effect, inject, signal, type Provider } from '@angular/core';
import { defaultTheme as tokensDefault, themes, type Theme } from '@jagel/ui-tokens';

export interface JglThemeOptions {
  /** Used when nothing is stored. Default `jagel-dark`. */
  defaultTheme?: Theme;
  /** localStorage key for the user's choice; `null` to not store it. Default `jgl-theme`. */
  storageKey?: string | null;
}

export const JGL_THEME_OPTIONS = new InjectionToken<JglThemeOptions>('JGL_THEME_OPTIONS', {
  factory: () => ({}),
});

/** Optional: `providers: [provideJglTheme({ defaultTheme: 'jagel-light' })]`. */
export function provideJglTheme(options: JglThemeOptions): Provider {
  return { provide: JGL_THEME_OPTIONS, useValue: options };
}

const isTheme = (v: unknown): v is Theme => typeof v === 'string' && (themes as readonly string[]).includes(v);

/** Sets `data-theme` on `<html>` and remembers the choice. The Angular counterpart of `useTheme()`. */
@Injectable({ providedIn: 'root' })
export class JglThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly options = inject(JGL_THEME_OPTIONS);
  private readonly storageKey = this.options.storageKey === undefined ? 'jgl-theme' : this.options.storageKey;
  private readonly storage = this.document.defaultView?.localStorage;

  readonly themes = themes;
  private readonly current = signal<Theme>(this.stored() ?? this.options.defaultTheme ?? tokensDefault);
  /** The current theme (a signal). */
  readonly theme = this.current.asReadonly();

  constructor() {
    effect(() => {
      this.document.documentElement.dataset['theme'] = this.current();
    });
  }

  setTheme(theme: Theme): void {
    this.current.set(theme);
    if (!this.storageKey) return;
    try {
      this.storage?.setItem(this.storageKey, theme);
    } catch {
      // storage unavailable (private mode): the theme still applies for this session
    }
  }

  private stored(): Theme | null {
    if (!this.storageKey) return null;
    try {
      const v = this.storage?.getItem(this.storageKey);
      return isTheme(v) ? v : null;
    } catch {
      return null;
    }
  }
}
