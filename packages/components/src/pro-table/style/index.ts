import { createStyles } from 'antd-style';
import { createScopedAntdControlStyles } from '../../shared/scoped-antd-control-styles.js';

export const useStyles = createStyles(({ css, token }) => {
  const fullscreenPadding = `var(--cvicse-pro-table-fullscreen-padding, ${token.padding}px)`;
  const headerGap = `var(--cvicse-pro-table-header-gap, ${token.marginSM}px)`;
  const headerLeftGap = `var(--cvicse-pro-table-header-left-gap, ${token.marginXS}px)`;
  const searchGap = `var(--cvicse-pro-table-search-gap, ${token.marginXS}px)`;
  const toolbarGap = `var(--cvicse-pro-table-toolbar-gap, ${token.marginXS}px)`;
  const selectionAlertGap = `var(--cvicse-pro-table-selection-alert-gap, ${token.marginSM}px)`;
  const selectionAlertPaddingBlock = `var(--cvicse-pro-table-selection-alert-padding-block, ${token.paddingXXS}px)`;
  const selectionAlertPaddingInline = `var(--cvicse-pro-table-selection-alert-padding-inline, ${token.paddingSM}px)`;
  const selectionAlertRadius = `var(--cvicse-pro-table-selection-alert-radius, ${token.borderRadius}px)`;
  const selectionAlertFontSize = `var(--cvicse-pro-table-selection-alert-font-size, ${token.fontSize}px)`;
  const settingPanelMinWidth = 'var(--cvicse-pro-table-setting-panel-min-width, 220px)';
  const settingPanelMaxHeight = 'var(--cvicse-pro-table-setting-panel-max-height, 320px)';
  const settingPanelPadding = `var(--cvicse-pro-table-setting-panel-padding, ${token.paddingXXS}px)`;
  const settingPanelRadius = `var(--cvicse-pro-table-setting-panel-radius, ${token.borderRadius}px)`;
  const settingHeaderGap = `var(--cvicse-pro-table-setting-header-gap, ${token.marginXS}px)`;
  const settingHeaderPaddingBlockStart = `var(--cvicse-pro-table-setting-header-padding-block-start, ${token.paddingXXS}px)`;
  const settingHeaderPaddingInline = `var(--cvicse-pro-table-setting-header-padding-inline, ${token.paddingXS}px)`;
  const settingHeaderPaddingBlockEnd = `var(--cvicse-pro-table-setting-header-padding-block-end, ${token.paddingXS}px)`;
  const settingTitleFontSize = `var(--cvicse-pro-table-setting-title-font-size, ${token.fontSizeSM}px)`;
  const settingListGap = `var(--cvicse-pro-table-setting-list-gap, ${token.marginXXS}px)`;
  const settingItemGap = `var(--cvicse-pro-table-setting-item-gap, ${token.marginXS}px)`;
  const settingItemPaddingBlock = 'var(--cvicse-pro-table-setting-item-padding-block, 6px)';
  const settingItemPaddingInline = `var(--cvicse-pro-table-setting-item-padding-inline, ${token.paddingXS}px)`;
  const settingActionsGap = `var(--cvicse-pro-table-setting-actions-gap, ${token.marginXXS}px)`;
  const settingFixedButtonMinWidth = 'var(--cvicse-pro-table-setting-fixed-button-min-width, 40px)';
  const settingFixedButtonHeight = 'var(--cvicse-pro-table-setting-fixed-button-height, 28px)';
  const settingFixedButtonPaddingInline = `var(--cvicse-pro-table-setting-fixed-button-padding-inline, ${token.paddingXS}px)`;
  const settingFixedButtonRadius = `var(--cvicse-pro-table-setting-fixed-button-radius, ${token.borderRadiusSM}px)`;
  const settingFixedButtonFontSize = `var(--cvicse-pro-table-setting-fixed-button-font-size, ${token.fontSizeSM}px)`;
  const emptyGap = `var(--cvicse-pro-table-empty-gap, ${token.marginSM}px)`;
  const emptyPaddingBlock = `var(--cvicse-pro-table-empty-padding-block, ${token.paddingLG}px)`;
  const emptyMinHeight = 'var(--cvicse-pro-table-empty-min-height, 168px)';
  const emptyTextFontSize = `var(--cvicse-pro-table-empty-text-font-size, ${token.fontSize}px)`;

  return {
    root: css`
      display: flex;
      flex-direction: column;
      gap: var(--cvicse-pro-table-layout-gap, ${token.marginSM}px);
      padding: var(--cvicse-pro-table-root-padding, ${token.paddingLG}px);
      border-radius: var(--cvicse-pro-table-root-radius, ${token.borderRadiusLG}px);
      background: var(--cvicse-pro-table-root-bg, ${token.colorBgContainer});

      .ant-table-content,
      .ant-table-body {
        scrollbar-width: thin;
        scrollbar-color: var(--cvicse-pro-table-scrollbar-thumb-color, rgba(0, 0, 0, 0.25))
          var(--cvicse-pro-table-scrollbar-track-color, transparent);
      }

      .ant-table-content::-webkit-scrollbar,
      .ant-table-body::-webkit-scrollbar {
        width: var(--cvicse-pro-table-scrollbar-size, 8px);
        height: var(--cvicse-pro-table-scrollbar-size, 8px);
      }

      .ant-table-content::-webkit-scrollbar-track,
      .ant-table-body::-webkit-scrollbar-track {
        background: var(--cvicse-pro-table-scrollbar-track-color, transparent);
        border-radius: var(--cvicse-pro-table-scrollbar-radius, 999px);
      }

      .ant-table-content::-webkit-scrollbar-thumb,
      .ant-table-body::-webkit-scrollbar-thumb {
        background: var(--cvicse-pro-table-scrollbar-thumb-color, rgba(0, 0, 0, 0.25));
        border-radius: var(--cvicse-pro-table-scrollbar-radius, 999px);
      }

      .ant-table-content::-webkit-scrollbar-thumb:hover,
      .ant-table-body::-webkit-scrollbar-thumb:hover {
        background: var(--cvicse-pro-table-scrollbar-thumb-hover-color, rgba(0, 0, 0, 0.4));
      }
    `,
    rootSplit: css`
      --cvicse-pro-table-root-padding: 0px;
      --cvicse-pro-table-root-bg: transparent;
      --cvicse-pro-table-root-radius: 0px;
    `,
    fullScreen: css`
      position: fixed;
      inset: 0;
      z-index: 1000;
      padding: ${fullscreenPadding};
      background: ${token.colorBgContainer};
      overflow: auto;
    `,
    header: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${headerGap};
    `,
    headerLeft: css`
      display: flex;
      align-items: center;
      gap: ${headerLeftGap};
      min-width: 0;
    `,
    search: css`
      display: grid;
      gap: ${searchGap};
      ${createScopedAntdControlStyles({
        helperTextColor: token.colorTextDescription || token.colorTextSecondary,
        labelColor: token.colorTextSecondary,
      })}
    `,
    searchWithDivider: css`
      padding-bottom: var(--cvicse-pro-table-search-divider-gap, ${token.marginSM}px);
      margin-bottom: var(--cvicse-pro-table-search-divider-gap, 0px);
      border-bottom: 1px solid var(--cvicse-pro-table-search-divider-color, ${token.colorBorder});
    `,
    searchSplit: css`
      padding: var(--cvicse-pro-table-search-split-padding, ${token.padding}px);
      border: 1px solid
        var(--cvicse-pro-table-search-split-border-color, ${token.colorBorderSecondary});
      border-radius: var(--cvicse-pro-table-search-split-radius, ${token.borderRadiusLG}px);
      background: var(--cvicse-pro-table-search-split-bg, ${token.colorBgContainer});
    `,
    splitMainCard: css`
      display: flex;
      flex-direction: column;
      gap: var(--cvicse-pro-table-main-gap, ${token.marginSM}px);
      padding: var(--cvicse-pro-table-table-split-padding, ${token.paddingLG}px);
      border: 1px solid
        var(
          --cvicse-pro-table-table-split-border-color,
          var(--cvicse-pro-table-search-split-border-color, ${token.colorBorderSecondary})
        );
      border-radius: var(
        --cvicse-pro-table-table-split-radius,
        var(--cvicse-pro-table-search-split-radius, ${token.borderRadiusLG}px)
      );
      background: var(
        --cvicse-pro-table-table-split-bg,
        var(--cvicse-pro-table-search-split-bg, ${token.colorBgContainer})
      );
    `,
    searchForm: css`
      && {
        margin-bottom: var(--cvicse-pro-table-search-form-margin-bottom, ${token.marginLG}px);
        padding: 0;
      }
    `,
    headerExtra: css`
      display: flex;
      align-items: center;
      min-width: 0;
    `,
    tools: css`
      display: flex;
      align-items: center;
      gap: ${toolbarGap};
    `,
    selectionAlert: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${selectionAlertGap};
      padding-block: ${selectionAlertPaddingBlock};
      padding-inline: ${selectionAlertPaddingInline};
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${selectionAlertRadius};
      background: var(--cvicse-pro-table-selection-alert-bg, rgba(0, 0, 0, 0.02));
    `,
    selectionAlertText: css`
      font-size: ${selectionAlertFontSize};
      color: ${token.colorText};
    `,
    settingPanel: css`
      min-width: ${settingPanelMinWidth};
      max-height: ${settingPanelMaxHeight};
      overflow: auto;
      padding: ${settingPanelPadding};
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${settingPanelRadius};
      background: ${token.colorBgElevated};
    `,
    settingHeader: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${settingHeaderGap};
      padding-block-start: ${settingHeaderPaddingBlockStart};
      padding-inline: ${settingHeaderPaddingInline};
      padding-block-end: ${settingHeaderPaddingBlockEnd};
    `,
    settingTitle: css`
      color: ${token.colorText};
      font-size: ${settingTitleFontSize};
      font-weight: ${token.fontWeightStrong};
    `,
    settingList: css`
      display: grid;
      gap: ${settingListGap};
    `,
    settingItem: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${settingItemGap};
      width: 100%;
      padding-block: ${settingItemPaddingBlock};
      padding-inline: ${settingItemPaddingInline};
    `,
    settingCheckbox: css`
      flex: 1;
      min-width: 0;
    `,
    settingActions: css`
      display: inline-flex;
      align-items: center;
      gap: ${settingActionsGap};
    `,
    settingFixedButton: css`
      min-width: ${settingFixedButtonMinWidth};
      height: ${settingFixedButtonHeight};
      padding: 0 ${settingFixedButtonPaddingInline};
      border: 1px solid ${token.colorBorder};
      border-radius: ${settingFixedButtonRadius};
      background: ${token.colorBgContainer};
      color: ${token.colorTextSecondary};
      font-size: ${settingFixedButtonFontSize};
      cursor: pointer;
      transition:
        color 0.2s ease,
        border-color 0.2s ease,
        background 0.2s ease;

      &&.ant-btn {
        box-shadow: none;
      }
    `,
    settingFixedButtonActive: css`
      border-color: ${token.colorPrimary};
      background: ${token.colorPrimaryBg};
      color: ${token.colorPrimary};
    `,
    pagination: css`
      display: flex;
      justify-content: flex-end;
    `,
    empty: css`
      display: grid;
      justify-items: center;
      align-content: center;
      gap: ${emptyGap};
      padding-block: ${emptyPaddingBlock};
      padding-inline: 0;
      min-height: ${emptyMinHeight};
      color: ${token.colorTextSecondary};

      .ant-empty-image {
        height: var(--cvicse-pro-table-empty-image-height, 240px);
      }

      .ant-empty-image svg {
        width: var(--cvicse-pro-table-empty-image-width, 360px);
        height: var(--cvicse-pro-table-empty-image-height, 240px);
      }
    `,
    emptyText: css`
      font-size: ${emptyTextFontSize};
      line-height: ${token.lineHeight};
    `,
  };
});
