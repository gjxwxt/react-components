import { theme as antdTheme } from 'antd';
import type { ThemeConfig } from 'antd';

export interface ProThemePreset {
  /** antd ConfigProvider theme 配置 */
  theme?: ThemeConfig;
  /** 与组件库约定的全局 CSS 变量 */
  cssVariables?: Record<`--${string}`, string | number>;
}

const lightSemanticVariables: Record<`--${string}`, string> = {
  '--cvicse-theme-sidebar-bg': '#ffffff',
  '--cvicse-theme-sidebar-border-color': '#e9ecef',
  '--cvicse-theme-sidebar-header-text': '#1f2329',
  '--cvicse-theme-sidebar-menu-text': '#1f2329',
  '--cvicse-theme-sidebar-menu-hover-bg': '#f1f4f8',
  '--cvicse-theme-sidebar-menu-hover-text': '#1f2329',
  '--cvicse-theme-sidebar-menu-selected-bg': '#eaf3ff',
  '--cvicse-theme-sidebar-menu-selected-text': '#1171ff',
  '--cvicse-theme-sidebar-menu-selected-bar': '#1171ff',
  '--cvicse-theme-sidebar-menu-parent-open-bg': '#f4f8ff',
  '--cvicse-theme-sidebar-menu-parent-open-text': '#42526e',
  '--cvicse-theme-sidebar-menu-disabled-bg': '#f1f4f8',
  '--cvicse-theme-sidebar-menu-disabled-text': '#b7bdc9',
  '--cvicse-theme-sidebar-footer-toggle-text': '#1f2329',
  '--cvicse-theme-sidebar-footer-toggle-hover-bg': '#f1f4f8',

  '--cvicse-theme-navigation-bg': '#ffffff',
  '--cvicse-theme-navigation-text': '#33383d',
  '--cvicse-theme-navigation-icon': '#64696e',
  '--cvicse-theme-navigation-active-text': '#1171ff',
  '--cvicse-theme-navigation-divider': '#526077',

  '--cvicse-card-shadow': '0 2px 8px rgba(0, 0, 0, 0.15)',
  '--cvicse-sidebar-hover-shadow': '0 8px 20px rgba(15, 23, 42, 0.06)',
};

const darkSemanticVariables: Record<`--${string}`, string> = {
  '--cvicse-theme-sidebar-bg': '#171f2d',
  '--cvicse-theme-sidebar-border-color': '#2a3447',
  '--cvicse-theme-sidebar-header-text': '#e7ebf3',
  '--cvicse-theme-sidebar-menu-text': '#abb4c4',
  '--cvicse-theme-sidebar-menu-hover-bg': '#243347',
  '--cvicse-theme-sidebar-menu-hover-text': '#e6edf8',
  '--cvicse-theme-sidebar-menu-selected-bg': '#1f6feb',
  '--cvicse-theme-sidebar-menu-selected-text': '#ffffff',
  '--cvicse-theme-sidebar-menu-selected-bar': '#7db8ff',
  '--cvicse-theme-sidebar-menu-parent-open-bg': 'rgba(255, 255, 255, 0.08)',
  '--cvicse-theme-sidebar-menu-parent-open-text': '#cdd5e5',
  '--cvicse-theme-sidebar-menu-disabled-bg': '#2a3447',
  '--cvicse-theme-sidebar-menu-disabled-text': '#6e7891',
  '--cvicse-theme-sidebar-footer-toggle-text': '#d9e2f2',
  '--cvicse-theme-sidebar-footer-toggle-hover-bg': '#2a3447',

  '--cvicse-theme-navigation-bg': '#1d2129',
  '--cvicse-theme-navigation-text': '#ffffff',
  '--cvicse-theme-navigation-icon': '#ffffff',
  '--cvicse-theme-navigation-active-text': '#69acff',
  '--cvicse-theme-navigation-divider': '#e6e7e8',

  '--cvicse-card-shadow': '0 2px 8px rgba(0, 0, 0, 0.35)',
  '--cvicse-sidebar-hover-shadow': '0 10px 28px rgba(0, 0, 0, 0.3)',
};

