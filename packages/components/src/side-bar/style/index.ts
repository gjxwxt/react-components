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
        display: flex;
        align-items: center;
        min-height: var(--cvicse-sidebar-menu-item-height) ${important};
        font-size: var(--cvicse-sidebar-menu-font-size) ${important};
        transition: none ${important}; /* 禁用所有过渡动画 */
      }

      && .ant-menu-item {
        background: var(--cvicse-sidebar-menu-child-bg) ${important};
        color: var(--cvicse-sidebar-menu-child-text) ${important};
        min-height: var(--cvicse-sidebar-menu-item-height) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-child-text) ${important};
          font-size: var(--cvicse-sidebar-menu-font-size) ${important};
        }
      }

      && .ant-menu-submenu > .ant-menu-submenu-title {
        background: var(--cvicse-sidebar-menu-parent-closed-bg) ${important};
        color: var(--cvicse-sidebar-menu-parent-closed-text) ${important};
        min-height: var(--cvicse-sidebar-menu-item-height) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-parent-closed-text) ${important};
          font-size: var(--cvicse-sidebar-menu-font-size) ${important};
        }
      }

      &&
        .ant-menu-submenu.ant-menu-submenu-open:not(.ant-menu-submenu-selected)
        > .ant-menu-submenu-title {
        background: var(--cvicse-sidebar-menu-parent-open-bg) ${important};
        color: var(--cvicse-sidebar-menu-parent-open-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-parent-open-text) ${important};
        }
      }

      &&
        .ant-menu-submenu.ant-menu-submenu-selected:not(.ant-menu-submenu-open)
        > .ant-menu-submenu-title {
        background: var(--cvicse-sidebar-menu-parent-child-selected-closed-bg) ${important};
        color: var(--cvicse-sidebar-menu-parent-child-selected-closed-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-parent-child-selected-closed-text) ${important};
        }
      }

      &&
        .ant-menu-submenu.ant-menu-submenu-selected.ant-menu-submenu-open
        > .ant-menu-submenu-title {
        background: var(--cvicse-sidebar-menu-parent-child-selected-open-bg) ${important};
        color: var(--cvicse-sidebar-menu-parent-child-selected-open-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-parent-child-selected-open-text) ${important};
        }
      }

      && .ant-menu-submenu:not(.ant-menu-submenu-disabled) > .ant-menu-submenu-title:hover {
        background: var(--cvicse-sidebar-menu-parent-hover-bg) ${important};
        color: var(--cvicse-sidebar-menu-parent-hover-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-parent-hover-text) ${important};
        }
      }

      && .ant-menu-item:not(.ant-menu-item-selected):not(.ant-menu-item-disabled):hover,
      &&
        .ant-menu-item:not(.ant-menu-item-selected):not(
          .ant-menu-item-disabled
        ).ant-menu-item-active {
        background: var(--cvicse-sidebar-menu-child-hover-bg) ${important};
        color: var(--cvicse-sidebar-menu-child-hover-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-child-hover-text) ${important};
        }
      }

      && .ant-menu-item-selected {
        background: var(--cvicse-sidebar-menu-child-selected-bg) ${important};
        color: var(--cvicse-sidebar-menu-child-selected-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-child-selected-text) ${important};
        }
      }

      && .ant-menu-item-selected:hover,
      && .ant-menu-item-selected.ant-menu-item-active {
        background: var(--cvicse-sidebar-menu-child-selected-hover-bg) ${important};
        color: var(--cvicse-sidebar-menu-child-selected-hover-text) ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-child-selected-hover-text) ${important};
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

      && .ant-menu-item .ant-menu-item-icon,
      && .ant-menu-submenu-title .ant-menu-item-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--cvicse-sidebar-menu-icon-size) ${important};
        min-width: var(--cvicse-sidebar-menu-icon-size) ${important};
        height: var(--cvicse-sidebar-menu-icon-size) ${important};
        margin-inline-start: var(--cvicse-sidebar-menu-icon-offset-inline-start) ${important};
        margin-inline-end: var(--cvicse-sidebar-menu-icon-gap) ${important};
        font-size: var(--cvicse-sidebar-menu-icon-font-size) ${important};
        line-height: 1 ${important};
      }

      && .ant-menu-item .ant-menu-item-icon > img,
      && .ant-menu-submenu-title .ant-menu-item-icon > img {
        width: 100% ${important};
        height: 100% ${important};
        object-fit: contain;
      }

      && .ant-menu-item .ant-menu-item-icon + span,
      && .ant-menu-submenu-title .ant-menu-item-icon + span,
      && .ant-menu-item .anticon + span,
      && .ant-menu-submenu-title .anticon + span {
        margin-inline-start: 0 ${important};
      }

      && .ant-menu-item .ant-menu-title-content,
      && .ant-menu-submenu-title .ant-menu-title-content {
        min-width: 0;
      }

      && .ant-menu-sub .ant-menu-item {
        min-height: var(--cvicse-sidebar-menu-sub-item-height) ${important};

        .ant-menu-title-content {
          font-size: var(--cvicse-sidebar-menu-sub-item-font-size) ${important};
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
        inline-size: max-content !important;
        min-inline-size: var(--cvicse-sidebar-popup-min-inline-size) !important;
        max-inline-size: var(--cvicse-sidebar-popup-max-inline-size) !important;
      }

      .ant-menu-vertical .ant-menu-item,
      .ant-menu-vertical .ant-menu-submenu-title {
        padding-inline: 0 var(--cvicse-sidebar-popup-padding-inline-end) !important;
        min-inline-size: var(--cvicse-sidebar-popup-min-inline-size) !important;
        max-inline-size: var(--cvicse-sidebar-popup-max-inline-size) !important;
        box-sizing: border-box !important;
      }

      .ant-menu-vertical .ant-menu-item .ant-menu-item-icon,
      .ant-menu-vertical .ant-menu-submenu-title .ant-menu-item-icon {
        margin-inline-start: var(--cvicse-sidebar-popup-menu-icon-offset-inline-start) !important;
        margin-inline-end: var(--cvicse-sidebar-popup-menu-icon-gap) !important;
      }

      .ant-menu-vertical .ant-menu-item .ant-menu-title-content,
      .ant-menu-vertical .ant-menu-submenu-title .ant-menu-title-content {
        flex: 1 1 auto;
        min-width: 0 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      /* 对齐旧版视觉规范：去掉 antd 在 rightTop/rightBottom placement 默认注入的 8px 起始内边距 */
      &.ant-menu-submenu-placement-rightTop,
      &.ant-menu-submenu-placement-rightBottom {
        padding-inline-start: 0 !important;
      }

      /* 禁用弹出菜单的过渡动画 */
      .ant-menu-item,
      .ant-menu-submenu-title,
      .ant-menu-submenu-arrow,
      .ant-menu-title-content {
        transition: none !important;
      }

      ${createMenuStateStyles(true)}
    `,
    root: css`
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
        font-size: var(--cvicse-sidebar-menu-font-size);
      }

      ${createMenuStateStyles(false)}
    `,
    header: css`
      border-bottom: 1px solid var(--cvicse-sidebar-border-color);
      min-height: var(--cvicse-sidebar-header-min-height);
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
      width: var(--cvicse-sidebar-header-icon-size);
      height: var(--cvicse-sidebar-header-icon-size);
      font-size: var(--cvicse-sidebar-header-icon-font-size);
      flex: 0 0 auto;
      color: var(--cvicse-sidebar-header-text);
    `,
    title: css`
      margin: 0;
      font-size: var(--cvicse-sidebar-title-font-size);
      font-weight: 600;
      color: var(--cvicse-sidebar-header-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: var(--cvicse-sidebar-title-max-width);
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
      overflow-x: hidden;
      overflow-y: auto;
      padding: ${token.paddingXS}px 0;
      transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);

      /* 禁用 Menu 内部的所有过渡动画 */
      && .ant-menu-item,
      && .ant-menu-submenu-title,
      && .ant-menu-submenu-arrow,
      && .ant-menu-title-content {
        transition: none !important;
      }

      /* 确保折叠状态立即生效 */
      && .ant-menu-inline-collapsed {
        width: 100% !important;
      }
      && .ant-menu-inline-collapsed > .ant-menu-item,
      && .ant-menu-inline-collapsed > .ant-menu-submenu > .ant-menu-submenu-title {
        justify-content: center;
        padding-inline: 0 !important;
      }
      && .ant-menu-inline-collapsed > .ant-menu-item .ant-menu-item-icon,
      &&
        .ant-menu-inline-collapsed
        > .ant-menu-submenu
        > .ant-menu-submenu-title
        .ant-menu-item-icon {
        margin-inline-start: 0 !important;
        margin-inline-end: 0 !important;
      }
      && .ant-menu-inline-collapsed > .ant-menu-item .ant-menu-title-content,
      &&
        .ant-menu-inline-collapsed
        > .ant-menu-submenu
        > .ant-menu-submenu-title
        .ant-menu-title-content {
        margin-inline-start: 0 !important;
        width: 0 !important;
        min-width: 0 !important;
        flex: 0 0 0 !important;
        opacity: 0 !important;
        overflow: hidden !important;
      }
    `,
    menuWrapCollapsed: css`
      padding-top: ${token.paddingXXS}px;
      padding-bottom: ${token.paddingXXS}px;
    `,
    footer: css`
      min-height: var(--cvicse-sidebar-footer-min-height);
      border-top: 1px solid var(--cvicse-sidebar-border-color);
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: ${token.paddingXS}px;
      padding-inline-start: var(--cvicse-sidebar-footer-padding-inline-start);
      transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    footerCollapsed: css`
      padding-inline: ${token.paddingXXS}px;
      padding-inline-start: ${token.paddingXXS}px;
      justify-content: center;
    `,
    footerToggle: css`
      width: var(--cvicse-sidebar-footer-toggle-size);
      min-width: var(--cvicse-sidebar-footer-toggle-size);
      display: inline-flex;
      justify-content: center;
      align-items: center;
      gap: ${token.marginXXS}px;
      min-height: var(--cvicse-sidebar-footer-toggle-min-height);
      border: none;
      border-radius: ${token.borderRadiusSM}px;
      background: transparent;
      cursor: pointer;
      color: var(--cvicse-sidebar-footer-toggle-text);
      transition:
        background-color 150ms ease,
        color 150ms ease,
        transform 120ms ease;

      &&.ant-btn {
        padding: 0;
        box-shadow: none;
      }

      &&.ant-btn.ant-btn-variant-text:not(:disabled):not(.ant-btn-disabled):hover,
      &&.ant-btn.ant-btn-variant-text:not(:disabled):not(.ant-btn-disabled):active,
      &&.ant-btn.ant-btn-variant-text:not(:disabled):not(.ant-btn-disabled):focus-visible,
      &:hover {
        background: var(--cvicse-sidebar-footer-toggle-hover-bg);
        color: var(--cvicse-sidebar-footer-toggle-hover-text);
      }

      &:focus-visible {
        outline: 2px solid var(--cvicse-sidebar-footer-toggle-hover-text);
        outline-offset: 1px;
      }

      &:active {
        transform: scale(0.98);
      }
    `,
  };
});
