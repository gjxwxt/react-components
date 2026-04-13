import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginSM}px;
    padding: ${token.paddingLG}px;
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
  search: css`
    display: grid;
    gap: ${token.marginXS}px;
  `,
  searchForm: css`
    && {
      margin-bottom: ${token.marginLG}px;
      padding: 0;
    }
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
