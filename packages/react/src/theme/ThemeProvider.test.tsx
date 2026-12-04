import { act, render, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeProvider';

const wrap = (props: object = {}) =>
  function Wrapper({ children }: { children: ReactNode }) {
    return <ThemeProvider {...props}>{children}</ThemeProvider>;
  };

describe('ThemeProvider / useTheme', () => {
  it('sets data-theme to the default, jagel-dark', () => {
    const { result } = renderHook(() => useTheme(), { wrapper: wrap() });
    expect(result.current.theme).toBe('jagel-dark');
    expect(result.current.themes).toEqual(['jagel-dark', 'jagel-light']);
    expect(document.documentElement.dataset.theme).toBe('jagel-dark');
  });

  it('switches the theme and stores it', () => {
    const { result } = renderHook(() => useTheme(), { wrapper: wrap() });
    act(() => result.current.setTheme('jagel-light'));
    expect(document.documentElement.dataset.theme).toBe('jagel-light');
    expect(localStorage.getItem('jgl-theme')).toBe('jagel-light');
  });

  it('starts from the stored theme, and ignores a stored value that is not a theme', () => {
    localStorage.setItem('jgl-theme', 'jagel-light');
    expect(renderHook(() => useTheme(), { wrapper: wrap() }).result.current.theme).toBe('jagel-light');
    localStorage.setItem('jgl-theme', 'halo-dark');
    expect(renderHook(() => useTheme(), { wrapper: wrap() }).result.current.theme).toBe('jagel-dark');
  });

  it('does not store when storageKey is null', () => {
    const { result } = renderHook(() => useTheme(), { wrapper: wrap({ storageKey: null }) });
    act(() => result.current.setTheme('jagel-light'));
    expect(localStorage.length).toBe(0);
  });

  it('throws a clear error outside the provider', () => {
    function Probe() {
      useTheme();
      return null;
    }
    expect(() => render(<Probe />)).toThrow('useTheme() must be used inside <ThemeProvider>');
  });
});
