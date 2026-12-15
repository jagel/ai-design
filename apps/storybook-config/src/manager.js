import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';
import { ASK, TELL, defaultTheme, isTheme, storybookTheme } from './theme.js';

/**
 * Storybook's sidebar and toolbar in the current Jagel theme. It also passes the theme to the preview frames:
 * Storybook ignores toolbar globals between composed Storybooks, so the docs site needs this for one switcher.
 */
export function jagelManager() {
  addons.setConfig({ theme: storybookTheme(defaultTheme) });
  addons.register('jagel/theme', (api) => {
    let theme = defaultTheme;
    const tell = (/** @type {Window} */ frame) => frame.postMessage({ type: TELL, theme }, '*');
    const update = (/** @type {{ globals: Record<string, unknown> }} */ { globals }) => {
      // Not from the event: a composed Storybook sends its own globals on the same channel.
      const next = api.getGlobals()?.theme ?? globals.theme;
      if (!isTheme(next) || next === theme) return;
      theme = next;
      api.setOptions({ theme: storybookTheme(theme) });
      for (let i = 0; i < window.frames.length; i++) tell(window.frames[i]);
    };
    // After Storybook's own listeners, so getGlobals() is current.
    const later = (/** @type {any} */ e) => setTimeout(() => update(e));
    api.on(SET_GLOBALS, later);
    api.on(GLOBALS_UPDATED, later);
    window.addEventListener('message', (e) => {
      if (e.data?.type === ASK && e.source) tell(/** @type {Window} */ (e.source));
    });
  });
}
