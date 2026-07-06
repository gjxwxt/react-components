import { createStyles } from 'antd-style';
import { createScopedAntdControlStyles } from '../../shared/scoped-antd-control-styles.js';

export const useStyles = createStyles(({ css, token }) => {
  const nodeMinHeight = 'var(--cvicse-pro-tree-node-min-height, var(--cvicse-field-height-sm, 24px))';
  const inlineGap = 'var(--cvicse-pro-tree-inline-gap, var(--cvicse-space-xs, 4px))';
  const actionGap = 'var(--cvicse-pro-tree-action-gap, var(--cvicse-space-xs, 4px))';
  const actionOffset = 'var(--cvicse-pro-tree-action-offset, var(--cvicse-space-xs, 4px))';
  const panelPadding = `var(--cvicse-pro-tree-panel-padding, ${token.paddingSM}px)`;
  const headerGap = `var(--cvicse-pro-tree-header-gap, ${token.marginXS}px)`;
  const headerMarginBottom = `var(--cvicse-pro-tree-header-margin-bottom, ${token.marginXS}px)`;
  const headerPaddingInline = `var(--cvicse-pro-tree-header-padding-inline, ${token.paddingXXS}px)`;
  const titleFontSize = `var(--cvicse-pro-tree-title-font-size, ${token.fontSizeLG}px)`;
  const emptyMinHeight = 'var(--cvicse-pro-tree-empty-min-height, 160px)';
  const emptyPaddingBlock = `var(--cvicse-pro-tree-empty-padding-block, ${token.paddingLG}px)`;
  const emptyPaddingInline = `var(--cvicse-pro-tree-empty-padding-inline, ${token.paddingSM}px)`;
  const titleActionReservedWidth = 'var(--cvicse-pro-tree-title-action-reserved-width, 20px)';
  const nodeIconFontSize = `var(--cvicse-pro-tree-node-icon-font-size, ${token.fontSize}px)`;

  return {
    root: css`
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      ${createScopedAntdControlStyles({
        helperTextColor: token.colorTextSecondary,
        labelColor: token.colorText,
      })}

      .ant-tree .ant-tree-node-content-wrapper {
        display: inline-flex;
        align-items: center;
        min-height: ${nodeMinHeight};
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
      border-radius: var(--cvicse-control-border-radius-lg, ${token.borderRadiusLG}px);
      box-shadow: ${token.boxShadowTertiary};
      padding: ${panelPadding};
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
      gap: ${headerGap};
      margin-bottom: ${headerMarginBottom};
      padding: 0 ${headerPaddingInline};
    `,
    title: css`
      margin-bottom: ${headerMarginBottom};
      padding: 0 ${headerPaddingInline};
      color: ${token.colorTextHeading};
      font-size: ${titleFontSize};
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
      min-height: ${emptyMinHeight};
      padding-block: ${emptyPaddingBlock};
      padding-inline: ${emptyPaddingInline};
      border-radius: var(--cvicse-control-border-radius-md, ${token.borderRadius}px);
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
      min-height: ${nodeMinHeight};
    `,
    customTitle: css`
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding-right: calc(${actionOffset} + ${titleActionReservedWidth});
      display: flex;
      align-items: center;
      line-height: normal;

      .anticon {
        margin-right: ${inlineGap};
        font-size: ${nodeIconFontSize};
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
      gap: ${actionGap};
      background: ${token.colorBgContainer};
      padding-left: ${actionGap};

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
