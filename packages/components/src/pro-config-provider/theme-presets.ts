import { theme as antdTheme } from 'antd';
import type { ThemeConfig } from 'antd';

export interface ProThemePreset {
  /** antd ConfigProvider theme 配置 */
  theme?: ThemeConfig;
  /** 与组件库约定的全局 CSS 变量 */
  cssVariables?: Record<`--${string}`, string | number>;
}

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
    },
  },
};

export type BuiltInProThemeKey = keyof typeof proThemePresets;
export type ProThemeKey = BuiltInProThemeKey | (string & {});
