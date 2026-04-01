import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => {
  return {
    root: css`
      --cvicse-pro-tree-node-min-height: ${token.controlHeightSM}px;
      --cvicse-pro-tree-inline-gap: ${token.marginXS}px;
      --cvicse-pro-tree-action-gap: ${token.marginXXS}px;
      --cvicse-pro-tree-action-offset: ${token.paddingXS}px;

      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;

      .ant-tree .ant-tree-node-content-wrapper {
        display: inline-flex;
        align-items: center;
        min-height: var(--cvicse-pro-tree-node-min-height);
      }

      .ant-tree .ant-tree-title {
        display: inline-flex;
        align-items: center;
        flex: 1;
        min-width: 0;
      }
    `,
    panel: css`
      background: ${token.colorBgContainer};
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${token.borderRadiusLG}px;
      box-shadow: ${token.boxShadowTertiary};
      padding: ${token.paddingSM}px;
    `,
    plain: css`
      background: transparent;
      border: none;
      border-radius: 0;
      box-shadow: none;
      padding: 0;
    `,
    header: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${token.marginXS}px;
      margin-bottom: ${token.marginXS}px;
      padding: 0 ${token.paddingXXS}px;
    `,
    title: css`
      margin-bottom: ${token.marginXS}px;
      padding: 0 ${token.paddingXXS}px;
      color: ${token.colorTextHeading};
      font-size: ${token.fontSizeLG}px;
      font-weight: ${token.fontWeightStrong};
      line-height: ${token.lineHeightLG};
    `,
    searchBox: css`
      flex: 1;
      min-width: 0;
    `,
    toolbar: css`
      display: flex;
      align-items: center;
      gap: var(--cvicse-pro-tree-action-gap);
      flex-shrink: 0;
    `,
    body: css`
      flex: 1;
      min-height: 0;
      height: 100%;
      overflow: hidden;
    `,
    bodyAuto: css`
      overflow: visible;
      height: auto;
    `,
    emptyWrap: css`
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 160px;
      padding: ${token.paddingLG}px ${token.paddingSM}px;
      border-radius: ${token.borderRadius}px;
      background: ${token.colorBgContainer};
    `,
    highlight: css`
      background-color: transparent;
      color: ${token.colorPrimary};
      font-weight: 600;
      padding: 0;
    `,

    customNodeBase: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      position: relative;
      min-height: var(--cvicse-pro-tree-node-min-height);
    `,
    customTitle: css`
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding-right: calc(var(--cvicse-pro-tree-action-offset) + 20px);
      display: flex;
      align-items: center;
      line-height: normal;

      .anticon {
        margin-right: var(--cvicse-pro-tree-inline-gap);
        font-size: ${token.fontSize}px;
        display: flex;
        align-items: center;
      }
    `,

    customAction: css`
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      display: none;
      align-items: center;
      gap: var(--cvicse-pro-tree-action-gap);
      background: ${token.colorBgContainer};
      padding-left: var(--cvicse-pro-tree-action-gap);

      .ant-tree-treenode:hover &,
      &:focus-within {
        display: flex;
        z-index: 1;
      }

      .ant-tree-node-selected & {
        background: ${token.controlItemBgActive};
      }
    `,
  };
});
