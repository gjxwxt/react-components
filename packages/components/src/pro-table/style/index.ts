import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginSM}px;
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
}));