const brandSemanticVariables: Record<`--${string}`, string> = {
  '--cvicse-theme-sidebar-bg': '#1171ff',
  '--cvicse-theme-sidebar-border-color': '#1171ff',
  '--cvicse-theme-sidebar-header-text': '#ffffff',
  '--cvicse-theme-sidebar-menu-text': '#ffffff',
  '--cvicse-theme-sidebar-menu-hover-bg': '#eaf3ff',
  '--cvicse-theme-sidebar-menu-hover-text': '#0050b3',
  '--cvicse-theme-sidebar-menu-selected-bg': '#f0f5ff',
  '--cvicse-theme-sidebar-menu-selected-text': '#237cff',
  '--cvicse-theme-sidebar-menu-selected-bar': '#237cff',
  '--cvicse-theme-sidebar-menu-parent-open-bg': '#237cff',
  '--cvicse-theme-sidebar-menu-parent-open-text': '#ffffff',
  '--cvicse-theme-sidebar-menu-disabled-bg': '#eaf3ff',
  '--cvicse-theme-sidebar-menu-disabled-text': '#8c8c8c',
  '--cvicse-theme-sidebar-footer-toggle-text': '#ffffff',
  '--cvicse-theme-sidebar-footer-toggle-hover-bg': 'rgba(255, 255, 255, 0.16)',

  '--cvicse-theme-navigation-bg': '#1171ff',
  '--cvicse-theme-navigation-text': '#c9e4ff',
  '--cvicse-theme-navigation-icon': '#ffffff',
  '--cvicse-theme-navigation-active-text': '#ffffff',
  '--cvicse-theme-navigation-divider': '#e6e7e8',

  '--cvicse-card-shadow': '0 2px 8px rgba(0, 0, 0, 0.2)',
  '--cvicse-sidebar-hover-shadow': '0 8px 20px rgba(15, 23, 42, 0.16)',
};

export const proThemePresets: Record<'light' | 'dark' | 'brand', ProThemePreset> = {
  light: {
    theme: {
      algorithm: antdTheme.defaultAlgorithm,
      token: {
        colorPrimary: '#1171ff',
      },
    },
    cssVariables: {
      '--cvicse-color-primary': '#1171ff',
      '--cvicse-color-primary-light-9': '#eaf3ff',
      '--cvicse-text-color-primary': '#33383d',
      '--cvicse-text-color-secondary': '#94999e',
      '--cvicse-border-color': '#d4dce7',
      '--cvicse-fill-color-extra-light': '#f0f7ff',
      ...lightSemanticVariables,
    },
  },
  dark: {
    theme: {
      algorithm: antdTheme.darkAlgorithm,
      token: {
        colorPrimary: '#69acff',
      },
    },
    cssVariables: {
      '--cvicse-color-primary': '#69acff',
      '--cvicse-color-primary-light-9': '#14223b',
      '--cvicse-text-color-primary': '#f3f4f6',
      '--cvicse-text-color-secondary': '#9ca3af',
      '--cvicse-border-color': '#30343b',
      '--cvicse-fill-color-extra-light': '#1f2937',
      ...darkSemanticVariables,
    },
  },
  brand: {
    theme: {
      algorithm: antdTheme.defaultAlgorithm,
      token: {
        colorPrimary: '#0f7dff',
      },
    },
    cssVariables: {
      '--cvicse-color-primary': '#0f7dff',
      '--cvicse-color-primary-light-9': '#e6f4ff',
      '--cvicse-text-color-primary': '#213547',
      '--cvicse-text-color-secondary': '#5f6b7a',
      '--cvicse-border-color': '#c7d2de',
      '--cvicse-fill-color-extra-light': '#f2f8ff',
      ...brandSemanticVariables,
    },
  },
};

export type BuiltInProThemeKey = keyof typeof proThemePresets;
export type ProThemeKey = BuiltInProThemeKey | (string & {});
