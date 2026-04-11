import antdEnUS from 'antd/locale/en_US.js';

import type { ProComponentsLocale } from './types.js';

const enUS: ProComponentsLocale = {
  locale: 'en-US',
  antd: antdEnUS,

  ProForm: {
    okText: 'OK',
    cancelText: 'Cancel',
    yesText: 'Yes',
    noText: 'No',
  },

  ProFormList: {
    addText: 'Add Item',
    removeText: 'Remove',
  },

  ProDialog: {
    okText: 'OK',
    cancelText: 'Cancel',
  },

  SearchForm: {
    searchText: 'Search',
    resetText: 'Reset',
    expandText: 'Expand',
    collapseText: 'Collapse',
  },

  ProSteps: {
    prevText: 'Previous',
    nextText: 'Next',
    finishText: 'Finish',
  },

  BatchUpload: {
    uploadText: 'Upload',
    uploadingText: 'Uploading...',
    cancelText: 'Cancel',
    retryText: 'Retry Failed',
    clearText: 'Clear',
    dragText: 'Click or drag files to this area to upload',
    dragHint: (formats) => `Supports ${formats}. Manual upload mode.`,
    uploadError: 'Upload failed',
    successCount: (count) => `${count} succeeded`,
    errorCount: (count) => `${count} failed`,
  },

  DynamicForm: {
    addText: 'Add Row',
    removeText: 'Remove',
    submitText: 'Submit',
  },

  ProTable: {
    toolbarLabel: 'Table Toolbar',
    refreshText: 'Refresh',
    columnSettingText: 'Columns',
    columnSettingPanelLabel: 'Column Settings',
    columnSettingResetText: 'Reset',
    columnSettingFixedNoneText: 'None',
    columnSettingFixedLeftText: 'Left',
    columnSettingFixedRightText: 'Right',
    emptyText: 'No Data',
    densityText: 'Density',
    densityLargeText: 'Default',
    densityMiddleText: 'Middle',
    densitySmallText: 'Compact',
    fullScreenEnterText: 'Full Screen',
    fullScreenExitText: 'Exit Full Screen',
    clearSelectionText: 'Clear Selection',
    selectedCountText: (count) => `${count} selected`,
  },

  ProECharts: {
    emptyText: 'No Data',
  },

  HeaderTags: {
    closeOthers: 'Close Others',
    closeLeft: 'Close Left',
    closeRight: 'Close Right',
    closeAll: 'Close All',
    moreActions: 'More',
    scrollPrev: 'Scroll tabs to the left',
    scrollNext: 'Scroll tabs to the right',
  },

  SideBar: {
    title: 'Navigation',
  },

  ProNavigation: {
    lightThemeLabel: 'Light',
    darkThemeLabel: 'Dark',
    brandThemeLabel: 'Brand',
  },

  ProTree: {
    searchText: 'Search',
    actionText: 'Actions',
    emptyText: 'No Data',
  },

  ProSelect: {
    emptyText: 'No Data',
  },
};

export default enUS;
