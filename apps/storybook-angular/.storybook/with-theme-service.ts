import { DestroyRef, inject, provideEnvironmentInitializer } from '@angular/core';
import { onTheme } from '@jagel/storybook-config/preview';
import { JglThemeService, provideJglTheme } from '@jagel/ui-angular';
import { applicationConfig } from '@storybook/angular';

/** For the theme stories: a JglThemeService that follows the toolbar switcher and stores nothing. */
export const withThemeService = applicationConfig({
  providers: [
    provideJglTheme({ storageKey: null }),
    provideEnvironmentInitializer(() => {
      const service = inject(JglThemeService);
      inject(DestroyRef).onDestroy(onTheme((theme) => service.setTheme(theme)));
    }),
  ],
});
