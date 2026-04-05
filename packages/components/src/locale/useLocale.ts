import React from 'react';

import { ProComponentsConfigContext } from '../pro-config-provider/context.js';
import { warnIfMissingProvider } from '../pro-config-provider/preflight.js';
import zhCN from './zh-CN.js';
import type { ProComponentsLocale } from './types.js';

/** 排除非组件命名空间字段 */
type LocaleComponentName = keyof Omit<ProComponentsLocale, 'locale' | 'antd'>;

/**
 * 从 ProConfigProvider 上下文读取指定组件的 locale 文案。
 *
 * 合并策略：`zhCN[componentName]` ← `override[componentName]`（组件命名空间层浅 merge）。
 * 业务方只覆盖 `{ ProForm: { okText: 'Save' } }` 时，`cancelText` 仍取 zh-CN 默认值。
 */
export function useLocale<K extends LocaleComponentName>(componentName: K): ProComponentsLocale[K] {
  const { hasProvider, locale } = React.useContext(ProComponentsConfigContext);
  const defaultLocale = zhCN[componentName];
  const overrideLocale = locale?.[componentName];

  if (!hasProvider) {
    warnIfMissingProvider();
  }

  if (!overrideLocale) {
    return defaultLocale;
  }

  return { ...defaultLocale, ...overrideLocale } as ProComponentsLocale[K];
}
