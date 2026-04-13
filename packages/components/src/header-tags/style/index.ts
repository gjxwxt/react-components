import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    align-items: center;
    gap: ${token.marginSM}px;
    width: 100%;
  `,
  tabsHost: css`
    flex: 1;
    min-width: 0;
  `,
  tabs: css`
    && {
      margin-bottom: 0;
    }

    .ant-tabs-nav {
      margin-bottom: 0;
    }

    && .ant-tabs-tab {
      position: relative;
      overflow: hidden;
    }

    && .ant-tabs-tab.ant-tabs-tab-active {
      background: #eaf3ff;
    }

    && .ant-tabs-tab.ant-tabs-tab-with-remove .ant-tabs-tab-btn {
      margin-right: 0;
    }

    && .ant-tabs-tab.ant-tabs-tab-with-remove {
      transition: padding-inline-end 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    && .ant-tabs-tab.ant-tabs-tab-with-remove:hover,
    && .ant-tabs-tab.ant-tabs-tab-with-remove:focus-within {
      padding-inline-end: 24px;
    }

    && .ant-tabs-tab .ant-tabs-tab-remove {
      position: absolute;
      right: ${token.marginXXS}px;
      top: 50%;
      margin: 0;
      opacity: 0 !important;
      pointer-events: none !important;
      transform: translate(6px, -50%);
      transition:
        opacity 160ms ease,
        transform 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    && .ant-tabs-tab:hover .ant-tabs-tab-remove,
    && .ant-tabs-tab:focus-within .ant-tabs-tab-remove {
      opacity: 1 !important;
      pointer-events: auto !important;
      transform: translate(0, -50%);
    }

    && .cvicse-header-tags-tab-label-closable {
      transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    && .ant-tabs-tab:hover .cvicse-header-tags-tab-label-closable,
    && .ant-tabs-tab:focus-within .cvicse-header-tags-tab-label-closable {
      transform: translateX(-10px);
    }
  `,
  tabsShowCloseButtonAlways: css`
    && .ant-tabs-tab.ant-tabs-tab-with-remove {
      padding-inline-end: 24px;
    }

    && .ant-tabs-tab .ant-tabs-tab-remove {
      opacity: 1 !important;
      pointer-events: auto !important;
      transform: translate(0, -50%);
    }

    && .cvicse-header-tags-tab-label-closable {
      transform: translateX(-10px);
    }
  `,
  tabLabel: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
  `,
  tabTitle: css`
    display: inline-block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    vertical-align: bottom;
  `,
  tabLabelWithIcon: css`
    margin-left: ${token.marginXXS}px;
  `,
  tabsWithScrollButtons: css`
    .ant-tabs-nav-wrap {
      overflow-x: auto !important;
      overflow-y: hidden;
      scrollbar-width: none;
    }

    .ant-tabs-nav-wrap::before,
    .ant-tabs-nav-wrap::after {
      display: none !important;
      box-shadow: none !important;
    }

    .ant-tabs-nav-wrap::-webkit-scrollbar {
      display: none;
    }

    .ant-tabs-nav-operations {
      display: none;
    }

    .ant-tabs-nav-list {
      transform: translate(0, 0) !important;
    }
  `,
  scrollActions: css`
    display: inline-flex;
    align-items: center;
    gap: ${token.marginXXS}px;
  `,
}));
