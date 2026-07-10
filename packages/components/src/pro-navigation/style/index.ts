import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => {
  const navigationFontSize = `var(--cvicse-pro-navigation-font-size, ${token.fontSize}px)`;
  const navigationGap = `var(--cvicse-pro-navigation-gap, ${token.marginMD}px)`;
  const navigationMinHeight = 'var(--cvicse-pro-navigation-min-height, 56px)';
  const navigationPaddingInline = `var(--cvicse-pro-navigation-padding-inline, ${token.paddingSM}px)`;
  const navigationActionsGap = `var(--cvicse-pro-navigation-actions-gap, ${token.marginSM}px)`;
  const navigationUserNameGap = `var(--cvicse-pro-navigation-user-name-gap, ${token.marginXXS}px)`;

  return {
    root: css`
    --cvicse-pro-navigation-bg: var(--cvicse-theme-navigation-bg, ${token.colorBgContainer});
    --cvicse-pro-navigation-text: var(--cvicse-theme-navigation-text, ${token.colorText});
    --cvicse-pro-navigation-icon: var(--cvicse-theme-navigation-icon, ${token.colorText});
    --cvicse-pro-navigation-divider: var(--cvicse-theme-navigation-divider, ${token.colorBorder});
    --cvicse-pro-navigation-active-text: var(
      --cvicse-theme-navigation-active-text,
      ${token.colorPrimary}
    );
    --cvicse-pro-navigation-menu-text: var(
      --cvicse-theme-navigation-menu-text,
      var(--cvicse-theme-navigation-text, ${token.colorText})
    );
    --cvicse-pro-navigation-menu-hover-text: var(
      --cvicse-theme-navigation-menu-hover-text,
      var(--cvicse-pro-navigation-menu-selected-text)
    );
    --cvicse-pro-navigation-menu-hover-bg: var(
      --cvicse-theme-navigation-menu-hover-bg,
      transparent
    );
    --cvicse-pro-navigation-menu-selected-text: var(
      --cvicse-theme-navigation-menu-selected-text,
      var(--cvicse-theme-navigation-active-text, ${token.colorPrimary})
    );
    --cvicse-pro-navigation-menu-selected-bg: var(
      --cvicse-theme-navigation-menu-selected-bg,
      transparent
    );
    --cvicse-pro-navigation-menu-disabled-text: var(
      --cvicse-theme-navigation-menu-disabled-text,
      var(--cvicse-text-color-disabled, ${token.colorTextDisabled})
    );
    --cvicse-pro-navigation-menu-disabled-bg: var(
      --cvicse-theme-navigation-menu-disabled-bg,
      transparent
    );
    --cvicse-pro-navigation-menu-popup-hover-text: var(
      --cvicse-theme-navigation-menu-popup-hover-text,
      var(--cvicse-pro-navigation-menu-hover-text)
    );
    --cvicse-pro-navigation-menu-popup-hover-bg: var(
      --cvicse-theme-navigation-menu-popup-hover-bg,
      var(--cvicse-pro-navigation-menu-hover-bg)
    );
    --cvicse-pro-navigation-menu-popup-selected-text: var(
      --cvicse-theme-navigation-menu-popup-selected-text,
      var(--cvicse-pro-navigation-menu-selected-text)
    );
    --cvicse-pro-navigation-menu-popup-selected-bg: var(
      --cvicse-theme-navigation-menu-popup-selected-bg,
      var(--cvicse-pro-navigation-menu-selected-bg)
    );
    --cvicse-pro-navigation-menu-popup-disabled-text: var(
      --cvicse-theme-navigation-menu-popup-disabled-text,
      var(--cvicse-pro-navigation-menu-disabled-text)
    );
    --cvicse-pro-navigation-menu-popup-disabled-bg: var(
      --cvicse-theme-navigation-menu-popup-disabled-bg,
      var(--cvicse-pro-navigation-menu-disabled-bg)
    );
    --cvicse-pro-navigation-action-text: var(
      --cvicse-theme-navigation-action-text,
      var(--cvicse-theme-navigation-icon, ${token.colorText})
    );
    --cvicse-pro-navigation-action-hover-text: var(
      --cvicse-theme-navigation-action-hover-text,
      var(--cvicse-pro-navigation-menu-selected-text)
    );
    --cvicse-pro-navigation-action-hover-bg: var(
      --cvicse-theme-navigation-action-hover-bg,
      transparent
    );
    --cvicse-pro-navigation-action-active-text: var(
      --cvicse-theme-navigation-action-active-text,
      var(--cvicse-pro-navigation-action-hover-text)
    );
    --cvicse-pro-navigation-action-active-bg: var(
      --cvicse-theme-navigation-action-active-bg,
      var(--cvicse-pro-navigation-action-hover-bg)
    );
    --cvicse-pro-navigation-action-disabled-text: var(
      --cvicse-theme-navigation-action-disabled-text,
      var(--cvicse-text-color-disabled, ${token.colorTextDisabled})
    );
    --cvicse-pro-navigation-action-disabled-bg: var(
      --cvicse-theme-navigation-action-disabled-bg,
      transparent
    );

    display: flex;
    align-items: center;
    gap: ${navigationGap};
    width: 100%;
    min-height: ${navigationMinHeight};
    padding-inline: ${navigationPaddingInline};
    box-sizing: border-box;
    background-color: var(--cvicse-pro-navigation-bg, ${token.colorBgContainer});
    color: var(--cvicse-pro-navigation-text);
    font-size: ${navigationFontSize};
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
  `,
  leftContent: css`
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
  `,
  menuPopup: css`
    &.ant-menu-submenu-popup,
    &.ant-menu-submenu-popup .ant-menu,
    &.ant-menu-submenu-popup .ant-menu-sub,
    &.ant-menu-submenu-popup .ant-menu-vertical {
      background: var(--cvicse-pro-navigation-bg) !important;
    }

    .ant-menu {
      background: transparent !important;
      border-inline-end: none !important;
    }

    && .ant-menu-item,
    && .ant-menu-submenu-title {
      background: transparent !important;
      color: var(--cvicse-pro-navigation-menu-text) !important;
      font-size: ${navigationFontSize};
      transition:
        color 150ms ease,
        background-color 150ms ease !important;
    }

    && .ant-menu-item .ant-menu-title-content,
    && .ant-menu-submenu-title .ant-menu-title-content {
      color: var(--cvicse-pro-navigation-menu-text) !important;
    }

    && .ant-menu-item:not(.ant-menu-item-disabled):not(.ant-menu-item-selected):hover,
    &&
      .ant-menu-item:not(.ant-menu-item-selected):not(.ant-menu-item-disabled).ant-menu-item-active,
    &&
      .ant-menu-submenu:not(.ant-menu-submenu-selected):not(.ant-menu-submenu-disabled)
      > .ant-menu-submenu-title:hover {
      color: var(--cvicse-pro-navigation-menu-popup-hover-text) !important;
      background: var(--cvicse-pro-navigation-menu-popup-hover-bg) !important;
    }

    &&
      .ant-menu-item:not(.ant-menu-item-selected):not(.ant-menu-item-disabled):hover
      .ant-menu-title-content,
    &&
      .ant-menu-item:not(.ant-menu-item-selected):not(.ant-menu-item-disabled).ant-menu-item-active
      .ant-menu-title-content {
      color: var(--cvicse-pro-navigation-menu-popup-hover-text) !important;
    }

    && .ant-menu-item-selected,
    && .ant-menu-submenu-selected > .ant-menu-submenu-title {
      color: var(--cvicse-pro-navigation-menu-popup-selected-text) !important;
      background: var(--cvicse-pro-navigation-menu-popup-selected-bg) !important;
    }

    && .ant-menu-item-selected .ant-menu-title-content,
    && .ant-menu-submenu-selected > .ant-menu-submenu-title .ant-menu-title-content {
      color: var(--cvicse-pro-navigation-menu-popup-selected-text) !important;
    }

    && .ant-menu-item-selected:hover,
    && .ant-menu-submenu-selected > .ant-menu-submenu-title:hover {
      color: var(--cvicse-pro-navigation-menu-popup-selected-text) !important;
      background: var(--cvicse-pro-navigation-menu-popup-selected-bg) !important;
    }

    && .ant-menu-item-disabled,
    && .ant-menu-submenu-disabled > .ant-menu-submenu-title {
      color: var(--cvicse-pro-navigation-menu-popup-disabled-text) !important;
      background: var(--cvicse-pro-navigation-menu-popup-disabled-bg) !important;
    }

    && .ant-menu-item-disabled .ant-menu-title-content,
    && .ant-menu-submenu-disabled > .ant-menu-submenu-title .ant-menu-title-content {
      color: var(--cvicse-pro-navigation-menu-popup-disabled-text) !important;
    }
  `,
  menuSection: css`
    flex: 1;
    min-width: 0;

    .ant-menu {
      background: transparent;
      border-bottom: none;
    }

    .ant-menu.ant-menu-horizontal::after {
      border-bottom: none;
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item,
    .ant-menu.ant-menu-horizontal > .ant-menu-submenu,
    .ant-menu.ant-menu-horizontal > .ant-menu-overflow-item {
      min-height: ${navigationMinHeight};
      line-height: ${navigationMinHeight};
      font-size: ${navigationFontSize};
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-submenu > .ant-menu-submenu-title {
      min-height: ${navigationMinHeight};
      line-height: ${navigationMinHeight};
      font-size: ${navigationFontSize};
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item,
    .ant-menu.ant-menu-horizontal > .ant-menu-submenu > .ant-menu-submenu-title {
      color: var(--cvicse-pro-navigation-menu-text);
      font-size: ${navigationFontSize};
      transition:
        color 150ms ease,
        background-color 150ms ease;
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item .ant-menu-title-content,
    .ant-menu.ant-menu-horizontal
      > .ant-menu-submenu
      > .ant-menu-submenu-title
      .ant-menu-title-content {
      color: inherit;
    }

    .ant-menu.ant-menu-horizontal
      > .ant-menu-item:not(.ant-menu-item-selected):not(.ant-menu-item-disabled):hover,
    .ant-menu.ant-menu-horizontal
      > .ant-menu-submenu:not(.ant-menu-submenu-selected):not(.ant-menu-submenu-disabled)
      > .ant-menu-submenu-title:hover {
      color: var(--cvicse-pro-navigation-menu-hover-text);
      background: var(--cvicse-pro-navigation-menu-hover-bg);
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item-selected,
    .ant-menu.ant-menu-horizontal > .ant-menu-submenu-selected > .ant-menu-submenu-title {
      color: var(--cvicse-pro-navigation-menu-selected-text);
      background: var(--cvicse-pro-navigation-menu-selected-bg);
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item-selected::after,
    .ant-menu.ant-menu-horizontal > .ant-menu-submenu-selected::after {
      border-bottom-color: var(
        --cvicse-pro-navigation-menu-selected-indicator,
        var(--cvicse-pro-navigation-menu-selected-text)
      ) !important;
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item-selected:hover,
    .ant-menu.ant-menu-horizontal > .ant-menu-submenu-selected > .ant-menu-submenu-title:hover {
      color: var(--cvicse-pro-navigation-menu-selected-text);
      background: var(--cvicse-pro-navigation-menu-selected-bg);
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item-disabled,
    .ant-menu.ant-menu-horizontal > .ant-menu-submenu-disabled > .ant-menu-submenu-title {
      color: var(--cvicse-pro-navigation-menu-disabled-text);
      background: var(--cvicse-pro-navigation-menu-disabled-bg);
    }

    .ant-menu.ant-menu-horizontal > .ant-menu-item-disabled .ant-menu-title-content,
    .ant-menu.ant-menu-horizontal
      > .ant-menu-submenu-disabled
      > .ant-menu-submenu-title
      .ant-menu-title-content {
      color: inherit;
    }
  `,
  menuSpacer: css`
    flex: 1;
    min-width: 0;
  `,
  actions: css`
    display: inline-flex;
    align-items: center;
    gap: ${navigationActionsGap};
    white-space: nowrap;

    && .ant-btn.ant-btn-text {
      color: var(--cvicse-pro-navigation-action-text);
      background: transparent;
      border-color: transparent;
      transition:
        color 150ms ease,
        background-color 150ms ease;
    }

    && .ant-btn.ant-btn-text:not(:disabled):not(.ant-btn-disabled):hover,
    && .ant-btn.ant-btn-text:not(:disabled):not(.ant-btn-disabled):focus-visible {
      color: var(--cvicse-pro-navigation-action-hover-text);
      background: var(--cvicse-pro-navigation-action-hover-bg);
      border-color: transparent;
    }

    && .ant-btn.ant-btn-text:not(:disabled):not(.ant-btn-disabled):active {
      color: var(--cvicse-pro-navigation-action-active-text);
      background: var(--cvicse-pro-navigation-action-active-bg);
      border-color: transparent;
    }

    && .ant-btn.ant-btn-text:disabled,
    && .ant-btn.ant-btn-text.ant-btn-disabled {
      color: var(--cvicse-pro-navigation-action-disabled-text);
      background: var(--cvicse-pro-navigation-action-disabled-bg);
      border-color: transparent;
    }
  `,
  divider: css`
    color: var(--cvicse-pro-navigation-divider);
  `,
  userName: css`
    margin-left: ${navigationUserNameGap};
  `,
  };
});
