import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { JglThemeService, provideJglTheme } from './theme.service';

function service(options?: Parameters<typeof provideJglTheme>[0]) {
  TestBed.configureTestingModule({ providers: options ? [provideJglTheme(options)] : [] });
  const s = TestBed.inject(JglThemeService);
  TestBed.tick();
  return s;
}

describe('JglThemeService', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('sets data-theme to the default, jagel-dark', () => {
    const s = service();
    expect(s.theme()).toBe('jagel-dark');
    expect(s.themes).toEqual(['jagel-dark', 'jagel-light']);
    expect(document.documentElement.dataset['theme']).toBe('jagel-dark');
  });

  it('switches the theme and stores it', () => {
    const s = service();
    s.setTheme('jagel-light');
    TestBed.tick();
    expect(document.documentElement.dataset['theme']).toBe('jagel-light');
    expect(localStorage.getItem('jgl-theme')).toBe('jagel-light');
  });

  it('starts from the stored theme, and ignores a stored value that is not a theme', () => {
    localStorage.setItem('jgl-theme', 'jagel-light');
    expect(service().theme()).toBe('jagel-light');
    TestBed.resetTestingModule();
    localStorage.setItem('jgl-theme', 'halo-dark');
    expect(service().theme()).toBe('jagel-dark');
  });

  it('uses provideJglTheme options, and does not store with storageKey null', () => {
    const s = service({ defaultTheme: 'jagel-light', storageKey: null });
    expect(s.theme()).toBe('jagel-light');
    s.setTheme('jagel-dark');
    expect(localStorage.length).toBe(0);
  });
});
