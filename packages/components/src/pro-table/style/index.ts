import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    flex-direction: column;
    gap: 12px;
  `,
  header: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  `,
  search: css`
    display: grid;
    gap: 8px;
  `,
  tools: css`
    display: flex;
    align-items: center;
    gap: 8px;
  `,
  settingPanel: css`
    min-width: 220px;
    max-height: 320px;
    overflow: auto;
    padding: 4px;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 8px;
    background: ${token.colorBgElevated};
  `,
  settingItem: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 4px 8px;
  `,
  pagination: css`
    display: flex;
    justify-content: flex-end;
  `,
}));
