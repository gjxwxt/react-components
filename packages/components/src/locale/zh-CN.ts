import antdZhCN from 'antd/locale/zh_CN.js';

import type { ProComponentsLocale } from './types.js';

const zhCN: ProComponentsLocale = {
  locale: 'zh-CN',
  antd: antdZhCN,

  ProForm: {
    okText: '确定',
    cancelText: '取消',
    yesText: '是',
    noText: '否',
  },

  ProFormList: {
    addText: '新增一项',
    removeText: '删除',
  },

  ProDialog: {
    okText: '确定',
    cancelText: '取消',
  },

  SearchForm: {
    searchText: '查询',
    resetText: '重置',
    expandText: '展开',
    collapseText: '收起',
  },

  ProSteps: {
    prevText: '上一步',
    nextText: '下一步',
    finishText: '完成',
  },

  BatchUpload: {
    uploadText: '开始上传',
    uploadingText: '上传中...',
    cancelText: '取消上传',
    retryText: '重试失败项',
    clearText: '清空列表',
    dragText: '点击或拖拽文件到此区域上传',
    dragHint: (formats) => `当前支持 ${formats}，默认手动上传模式。`,
    uploadError: '上传失败',
    successCount: (count) => `成功 ${count} 个`,
    errorCount: (count) => `失败 ${count} 个`,
  },

  DynamicForm: {
    addText: '新增一行',
    removeText: '删除',
    submitText: '提交',
  },

  ProTable: {
    toolbarLabel: '表格工具栏',
    refreshText: '刷新',
    columnSettingText: '列设置',
    columnSettingPanelLabel: '列设置面板',
    columnSettingResetText: '重置',
    columnSettingFixedNoneText: '不固定',
    columnSettingFixedLeftText: '左侧',
    columnSettingFixedRightText: '右侧',
    emptyText: '暂无数据',
    densityText: '密度',
    densityLargeText: '默认',
    densityMiddleText: '中等',
    densitySmallText: '紧凑',
    fullScreenEnterText: '全屏',
    fullScreenExitText: '退出全屏',
    clearSelectionText: '取消选择',
    selectedCountText: (count) => `已选择 ${count} 项`,
  },

  ProECharts: {
    emptyText: '暂无数据',
  },

  HeaderTags: {
    closeOthers: '关闭其他',
    closeLeft: '关闭左侧',
    closeRight: '关闭右侧',
    closeAll: '关闭全部',
    moreActions: '更多操作',
    scrollPrev: '向左滚动标签',
    scrollNext: '向右滚动标签',
  },

  SideBar: {
    title: '导航',
  },

  ProNavigation: {
    lightThemeLabel: '浅色',
    darkThemeLabel: '深色',
    brandThemeLabel: '品牌',
  },

  ProTree: {
    searchText: '搜索',
    actionText: '操作',
    emptyText: '暂无数据',
  },

  ProSelect: {
    emptyText: '暂无数据',
  },
};

export default zhCN;
