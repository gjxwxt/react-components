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
    justify-content: center;
    min-width: 0;
    transition:
      padding-left 0.2s ease,
      transform 0.2s ease;
  `,
  tabLabelHoverClosable: css`
    padding-left: calc(${token.fontSizeSM}px + ${token.marginXS}px);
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
  tabsCloseIconOnHover: css`
    .ant-tabs-tab-btn {
      min-width: 0;
    }

    .ant-tabs-tab-remove {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: calc(${token.fontSizeSM}px + ${token.marginXS}px);
      margin-left: 0;
      margin-right: 0;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }

    .ant-tabs-tab:hover [data-hover-close-balance='true'],
    .ant-tabs-tab-active [data-hover-close-balance='true'],
    .ant-tabs-tab:focus-within [data-hover-close-balance='true'] {
      padding-left: ${token.marginXXS}px;
      transform: translateX(calc(-1 * (${token.fontSizeSM}px + ${token.marginXS}px) / 2));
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
