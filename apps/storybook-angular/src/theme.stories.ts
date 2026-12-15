import { Component, computed, inject } from '@angular/core';
import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { JglButton, JglIcon, JglIconButton, JglThemeService, type Theme } from '@jagel/ui-angular';
import { phMoon, phSun } from '@jagel/ui-angular/icons';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { withThemeService } from '../.storybook/with-theme-service';

const LABELS: Record<Theme, string> = {
  'jagel-dark': 'Dark',
  'jagel-light': 'Light',
};

@Component({
  selector: 'app-theme-toggle',
  imports: [JglIconButton, JglIcon],
  template: `
    <button jgl-icon-button [label]="dark() ? 'Switch to light theme' : 'Switch to dark theme'" (click)="toggle()">
      <jgl-icon [icon]="dark() ? phSun : phMoon" />
    </button>
  `,
})
class ThemeToggleComponent {
  private readonly themes = inject(JglThemeService);
  protected readonly dark = computed(() => this.themes.theme() === 'jagel-dark');
  protected readonly phSun = phSun;
  protected readonly phMoon = phMoon;
  protected toggle(): void {
    this.themes.setTheme(this.dark() ? 'jagel-light' : 'jagel-dark');
  }
}

@Component({
  selector: 'app-appearance-setting',
  imports: [JglButton],
  template: `
    <div class="jgl-cluster" data-gap="2">
      @for (t of themes.themes; track t) {
        <button
          jgl-button
          [variant]="t === themes.theme() ? 'soft' : 'outline'"
          [attr.aria-pressed]="t === themes.theme()"
          (click)="themes.setTheme(t)"
        >
          {{ labels[t] }}
        </button>
      }
    </div>
  `,
})
class AppearanceSettingComponent {
  protected readonly themes = inject(JglThemeService);
  protected readonly labels = LABELS;
}

const meta: Meta = {
  title: 'Components/Theme',
  decorators: [withThemeService, moduleMetadata({ imports: [ThemeToggleComponent, AppearanceSettingComponent] })],
  argTypes: argTypesOf('angular', 'JglThemeOptions'),
  parameters: docsOf('angular', 'JglThemeService'),
};

export default meta;
type Story = StoryObj;

/** A switch for the header. Its label says what it will do, so it names the other theme. */
export const Toggle: Story = {
  parameters: fixed,
  render: () => ({
    template: `<app-theme-toggle />`,
  }),
};

/**
 * A setting with every theme as a button. The list comes from the theme API, so a new theme shows up without changing
 * this code.
 */
export const AllThemes: Story = {
  parameters: fixed,
  render: () => ({
    template: `<app-appearance-setting />`,
  }),
};
