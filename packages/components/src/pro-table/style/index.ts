import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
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
    padding: ${token.padding}px;
    background: ${token.colorBgContainer};
    overflow: auto;
  `,
  header: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${token.marginSM}px;
  `,
  headerLeft: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXS}px;
    min-width: 0;
  `,
  search: css`
    display: grid;
    gap: ${token.marginXS}px;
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
    gap: ${token.marginXS}px;
  `,
  selectionAlert: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${token.marginSM}px;
    padding: ${token.paddingXXS}px ${token.paddingSM}px;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    background: var(--cvicse-pro-table-selection-alert-bg, rgba(0, 0, 0, 0.02));
  `,
  settingPanel: css`
    min-width: 220px;
    max-height: 320px;
    overflow: auto;
    padding: ${token.paddingXXS}px;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    background: ${token.colorBgElevated};
  `,
  settingHeader: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${token.marginXS}px;
    padding: ${token.paddingXXS}px ${token.paddingXS}px ${token.paddingXS}px;
  `,
  settingTitle: css`
    color: ${token.colorText};
    font-size: ${token.fontSizeSM}px;
    font-weight: ${token.fontWeightStrong};
  `,
  settingList: css`
    display: grid;
    gap: ${token.marginXXS}px;
  `,
  settingItem: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${token.marginXS}px;
    width: 100%;
    padding: 6px ${token.paddingXS}px;
  `,
  settingCheckbox: css`
    flex: 1;
    min-width: 0;
  `,
  settingActions: css`
    display: inline-flex;
    align-items: center;
    gap: ${token.marginXXS}px;
  `,
  settingFixedButton: css`
    min-width: 40px;
    height: 28px;
    padding: 0 ${token.paddingXS}px;
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadiusSM}px;
    background: ${token.colorBgContainer};
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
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
    gap: ${token.marginSM}px;
    padding: ${token.paddingLG}px 0;
    min-height: 168px;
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
    font-size: ${token.fontSize}px;
    line-height: ${token.lineHeight}px;
  `,
}));
