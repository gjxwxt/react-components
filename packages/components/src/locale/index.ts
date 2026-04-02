import zhCN from './zh-CN';
import enUS from './en-US';

export type {
  ProComponentsLocale,
  ProFormLocale,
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
} from './types';

export { zhCN, enUS };

export const localeMap = {
  'zh-CN': zhCN,
  'en-US': enUS,
} as const;

export type ProLocaleKey = keyof typeof localeMap;

export { useLocale } from './useLocale';
