import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => {
  const sidebarBorderWidth = 'var(--cvicse-sidebar-border-width, 1px)';
  const sidebarWidth = 'var(--cvicse-sidebar-width, 220px)';
  const sidebarCollapsedWidth = 'var(--cvicse-sidebar-collapsed-width, 81.6px)';
  const sidebarBorderRadius = `var(--cvicse-sidebar-border-radius, ${token.borderRadiusLG}px)`;
  const sidebarHeaderMinHeight = 'var(--cvicse-sidebar-header-min-height, 52px)';
  const sidebarFooterMinHeight = 'var(--cvicse-sidebar-footer-min-height, 42px)';
  const sidebarHeaderPaddingBlock = 'var(--cvicse-sidebar-header-padding-block, 8px)';
  const sidebarHeaderPaddingInlineStart = 'var(--cvicse-sidebar-header-padding-inline-start, 10px)';
  const sidebarHeaderPaddingInlineEnd = 'var(--cvicse-sidebar-header-padding-inline-end, 10px)';
  const sidebarHeaderCollapsedPaddingInlineEnd =
    'var(--cvicse-sidebar-header-collapsed-padding-inline-end, 8px)';
  const sidebarHeaderContentGap = 'var(--cvicse-sidebar-header-content-gap, 8px)';
  const sidebarMenuPaddingBlock = 'var(--cvicse-sidebar-menu-padding-block, 8px)';
  const sidebarMenuItemHeight = 'var(--cvicse-sidebar-menu-item-height, 40px)';
  const sidebarMenuSubItemHeight = 'var(--cvicse-sidebar-menu-sub-item-height, 36px)';
  const sidebarMenuFontSize = 'var(--cvicse-sidebar-menu-font-size, 14px)';
  const sidebarMenuSubItemFontSize = 'var(--cvicse-sidebar-menu-sub-item-font-size, 13px)';
  const sidebarMenuItemMarginInline = 'var(--cvicse-sidebar-menu-item-margin-inline, 4px)';
  const sidebarMenuItemMarginBlock = 'var(--cvicse-sidebar-menu-item-margin-block, 4px)';
  const sidebarMenuItemBorderRadius = `var(--cvicse-sidebar-menu-item-border-radius, ${token.borderRadiusLG}px)`;
  const sidebarMenuIconSize = 'var(--cvicse-sidebar-menu-icon-size, 16px)';
  const sidebarMenuIconFontSize = 'var(--cvicse-sidebar-menu-icon-font-size, 14px)';
  const sidebarMenuIconOffsetInlineStart =
    'var(--cvicse-sidebar-menu-icon-offset-inline-start, 16px)';
  const sidebarMenuIconGap = 'var(--cvicse-sidebar-menu-icon-gap, 12px)';
  const sidebarPopupMinInlineSize = 'var(--cvicse-sidebar-popup-min-inline-size, 176px)';
  const sidebarPopupMaxInlineSize =
    'var(--cvicse-sidebar-popup-max-inline-size, min(22rem, 240px, calc(100vw - 32px)))';
  const sidebarPopupBorderRadius = `var(--cvicse-sidebar-popup-border-radius, ${token.borderRadiusLG}px)`;
  const sidebarPopupMenuItemBorderRadius = `var(--cvicse-sidebar-popup-menu-item-border-radius, var(--cvicse-sidebar-menu-item-border-radius, ${token.borderRadiusLG}px))`;
  const sidebarPopupPaddingBlock = 'var(--cvicse-sidebar-popup-padding-block, 0px)';
  const sidebarPopupPaddingInline = 'var(--cvicse-sidebar-popup-padding-inline, 0px)';
  const sidebarPopupMenuIconOffsetInlineStart =
    'var(--cvicse-sidebar-popup-menu-icon-offset-inline-start, 12px)';
  const sidebarPopupMenuIconGap = 'var(--cvicse-sidebar-popup-menu-icon-gap, 8px)';
  const sidebarPopupPaddingInlineEnd = 'var(--cvicse-sidebar-popup-padding-inline-end, 12px)';
  const sidebarSubmenuIndent = 'var(--cvicse-sidebar-submenu-indent, 32px)';
  const sidebarSubmenuArrowInlineEnd = 'var(--cvicse-sidebar-submenu-arrow-inline-end, 16px)';
  const sidebarSubmenuArrowWidth = 'var(--cvicse-sidebar-submenu-arrow-width, 10px)';
  const sidebarSubmenuArrowLineWidth = 'var(--cvicse-sidebar-submenu-arrow-line-width, 6px)';
  const sidebarSubmenuArrowStrokeWidth = 'var(--cvicse-sidebar-submenu-arrow-stroke-width, 2)';
  const sidebarSubmenuTitleContentOffset = `max(0px, calc(${sidebarMenuIconOffsetInlineStart} + ${sidebarMenuIconSize} + ${sidebarMenuIconGap} - ${sidebarSubmenuIndent}))`;
  const sidebarHeaderIconWidth = 'var(--cvicse-sidebar-header-icon-width, 20px)';
  const sidebarHeaderIconHeight = 'var(--cvicse-sidebar-header-icon-height, 20px)';
  const sidebarHeaderIconFontSize = 'var(--cvicse-sidebar-header-icon-font-size, 16px)';
  const sidebarCollapsedIconWidth =
    'var(--cvicse-sidebar-collapsed-icon-width, var(--cvicse-sidebar-header-icon-width, 20px))';
  const sidebarCollapsedIconHeight =
    'var(--cvicse-sidebar-collapsed-icon-height, var(--cvicse-sidebar-header-icon-height, 20px))';
  const sidebarTitleFontSize = 'var(--cvicse-sidebar-title-font-size, 14px)';
  const sidebarTitleMaxWidth = 'var(--cvicse-sidebar-title-max-width, 156px)';
  const sidebarFooterPaddingInlineStart = 'var(--cvicse-sidebar-footer-padding-inline-start, 28px)';
  const sidebarFooterToggleSize = 'var(--cvicse-sidebar-footer-toggle-size, 24px)';
  const sidebarFooterToggleMinHeight = 'var(--cvicse-sidebar-footer-toggle-min-height, 28px)';
  const sidebarFooterToggleBorderRadius = `var(--cvicse-sidebar-footer-toggle-border-radius, ${token.borderRadiusSM}px)`;

  /**
   * 菜单状态样式统一收口在组件根节点下，只有 popup/portal 场景才允许强制覆盖。
   */
  const createMenuStateStyles = (forceOverride: boolean) => {
    const important = forceOverride ? '!important' : '';
    const menuItemBorderRadius = forceOverride
      ? sidebarPopupMenuItemBorderRadius
      : sidebarMenuItemBorderRadius;

    return css`
      && .ant-menu-item,
      && .ant-menu-submenu-title {
        position: relative;
        display: flex;
        align-items: center;
        min-height: ${sidebarMenuItemHeight} ${important};
        border-radius: ${menuItemBorderRadius} ${important};
        font-size: ${sidebarMenuFontSize} ${important};
        margin-block: ${sidebarMenuItemMarginBlock} ${important};
        transition: none ${important}; /* 禁用所有过渡动画 */
      }

      && .ant-menu-item {
        background: var(--cvicse-sidebar-menu-child-bg) ${important};
        color: var(--cvicse-sidebar-menu-child-text) ${important};
        min-height: ${sidebarMenuItemHeight} ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-child-text) ${important};
          font-size: ${sidebarMenuFontSize} ${important};
        }
      }

      && .ant-menu-submenu > .ant-menu-submenu-title {
        background: var(--cvicse-sidebar-menu-parent-closed-bg) ${important};
        color: var(--cvicse-sidebar-menu-parent-closed-text) ${important};
        min-height: ${sidebarMenuItemHeight} ${important};

        .ant-menu-title-content {
          color: var(--cvicse-sidebar-menu-parent-closed-text) ${important};
          font-size: ${sidebarMenuFontSize} ${important};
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
        width: ${sidebarMenuIconSize} ${important};
        min-width: ${sidebarMenuIconSize} ${important};
        height: ${sidebarMenuIconSize} ${important};
        margin-inline-start: ${sidebarMenuIconOffsetInlineStart} ${important};
        margin-inline-end: ${sidebarMenuIconGap} ${important};
        font-size: ${sidebarMenuIconFontSize} ${important};
        line-height: 1 ${important};
      }

      && .ant-menu-item .ant-menu-item-icon > img,
      && .ant-menu-submenu-title .ant-menu-item-icon > img,
      && .ant-menu-item .ant-menu-item-icon svg,
      && .ant-menu-submenu-title .ant-menu-item-icon svg {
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
        min-height: ${sidebarMenuSubItemHeight} ${important};

        .ant-menu-title-content {
          font-size: ${sidebarMenuSubItemFontSize} ${important};
        }
      }

      /* 子菜单缩进只表达层级位移，icon 自身的 offset 仍由 icon slot 统一控制。 */
      && .ant-menu-sub.ant-menu-inline > .ant-menu-item,
      && .ant-menu-sub.ant-menu-inline > .ant-menu-submenu > .ant-menu-submenu-title {
        padding-inline-start: ${sidebarSubmenuIndent} !important;
      }

      && .ant-menu-sub.ant-menu-inline .ant-menu-sub.ant-menu-inline > .ant-menu-item,
      &&
        .ant-menu-sub.ant-menu-inline
        .ant-menu-sub.ant-menu-inline
        > .ant-menu-submenu
        > .ant-menu-submenu-title {
        padding-inline-start: calc(${sidebarSubmenuIndent} + ${sidebarSubmenuIndent}) !important;
      }

      && .ant-menu-sub.ant-menu-inline .ant-menu-item > .ant-menu-title-content,
      && .ant-menu-sub.ant-menu-inline .ant-menu-submenu-title > .ant-menu-title-content {
        margin-inline-start: ${sidebarSubmenuTitleContentOffset} !important;
      }

      &&
        .ant-menu-sub.ant-menu-inline
        .ant-menu-item
        > .ant-menu-item-icon
        + .ant-menu-title-content,
      &&
        .ant-menu-sub.ant-menu-inline
        .ant-menu-submenu-title
        > .ant-menu-item-icon
        + .ant-menu-title-content {
        margin-inline-start: 0 !important;
      }

      && .ant-menu-submenu-arrow {
        inset-inline-end: ${sidebarSubmenuArrowInlineEnd} ${important};
        width: ${sidebarSubmenuArrowWidth} ${important};
      }

      && .ant-menu-submenu-arrow.cvicse-side-bar-submenu-arrow {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: ${sidebarSubmenuArrowWidth} ${important};
        line-height: 1 ${important};
        transform: translateY(-50%) !important;
      }

      && .ant-menu-submenu-arrow.cvicse-side-bar-submenu-arrow::before,
      && .ant-menu-submenu-arrow.cvicse-side-bar-submenu-arrow::after {
        content: none !important;
        display: none !important;
      }

      && .cvicse-side-bar-submenu-arrow-icon {
        display: block;
        width: ${sidebarSubmenuArrowLineWidth} ${important};
        height: ${sidebarSubmenuArrowLineWidth} ${important};
        overflow: visible;
        transform: rotate(0deg);
        transform-origin: center;
      }

      && .cvicse-side-bar-submenu-arrow.is-open .cvicse-side-bar-submenu-arrow-icon {
        transform: rotate(180deg);
      }

      && .cvicse-side-bar-submenu-arrow-icon path {
        fill: none;
        stroke: currentcolor;
        stroke-width: ${sidebarSubmenuArrowStrokeWidth} ${important};
        stroke-linecap: round;
        stroke-linejoin: round;
      }
    `;
  };

  return {
    popupMenu: css`
      ${createMenuStateStyles(true)}

      background: var(--cvicse-sidebar-bg) !important;
      border-radius: ${sidebarPopupBorderRadius} !important;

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
        min-inline-size: ${sidebarPopupMinInlineSize} !important;
        max-inline-size: ${sidebarPopupMaxInlineSize} !important;
        border-radius: ${sidebarPopupBorderRadius} !important;
        padding: ${sidebarPopupPaddingBlock} ${sidebarPopupPaddingInline} !important;
        overflow: hidden !important;
      }

      .ant-menu-vertical .ant-menu-item,
      .ant-menu-vertical .ant-menu-submenu-title {
        height: ${sidebarMenuSubItemHeight} !important;
        line-height: ${sidebarMenuSubItemHeight} !important;
        margin-inline: ${sidebarMenuItemMarginInline} !important;
        margin-block: ${sidebarMenuItemMarginBlock} !important;
        width: calc(
          100% - ${sidebarMenuItemMarginInline} - ${sidebarMenuItemMarginInline}
        ) !important;
        padding-inline: ${sidebarPopupMenuIconOffsetInlineStart} ${sidebarPopupPaddingInlineEnd} !important;
        min-inline-size: ${sidebarPopupMinInlineSize} !important;
        max-inline-size: ${sidebarPopupMaxInlineSize} !important;
        box-sizing: border-box !important;
      }

      .ant-menu-vertical .ant-menu-item .ant-menu-item-icon,
      .ant-menu-vertical .ant-menu-submenu-title .ant-menu-item-icon {
        margin-inline-start: 0 !important;
        margin-inline-end: ${sidebarPopupMenuIconGap} !important;
      }

      .ant-menu-vertical .ant-menu-item .ant-menu-title-content,
      .ant-menu-vertical .ant-menu-submenu-title .ant-menu-title-content {
        flex: 1 1 auto;
        min-width: 0 !important;
        line-height: ${sidebarMenuSubItemHeight} !important;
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
    `,
    root: css`
      display: flex;
      width: ${sidebarWidth};
      flex-shrink: 0;
      flex-direction: column;
      box-sizing: border-box;
      border: ${sidebarBorderWidth} solid var(--cvicse-sidebar-border-color);
      border-radius: ${sidebarBorderRadius};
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
        font-size: ${sidebarMenuFontSize};
      }

      ${createMenuStateStyles(false)}
    `,
    rootCollapsed: css`
      width: ${sidebarCollapsedWidth};
    `,
    header: css`
      border-bottom: ${sidebarBorderWidth} solid var(--cvicse-sidebar-border-color);
      min-height: ${sidebarHeaderMinHeight};
      padding-block: ${sidebarHeaderPaddingBlock};
      padding-inline-start: ${sidebarHeaderPaddingInlineStart};
      padding-inline-end: ${sidebarHeaderPaddingInlineEnd};
      display: flex;
      align-items: center;
      justify-content: flex-start;
      overflow: hidden;
      transition:
        padding-inline-start 200ms cubic-bezier(0.4, 0, 0.2, 1),
        padding-inline-end 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    headerCollapsed: css`
      padding-inline-start: calc(
        (
            ${sidebarCollapsedWidth} - ${sidebarBorderWidth} - ${sidebarBorderWidth} -
              ${sidebarCollapsedIconWidth}
          ) /
          2
      );
      padding-inline-end: ${sidebarHeaderCollapsedPaddingInlineEnd};
    `,
    headerInner: css`
      display: flex;
      align-items: center;
      justify-content: flex-start;
      min-width: 0;
      width: 100%;
      gap: ${sidebarHeaderContentGap};
      transition: gap 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    headerInnerCollapsed: css`
      justify-content: flex-start;
      gap: 0;
    `,
    headerIcon: css`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: ${sidebarHeaderIconWidth};
      height: ${sidebarHeaderIconHeight};
      font-size: ${sidebarHeaderIconFontSize};
      flex: 0 0 ${sidebarHeaderIconWidth};
      color: var(--cvicse-sidebar-header-text);

      /* 使传入的 img/svg 自动充满容器并保持比例，使用者无需自己写宽高样式 */
      > img,
      > svg {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    `,
    /* Collapsed-state icon container: independent size from expanded icon */
    headerIconCollapsed: css`
      width: ${sidebarCollapsedIconWidth};
      height: ${sidebarCollapsedIconHeight};
      flex: 0 0 ${sidebarCollapsedIconWidth};
    `,
    title: css`
      margin: 0;
      font-size: ${sidebarTitleFontSize};
      font-weight: 600;
      color: var(--cvicse-sidebar-header-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: ${sidebarTitleMaxWidth};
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
    /* Header content area (right of icon) — wraps title or headerContentRender */
    headerContent: css`
      min-width: 0;
      flex: 1;
      display: flex;
      align-items: center;
      opacity: 1;
      max-width: ${sidebarTitleMaxWidth};
      overflow: hidden;
      transition:
        opacity 140ms ease,
        max-width 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    headerContentCollapsed: css`
      max-width: 0;
      opacity: 0;
      pointer-events: none;
    `,
    menuWrap: css`
      flex: 1;
      min-height: 0;
      overflow-x: hidden;
      overflow-y: auto;
      padding: ${sidebarMenuPaddingBlock} 0;
      transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);

      /* === 基础布局覆盖：禁用 antd Menu 自带的颜色/背景过渡，保留几何属性动画 === */
      /* popup 场景（portal）与折叠态选择器互不命中，原因见折叠态注释 */
      && .ant-menu-item,
      && .ant-menu-submenu-title,
      && .ant-menu-submenu-arrow {
        transition: none !important;
      }

      /* title-content 只做快速 opacity 淡出；宽度/flex 即时收起避免布局抖动 */
      && .ant-menu-item .ant-menu-title-content,
      && .ant-menu-submenu-title .ant-menu-title-content {
        transition: opacity 120ms ease !important;
      }

      /* icon slot 独立过渡，不依赖父级 transition（transition 属性不可继承） */
      && .ant-menu-item .ant-menu-item-icon,
      && .ant-menu-submenu-title .ant-menu-item-icon {
        transition:
          margin-inline-start 200ms cubic-bezier(0.4, 0, 0.2, 1),
          margin-inline-end 200ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* 主 sidebar 顶层 item 在展开/折叠都不吃 antd padding，横向位置只由 item margin 与 icon slot margin 控制。 */
      && > .ant-menu.ant-menu-root.ant-menu-inline > .ant-menu-item,
      && > .ant-menu.ant-menu-root.ant-menu-inline > .ant-menu-submenu > .ant-menu-submenu-title {
        justify-content: flex-start;
        margin-inline: ${sidebarMenuItemMarginInline} !important;
        margin-block: ${sidebarMenuItemMarginBlock} !important;
        width: calc(
          100% - ${sidebarMenuItemMarginInline} - ${sidebarMenuItemMarginInline}
        ) !important;
        height: ${sidebarMenuItemHeight} !important;
        line-height: ${sidebarMenuItemHeight} !important;
        padding-inline: 0 !important;
      }

      /* 内联子菜单关闭 antd 的 px inlineIndent，缩进改走 SideBar 自己的尺寸 token。 */
      && .ant-menu-inline.ant-menu-sub .ant-menu-item,
      && .ant-menu-inline.ant-menu-sub .ant-menu-submenu-title {
        margin-inline: ${sidebarMenuItemMarginInline} !important;
        margin-block: ${sidebarMenuItemMarginBlock} !important;
        width: calc(
          100% - ${sidebarMenuItemMarginInline} - ${sidebarMenuItemMarginInline}
        ) !important;
        height: ${sidebarMenuSubItemHeight} !important;
        line-height: ${sidebarMenuSubItemHeight} !important;
      }

      /* === 折叠态覆盖 ===
         选择器包含 .ant-menu-inline-collapsed，该类在 portal 中不存在，
         因此折叠态规则不会影响 popup 弹层，两者完全隔离。            */
      && > .ant-menu.ant-menu-root.ant-menu-inline-collapsed {
        width: 100% !important;
      }

      /* 折叠态保持 flex-start，不切换锚点；padding 与展开态一致，避免瞬时反向位移。 */
      && > .ant-menu.ant-menu-root.ant-menu-inline-collapsed > .ant-menu-item,
      &&
        > .ant-menu.ant-menu-root.ant-menu-inline-collapsed
        > .ant-menu-submenu
        > .ant-menu-submenu-title {
        justify-content: flex-start;
        margin-inline: ${sidebarMenuItemMarginInline} !important;
        margin-block: ${sidebarMenuItemMarginBlock} !important;
        width: calc(
          100% - ${sidebarMenuItemMarginInline} - ${sidebarMenuItemMarginInline}
        ) !important;
        height: ${sidebarMenuItemHeight} !important;
        min-height: ${sidebarMenuItemHeight} !important;
        line-height: ${sidebarMenuItemHeight} !important;
        padding-inline: 0 !important;
      }

      /* 折叠态 icon 使用最终 collapsed width 作为固定目标，避免和 root width 动画叠加后先反向位移。 */
      && > .ant-menu.ant-menu-root.ant-menu-inline-collapsed > .ant-menu-item .ant-menu-item-icon,
      && > .ant-menu.ant-menu-root.ant-menu-inline-collapsed > .ant-menu-item .anticon,
      &&
        > .ant-menu.ant-menu-root.ant-menu-inline-collapsed
        > .ant-menu-submenu
        > .ant-menu-submenu-title
        .ant-menu-item-icon,
      &&
        > .ant-menu.ant-menu-root.ant-menu-inline-collapsed
        > .ant-menu-submenu
        > .ant-menu-submenu-title
        .anticon {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: ${sidebarMenuIconSize} !important;
        min-width: ${sidebarMenuIconSize} !important;
        height: ${sidebarMenuIconSize} !important;
        margin-inline-start: calc(
          (
              ${sidebarCollapsedWidth} - ${sidebarBorderWidth} - ${sidebarBorderWidth} -
                ${sidebarMenuItemMarginInline} - ${sidebarMenuItemMarginInline} -
                ${sidebarMenuIconSize}
            ) /
            2
        ) !important;
        margin-inline-end: 0 !important;
        font-size: ${sidebarMenuIconFontSize} !important;
        line-height: 1 !important;
      }

      /* title-content 折叠态：宽度/flex 即时清零，opacity 由上面的 transition 处理 */
      &&
        > .ant-menu.ant-menu-root.ant-menu-inline-collapsed
        > .ant-menu-item
        .ant-menu-title-content,
      &&
        > .ant-menu.ant-menu-root.ant-menu-inline-collapsed
        > .ant-menu-submenu
        > .ant-menu-submenu-title
        .ant-menu-title-content {
        margin-inline-start: 0 !important;
        width: 0 !important;
        min-width: 0 !important;
        height: 0 !important;
        max-height: 0 !important;
        flex: 0 0 0 !important;
        line-height: 0 !important;
        opacity: 0 !important;
        overflow: hidden !important;
        pointer-events: none !important;
      }

      /* prefers-reduced-motion：无障碍，关闭动效时直接跳到最终位置 */
      @media (prefers-reduced-motion: reduce) {
        && .ant-menu-item .ant-menu-item-icon,
        && .ant-menu-submenu-title .ant-menu-item-icon,
        && .ant-menu-item .ant-menu-title-content,
        && .ant-menu-submenu-title .ant-menu-title-content {
          transition: none !important;
        }
      }
    `,
    footer: css`
      min-height: ${sidebarFooterMinHeight};
      border-top: 1px solid var(--cvicse-sidebar-border-color);
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: ${token.paddingXS}px;
      padding-inline-start: ${sidebarFooterPaddingInlineStart};
      transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);
    `,
    /* 折叠态 footer 保持 flex-start，与 menu item 策略一致，避免锚点突变。
       用 padding-inline-start calc() 让 toggle button 视觉居中：
       offset = (collapsed-width - border-width * 2 - toggle-size) / 2
       transition: padding 已在 footer 基础规则里覆盖 padding-inline-start，无需额外声明。 */
    footerCollapsed: css`
      padding-inline: ${token.paddingXXS}px;
      padding-inline-start: calc(
        (
            ${sidebarCollapsedWidth} - ${sidebarBorderWidth} - ${sidebarBorderWidth} -
              ${sidebarFooterToggleSize}
          ) /
          2
      );
    `,
    footerToggle: css`
      width: ${sidebarFooterToggleSize};
      min-width: ${sidebarFooterToggleSize};
      display: inline-flex;
      justify-content: center;
      align-items: center;
      gap: ${token.marginXXS}px;
      min-height: ${sidebarFooterToggleMinHeight};
      border: none;
      border-radius: ${sidebarFooterToggleBorderRadius};
      background: transparent;
      cursor: pointer;
      font-size: ${sidebarMenuIconFontSize};
      line-height: 1;
      color: var(--cvicse-sidebar-footer-toggle-text);
      transition:
        background-color 150ms ease,
        color 150ms ease,
        transform 120ms ease;

      &&.ant-btn {
        padding: 0;
        box-shadow: none;
      }

      && .anticon {
        font-size: inherit;
        line-height: 1;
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
