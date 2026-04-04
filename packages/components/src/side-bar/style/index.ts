import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => {
  /**
   * 菜单状态样式统一收口在组件根节点下，只有 popup/portal 场景才允许强制覆盖。
   */
  const createMenuStateStyles = (forceOverride: boolean) => {
    const important = forceOverride ? '!important' : '';
    return css`
      && .ant-menu-item,
      && .ant-menu-submenu-title {
        position: relative;
        color: var(--cvicse-sidebar-menu-text) ${important};
        transition:
          background-color 150ms ease,
          color 150ms ease;
      }

      && .ant-menu-submenu > .ant-menu-submenu-title:hover,
      && .ant-menu-item:not(.ant-menu-item-selected):not(.ant-menu-item-disabled):hover {
        background: var(--cvicse-sidebar-menu-hover-bg) ${important};
        color: var(--cvicse-sidebar-menu-hover-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-hover-text) ${important};
        }
      }

      && .ant-menu-submenu.ant-menu-submenu-open > .ant-menu-submenu-title,
      && .ant-menu-submenu.ant-menu-submenu-selected > .ant-menu-submenu-title {
        background: var(--cvicse-sidebar-menu-parent-open-bg) ${important};
        color: var(--cvicse-sidebar-menu-parent-open-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-parent-open-text) ${important};
        }
      }

      && .ant-menu-item-selected {
        background: var(--cvicse-sidebar-menu-selected-bg) ${important};
        color: var(--cvicse-sidebar-menu-selected-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-selected-text) ${important};
        }
      }

      && .ant-menu-item-disabled,
      && .ant-menu-submenu-disabled > .ant-menu-submenu-title {
        background: var(--cvicse-sidebar-menu-disabled-bg) ${important};
        color: var(--cvicse-sidebar-menu-disabled-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-disabled-text) ${important};
        }
      }
    `;
  };

  return {
    popupMenu: css`
      background: var(--cvicse-sidebar-bg) !important;

      &.ant-menu-submenu-popup,
      &.ant-menu-submenu-popup .ant-menu,
      &.ant-menu-submenu-popup .ant-menu-sub,
      &.ant-menu-submenu-popup .ant-menu-vertical {
        background: var(--cvicse-sidebar-bg) !important;
      }

      .ant-menu {
        background: transparent !important;
        border-inline-end: none !important;
      }

      ${createMenuStateStyles(true)}
    `,
    root: css`
      /* root 侧栏容器本身 */
      --cvicse-sidebar-bg: ${token.colorBgContainer};
      --cvicse-sidebar-border-color: var(
        --cvicse-border-color-extra-light,
        ${token.colorBorderSecondary}
      );
      --cvicse-sidebar-header-text: ${token.colorText};
      --cvicse-sidebar-menu-text: ${token.colorText};
      --cvicse-sidebar-menu-hover-bg: ${token.colorFillTertiary};
      --cvicse-sidebar-menu-hover-text: ${token.colorText};
      --cvicse-sidebar-menu-selected-bg: ${token.colorPrimaryBg};
      --cvicse-sidebar-menu-selected-text: ${token.colorPrimary};
      --cvicse-sidebar-menu-selected-bar: ${token.colorPrimary};
      --cvicse-sidebar-menu-parent-open-bg: ${token.colorFillTertiary};
      --cvicse-sidebar-menu-parent-open-text: ${token.colorText};
      --cvicse-sidebar-menu-disabled-bg: ${token.colorFillTertiary};
      --cvicse-sidebar-menu-disabled-text: ${token.colorTextQuaternary};
      --cvicse-sidebar-footer-toggle-text: ${token.colorText};
      --cvicse-sidebar-footer-toggle-hover-bg: ${token.colorFillTertiary};

      display: flex;
      flex-direction: column;
      border: 1px solid var(--cvicse-sidebar-border-color);
      border-radius: ${token.borderRadiusLG}px;
      background: var(--cvicse-sidebar-bg);
      transition:
        width 200ms cubic-bezier(0.4, 0, 0.2, 1),
        box-shadow 160ms ease;
      overflow: hidden;
      min-height: 260px;

      &:hover {
        box-shadow: var(--cvicse-sidebar-hover-shadow, 0 8px 20px rgba(15, 23, 42, 0.06));
      }

      && .ant-menu {
        background: transparent;
        border-inline-end: none;
      }

      ${createMenuStateStyles(false)}
    `,
    header: css`
      border-bottom: 1px solid var(--cvicse-sidebar-border-color);
      min-height: 52px;
      padding: ${token.paddingSM}px ${token.paddingSM + 2}px;
      display: flex;
      align-items: center;
      justify-content: center;
    `,
    headerCollapsed: css`
      padding-inline: ${token.paddingXS}px;
    `,
    headerInner: css`
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: ${token.marginSM}px;
      transition: gap 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    headerInnerCollapsed: css`
      justify-content: center;
      gap: 0;
    `,
    headerIcon: css`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      font-size: 16px;
      flex: 0 0 auto;
      color: var(--cvicse-sidebar-header-text);
    `,
    title: css`
      margin: 0;
      font-size: ${token.fontSize}px;
      font-weight: 600;
      color: var(--cvicse-sidebar-header-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 156px;
      opacity: 1;
      transform: translateX(0);
      transition:
        opacity 140ms ease,
        transform 200ms cubic-bezier(0.4, 0, 0.2, 1),
        max-width 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    titleCollapsed: css`
      max-width: 0;
      opacity: 0;
      transform: translateX(-8px);
    `,
    menuWrap: css`
      flex: 1;
      min-height: 0;
      overflow: auto;
      padding: ${token.paddingXS}px 0;
      transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    menuWrapCollapsed: css`
      padding-top: ${token.paddingXXS}px;
      padding-bottom: ${token.paddingXXS}px;
    `,
    footer: css`
      min-height: 42px;
      border-top: 1px solid var(--cvicse-sidebar-border-color);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${token.paddingXS}px;
      transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    footerCollapsed: css`
      padding-inline: ${token.paddingXXS}px;
    `,
    footerToggle: css`
      width: 100%;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      gap: ${token.marginXXS}px;
      border-radius: ${token.borderRadiusSM}px;
      transition:
        background-color 150ms ease,
        transform 120ms ease;

      && {
        color: var(--cvicse-sidebar-footer-toggle-text);
      }

      &:hover {
        background: var(--cvicse-sidebar-footer-toggle-hover-bg);
      }

      &:active {
        transform: scale(0.98);
      }
    `,
  };
});
