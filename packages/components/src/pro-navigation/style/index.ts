import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    align-items: center;
    gap: ${token.marginMD}px;
    width: 100%;
    background-color: var(--cvicse-pro-navigation-bg, ${token.colorBgContainer});
  `,
  menuSection: css`
    flex: 1;
    min-width: 0;

    .ant-menu {
      background: transparent;
      border-bottom: none;
    }
  `,
  actions: css`
    display: inline-flex;
    align-items: center;
    gap: ${token.marginSM}px;
    white-space: nowrap;
  `,
  divider: css`
    color: ${token.colorTextTertiary};
  `,
  userName: css`
    margin-left: ${token.marginXXS}px;
  `,
}));
