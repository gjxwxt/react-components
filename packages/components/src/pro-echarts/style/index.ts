import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css``,
  emptyWrap: css`
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    background: ${token.colorBgContainer};
  `,
  emptyText: css`
    color: ${token.colorTextSecondary};
  `,
}));
