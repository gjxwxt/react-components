import type { Locale as AntdLocale } from 'antd/es/locale';

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (...args: never[]) => unknown
    ? T[K]
    : T[K] extends Array<infer U>
      ? Array<DeepPartial<U>>
      : T[K] extends object
        ? DeepPartial<T[K]>
        : T[K];
};

// ─── ProForm ───────────────────────────────────────────────
export interface ProFormLocale {
  okText: string;
  cancelText: string;
  yesText: string;
  noText: string;
}

// ─── ProFormList ───────────────────────────────────────────
export interface ProFormListLocale {
  addText: string;
  removeText: string;
}

// ─── ProDialog ─────────────────────────────────────────────
export interface ProDialogLocale {
  okText: string;
  cancelText: string;
}

// ─── SearchForm ────────────────────────────────────────────
export interface SearchFormLocale {
  searchText: string;
  resetText: string;
  expandText: string;
  collapseText: string;
}

// ─── ProSteps ──────────────────────────────────────────────
export interface ProStepsLocale {
  prevText: string;
  nextText: string;
  finishText: string;
}

// ─── BatchUpload ───────────────────────────────────────────
export interface BatchUploadLocale {
  uploadText: string;
  uploadingText: string;
  cancelText: string;
  retryText: string;
  clearText: string;
  dragText: string;
  /** 拖拽区域副提示，参数为格式列表字符串（如 ".csv / .xlsx"） */
  dragHint: (formats: string) => string;
  uploadError: string;
  /** 上传成功计数，参数为成功文件数 */
  successCount: (count: number) => string;
  /** 上传失败计数，参数为失败文件数 */
  errorCount: (count: number) => string;
}

// ─── DynamicForm ───────────────────────────────────────────
export interface DynamicFormLocale {
  addText: string;
  removeText: string;
  submitText: string;
}

// ─── ProTable ──────────────────────────────────────────────
export interface ProTableLocale {
  toolbarLabel: string;
  refreshText: string;
  columnSettingText: string;
  columnSettingPanelLabel: string;
  columnSettingResetText: string;
  columnSettingFixedNoneText: string;
  columnSettingFixedLeftText: string;
  columnSettingFixedRightText: string;
  emptyText: string;
  densityText: string;
  densityLargeText: string;
  densityMiddleText: string;
  densitySmallText: string;
  fullScreenEnterText: string;
  fullScreenExitText: string;
  clearSelectionText: string;
  selectedCountText: (count: number) => string;
}

// ─── ProECharts ────────────────────────────────────────────
export interface ProEChartsLocale {
  emptyText: string;
}

// ─── HeaderTags ────────────────────────────────────────────
export interface HeaderTagsLocale {
  closeOthers: string;
  closeLeft: string;
  closeRight: string;
  closeAll: string;
  moreActions: string;
  scrollPrev: string;
  scrollNext: string;
}

// ─── SideBar ───────────────────────────────────────────────
export interface SideBarLocale {
  title: string;
}

// ─── ProNavigation ────────────────────────────────────────
export interface ProNavigationLocale {
  lightThemeLabel: string;
  darkThemeLabel: string;
  brandThemeLabel: string;
}

// ─── ProSelect ─────────────────────────────────────────────
export interface ProSelectLocale {
  emptyText: string;
}

// ─── ProTree ───────────────────────────────────────────────
export interface ProTreeLocale {
  searchText: string;
  actionText: string;
  emptyText: string;
}

// ─── Root ──────────────────────────────────────────────────
/**
 * 组件库完整语言包接口。
 *
 * - `locale`：语言标识（如 `'zh-CN'`），可用于调试或未来 RTL / 数字格式化等场景。
 * - `antd`：对应的 antd 内置 locale 配置，传入 `ProConfigProvider` 后会自动注入
 *   到底层 antd `ConfigProvider`，实现一层 Provider 同时切换两套语言。
 *   对内置语言包（zhCN / enUS）此字段始终存在；业务自定义包可选。
 */
export interface ProComponentsLocale {
  locale: string;
  antd?: AntdLocale;
  ProForm: ProFormLocale;
  ProFormList: ProFormListLocale;
  ProDialog: ProDialogLocale;
  SearchForm: SearchFormLocale;
  ProSteps: ProStepsLocale;
  BatchUpload: BatchUploadLocale;
  DynamicForm: DynamicFormLocale;
  ProTable: ProTableLocale;
  ProECharts: ProEChartsLocale;
  HeaderTags: HeaderTagsLocale;
  SideBar: SideBarLocale;
  ProNavigation: ProNavigationLocale;
  ProTree: ProTreeLocale;
  ProSelect: ProSelectLocale;
}
