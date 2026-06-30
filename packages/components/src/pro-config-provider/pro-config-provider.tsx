import React, { ComponentProps } from 'react';
import { ConfigProvider } from 'antd';
import type { ConfigProviderProps, ThemeConfig } from 'antd';
import { StyleProvider } from 'antd-style';

import { GlobalStyle } from '../style/global.js';
import type { DeepPartial, ProComponentsLocale } from '../locale/types.js';
import { zhCN, localeMap, type ProLocaleKey } from '../locale/index.js';
import { ProComponentsConfigContext, type ProComponentRegistry } from './context.js';
import { runProviderPreflightChecks } from './preflight.js';
import { proThemePresets, type ProThemeKey, type ProThemePreset } from './theme-presets.js';
import {
  proSizePresets,
  type ProSizePreset,
  type ProSizePresetKey,
} from './size-presets.js';

export interface ProConfigProviderProps extends Omit<ConfigProviderProps, 'locale'> {
  /** 透传给 antd-style StyleProvider 的全局样式属性配置 */
  styleProviderProps?: Omit<ComponentProps<typeof StyleProvider>, 'children'>;
  /** 组件库统一的全局 CSS 变量入口，适用于主题色、圆角、间距等设计 Token 覆盖 */
  cssVariables?: Record<`--${string}`, string | number>;
  /** 全局业务组件注册表，提供给 ProForm、SearchForm 等组件默认的渲染类型映射能力 */
  componentRegistry?: ProComponentRegistry;
  /**
   * 组件库国际化语言包。
   *
   * - 支持核心语言 Key：`'zh-CN'` | `'en-US'`。
   * - 也支持直接传入全量或部分 `ProComponentsLocale` 对象（高级用法）。
   * - 不传则默认 zh-CN（与现有硬编码行为一致）。
   * - 内置语言包均已内嵌对应 antd locale，一层 Provider 即可同时切换组件库 + antd。
   *
   * 文案优先级：组件 props 优先，其次 locale 覆盖，最后回退到内置 zh-CN 默认文案。
   *
   * @example
   * ```tsx
   * // 推荐用法：直接传字符串
   * <ProConfigProvider locale="en-US">
   *
   * // 高级用法：局部覆盖
   * <ProConfigProvider locale={{ ...zhCN, ProForm: { okText: '保存' } }}>
   * ```
   */
  locale?: ProLocaleKey | DeepPartial<ProComponentsLocale>;
  /**
   * 当前主题 key（推荐与 ProNavigation 的 onThemeChange 配合使用）。
   * 若命中 `themePresets`（默认内置 light/dark/brand），会自动合并 antd theme + cssVariables。
   */
  themeKey?: ProThemeKey;
  /** 主题预置表，业务可覆盖或追加主题 */
  themePresets?: Record<string, ProThemePreset>;
  /** 当前尺寸预设 key，例如 adaptive-rem */
  sizePreset?: ProSizePresetKey;
  /** 尺寸预置表，业务可覆盖或追加尺寸变量集合 */
  sizePresets?: Record<string, ProSizePreset>;
}

const serializeCssVariables = (cssVariables?: ProConfigProviderProps['cssVariables']) => {
  if (!cssVariables || Object.keys(cssVariables).length === 0) return '';

  const declarations = Object.entries(cssVariables)
    .map(([name, value]) => `  ${name}: ${String(value)};`)
    .join('\n');

  return `:root {\n${declarations}\n}`;
};

const mergeThemeConfig = (
  baseTheme?: ThemeConfig,
  overrideTheme?: ThemeConfig,
): ThemeConfig | undefined => {
  if (!baseTheme && !overrideTheme) {
    return undefined;
  }
  if (!baseTheme) {
    return overrideTheme;
  }
  if (!overrideTheme) {
    return baseTheme;
  }

  return {
    ...baseTheme,
    ...overrideTheme,
    token: {
      ...baseTheme.token,
      ...overrideTheme.token,
    },
    components: {
      ...baseTheme.components,
      ...overrideTheme.components,
    },
  };
};

export const ProConfigProvider: React.FC<ProConfigProviderProps> = ({
  children,
  styleProviderProps,
  cssVariables,
  componentRegistry,
  locale,
  theme,
  themeKey,
  themePresets,
  sizePreset,
  sizePresets,
  ...rest
}) => {
  // 解析 locale，如果是字符串则映射到内置对象，否则保持原样（对象或 undefined）
  const resolvedLocale = React.useMemo(() => {
    if (typeof locale === 'string') {
      return (localeMap[locale as ProLocaleKey] ?? zhCN) as DeepPartial<ProComponentsLocale>;
    }
    return locale;
  }, [locale]);

  // 从解析后的语言包中提取 antd locale；未配置时 fallback 到 zh-CN 的 antd locale
  const antdLocale = resolvedLocale?.antd ?? zhCN.antd;
  const contextValue = React.useMemo(
    () => ({ hasProvider: true, componentRegistry, locale: resolvedLocale }),
    [componentRegistry, resolvedLocale],
  );
  const presetMap = React.useMemo<Record<string, ProThemePreset>>(
    () => ({ ...proThemePresets, ...(themePresets ?? {}) }),
    [themePresets],
  );
  const activePreset = themeKey ? presetMap[String(themeKey)] : undefined;
  const sizePresetMap = React.useMemo<Record<string, ProSizePreset>>(
    () => ({ ...proSizePresets, ...(sizePresets ?? {}) }),
    [sizePresets],
  );
  const activeSizePreset = sizePreset ? sizePresetMap[String(sizePreset)] : undefined;
  const mergedTheme = React.useMemo(
    () => mergeThemeConfig(activePreset?.theme, theme),
    [activePreset?.theme, theme],
  );
  const mergedCssVariables = React.useMemo(
    () => ({
      ...(activePreset?.cssVariables ?? {}),
      ...(activeSizePreset?.cssVariables ?? {}),
      ...(cssVariables ?? {}),
    }),
    [activePreset?.cssVariables, activeSizePreset?.cssVariables, cssVariables],
  );
  const globalCssVariablesText = React.useMemo(
    () => serializeCssVariables(mergedCssVariables),
    [mergedCssVariables],
  );

  React.useEffect(() => {
    runProviderPreflightChecks();
  }, []);

  return (
    <ProComponentsConfigContext.Provider value={contextValue}>
      <ConfigProvider {...rest} locale={antdLocale} theme={mergedTheme}>
        <StyleProvider {...styleProviderProps}>
          {globalCssVariablesText ? (
            <style data-cvicse-theme-vars>{globalCssVariablesText}</style>
          ) : null}
          <GlobalStyle />
          {children}
        </StyleProvider>
      </ConfigProvider>
    </ProComponentsConfigContext.Provider>
  );
};
