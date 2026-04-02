import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    align-items: center;
    gap: ${token.marginMD}px;
    width: 100%;
    min-height: ${token.controlHeightLG}px;
    padding-inline: ${token.paddingSM}px;
    box-sizing: border-box;
    background-color: var(--cvicse-pro-navigation-bg, ${token.colorBgContainer});
  `,
  leftContent: css`
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
  `,
  menuSection: css`
    flex: 1;
    min-width: 0;

    .ant-menu {
      background: transparent;
      border-bottom: none;
    }
  `,
  menuSpacer: css`
    flex: 1;
    min-width: 0;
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
