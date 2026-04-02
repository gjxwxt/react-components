import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginSM}px;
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
    background: ${token.colorInfoBg};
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
  settingItem: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXS}px;
    width: 100%;
    padding: 6px ${token.paddingXS}px;
  `,
  pagination: css`
    display: flex;
    justify-content: flex-end;
  `,
  empty: css`
    display: grid;
    justify-items: center;
    gap: ${token.marginSM}px;
    padding: ${token.paddingLG}px 0;
    color: ${token.colorTextSecondary};
  `,
  emptyIllustration: css`
    width: 140px;
    max-width: 100%;
    height: auto;
    user-select: none;
  `,
  emptyText: css`
    font-size: ${token.fontSize}px;
    line-height: ${token.lineHeight}px;
  `,
}));
