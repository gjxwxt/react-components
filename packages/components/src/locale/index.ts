import zhCN from './zh-CN.js';
import enUS from './en-US.js';

export type {
  ProComponentsLocale,
  ProFormLocale,
  ProFormListLocale,
  ProDialogLocale,
  SearchFormLocale,
  ProStepsLocale,
  BatchUploadLocale,
  DynamicFormLocale,
  ProTableLocale,
  ProEChartsLocale,
  HeaderTagsLocale,
  SideBarLocale,
  ProNavigationLocale,
} from './types.js';

export { zhCN, enUS };

export const localeMap = {
  'zh-CN': zhCN,
  'en-US': enUS,
} as const;

export type ProLocaleKey = keyof typeof localeMap;

export { useLocale } from './useLocale.js';
