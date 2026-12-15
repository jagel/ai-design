import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { defaultTheme as tokensDefault, themes, type Theme } from '@jagel/ui-tokens';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: readonly Theme[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children?: ReactNode | undefined;
  /** Used when nothing is stored. Default `jagel-dark`. */
  defaultTheme?: Theme | undefined;
  /** localStorage key for the user's choice. Pass `null` to not store it. Default `jgl-theme`. */
  storageKey?: string | null | undefined;
}

const isTheme = (v: unknown): v is Theme => typeof v === 'string' && (themes as readonly string[]).includes(v);

function stored(key: string | null): Theme | null {
  if (!key || typeof localStorage === 'undefined') return null;
  try {
    const v = localStorage.getItem(key);
    return isTheme(v) ? v : null;
  } catch {
    return null;
  }
}

/** Sets `data-theme` on `<html>` and remembers the choice. */
export function ThemeProvider({
  children,
  defaultTheme = tokensDefault,
  storageKey = 'jgl-theme',
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => stored(storageKey) ?? defaultTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next);
      if (storageKey) {
        try {
          localStorage.setItem(storageKey, next);
        } catch {
          // storage unavailable (private mode): the theme still applies for this session
        }
      }
    },
    [storageKey],
  );

  const value = useMemo(() => ({ theme, setTheme, themes }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** The current theme and a setter. Must be used inside `<ThemeProvider>`. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme() must be used inside <ThemeProvider>');
  return ctx;
}
