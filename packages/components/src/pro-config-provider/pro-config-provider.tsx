import React, { ComponentProps } from 'react';
import { ConfigProvider } from 'antd';
import type { ConfigProviderProps } from 'antd';
import { StyleProvider } from 'antd-style';

import { GlobalStyle } from '../style/global';
import type { DeepPartial, ProComponentsLocale } from '../locale/types';
import { zhCN, localeMap, type ProLocaleKey } from '../locale';
import { ProComponentsConfigContext, type ProComponentRegistry } from './context';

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
   * 文案优先级：组件 props > locale 覆盖 > 内置 zh-CN 默认文案。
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
}

const serializeCssVariables = (cssVariables?: ProConfigProviderProps['cssVariables']) => {
  if (!cssVariables || Object.keys(cssVariables).length === 0) return '';

  const declarations = Object.entries(cssVariables)
    .map(([name, value]) => `  ${name}: ${String(value)};`)
    .join('\n');

  return `:root {\n${declarations}\n}`;
};

export const ProConfigProvider: React.FC<ProConfigProviderProps> = ({
  children,
  styleProviderProps,
  cssVariables,
  componentRegistry,
  locale,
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
    () => ({ componentRegistry, locale: resolvedLocale }),
    [componentRegistry, resolvedLocale],
  );
  const globalCssVariablesText = React.useMemo(
    () => serializeCssVariables(cssVariables),
    [cssVariables],
  );

  return (
    <ProComponentsConfigContext.Provider value={contextValue}>
      <ConfigProvider {...rest} locale={antdLocale}>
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
