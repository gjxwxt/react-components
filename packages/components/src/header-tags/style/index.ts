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
  `,
  tabLabel: css`
    display: inline-flex;
    align-items: center;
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
  tabsCloseIconOnHover: css`
    .ant-tabs-tab-remove {
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }

    .ant-tabs-tab:hover .ant-tabs-tab-remove,
    .ant-tabs-tab-active .ant-tabs-tab-remove,
    .ant-tabs-tab:focus-within .ant-tabs-tab-remove {
      opacity: 1;
      pointer-events: auto;
    }
  `,
  scrollActions: css`
    display: inline-flex;
    align-items: center;
    gap: ${token.marginXXS}px;
  `,
}));
