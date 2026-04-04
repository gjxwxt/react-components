import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    --cvicse-pro-navigation-bg: var(--cvicse-theme-navigation-bg, ${token.colorBgContainer});
    --cvicse-pro-navigation-text: var(--cvicse-theme-navigation-text, ${token.colorText});
    --cvicse-pro-navigation-icon: var(--cvicse-theme-navigation-icon, ${token.colorText});
    --cvicse-pro-navigation-divider: var(--cvicse-theme-navigation-divider, ${token.colorBorder});
    --cvicse-pro-navigation-active-text: var(
      --cvicse-theme-navigation-active-text,
      ${token.colorPrimary}
    );

    display: flex;
    align-items: center;
    gap: ${token.marginMD}px;
    width: 100%;
    min-height: ${token.controlHeightLG}px;
    padding-inline: ${token.paddingSM}px;
    box-sizing: border-box;
    background-color: var(--cvicse-pro-navigation-bg, ${token.colorBgContainer});
    color: var(--cvicse-pro-navigation-text);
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

      .ant-menu-item,
      .ant-menu-submenu-title {
        color: var(--cvicse-pro-navigation-text);
      }

      .ant-menu-item-selected,
      .ant-menu-submenu-selected > .ant-menu-submenu-title {
        color: var(--cvicse-pro-navigation-active-text);
      }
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

    .ant-btn {
      color: var(--cvicse-pro-navigation-icon);
    }
  `,
  divider: css`
    color: var(--cvicse-pro-navigation-divider);
  `,
  userName: css`
    margin-left: ${token.marginXXS}px;
  `,
}));
