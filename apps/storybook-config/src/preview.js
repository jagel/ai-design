import { DocsContainer } from '@storybook/addon-docs/blocks';
import { createElement, useSyncExternalStore } from 'react';
import { GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { ASK, TELL, defaultTheme, isTheme, storybookTheme, themes } from './theme.js';

// The theme is set on <html> from here and not in a story decorator: docs pages without stories need it too.
let current = defaultTheme;
let embedded = false; // inside the docs site, whose switcher decides
/** @type {Set<() => void>} */
const listeners = new Set();

/** @param {unknown} theme */
function apply(theme) {
  if (!isTheme(theme)) return;
  current = theme;
  document.documentElement.dataset.theme = theme;
  listeners.forEach((l) => l());
}

apply(defaultTheme);

// The theme stories set the theme themselves (ThemeProvider, JglThemeService): follow them, so docs pages match.
new MutationObserver(() => {
  const { theme } = document.documentElement.dataset;
  if (theme !== current) apply(theme);
}).observe(document.documentElement, { attributeFilter: ['data-theme'] });

/**
 * Calls `listener` with the current theme now and after every change, so a theme story follows the toolbar.
 * @param {(theme: import('@jagel/ui-tokens').Theme) => void} listener
 * @returns {() => void} stops it
 */
export function onTheme(listener) {
  const call = () => listener(current);
  call();
  return subscribe(call);
}

/**
 * Changes the toolbar's theme, and with it every story, page and composed Storybook. For switchers on docs pages.
 * @param {import('@jagel/ui-tokens').Theme} theme
 */
export function setTheme(theme) {
  addons.getChannel().emit(UPDATE_GLOBALS, { globals: { theme } });
}

addons.ready().then((channel) => {
  const fromToolbar = (/** @type {{ globals: Record<string, unknown> }} */ { globals }) => {
    if (!embedded) apply(globals.theme);
  };
  channel.on(SET_GLOBALS, fromToolbar);
  channel.on(GLOBALS_UPDATED, fromToolbar);
});

// Storybook doesn't pass toolbar globals to composed Storybooks, so the docs site tells them (manager.js).
if (window.parent !== window) {
  window.addEventListener('message', (e) => {
    if (e.source !== window.parent || e.data?.type !== TELL) return;
    embedded = true;
    apply(e.data.theme);
  });
  window.parent.postMessage({ type: ASK }, '*');
}

/** @param {() => void} listener */
function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Docs pages in the current theme. @param {any} props */
function ThemedDocsContainer(props) {
  const theme = useSyncExternalStore(subscribe, () => current);
  return createElement(DocsContainer, { ...props, theme: storybookTheme(theme) });
}

/**
 * Toolbar switcher, docs look and accessibility checks, the same in every Jagel-UI Storybook.
 */
export const jagelPreview = {
  initialGlobals: { theme: defaultTheme },
  globalTypes: {
    theme: {
      description: 'Jagel-UI theme',
      toolbar: {
        title: 'Theme',
        icon: /** @type {const} */ ('contrast'),
        items: themes.map((value) => ({ value, title: value })),
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: 'padded',
    docs: { container: ThemedDocsContainer },
    a11y: { test: 'error' },
  },
};
