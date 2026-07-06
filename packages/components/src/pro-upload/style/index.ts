import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => {
  const contentGap = `var(--cvicse-pro-upload-content-gap, ${token.marginXS}px)`;
  const contentPaddingBlock = `var(--cvicse-pro-upload-content-padding-block, ${token.paddingMD}px)`;
  const contentPaddingInline = `var(--cvicse-pro-upload-content-padding-inline, ${token.paddingSM}px)`;
  const illustrationSize = 'var(--cvicse-pro-upload-illustration-size, 48px)';
  const titleFontSize = `var(--cvicse-pro-upload-title-font-size, ${token.fontSize}px)`;
  const hintFontSize = `var(--cvicse-pro-upload-hint-font-size, ${token.fontSizeSM}px)`;
  const actionsGap = `var(--cvicse-pro-upload-actions-gap, ${token.marginXS}px)`;
  const actionsMarginTop = `var(--cvicse-pro-upload-actions-margin-top, ${token.marginXS}px)`;
  const summaryGap = `var(--cvicse-pro-upload-summary-gap, ${token.marginXS}px)`;
  const summaryMarginTop = `var(--cvicse-pro-upload-summary-margin-top, ${token.marginSM}px)`;
  const summaryFontSize = `var(--cvicse-pro-upload-summary-font-size, ${token.fontSizeSM}px)`;

  return {
    root: css`
      display: flex;
      flex-direction: column;
    `,
    draggerWrap: css`
      width: 100%;

      .ant-upload-wrapper .ant-upload-list {
        margin-top: ${actionsMarginTop};
      }

      .ant-upload-wrapper .ant-upload-list .ant-upload-list-item,
      .ant-upload-wrapper .ant-upload-list .ant-upload-list-item-name {
        font-size: ${summaryFontSize};
      }
    `,
    draggerContent: css`
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: ${contentGap};
      padding-block: ${contentPaddingBlock};
      padding-inline: ${contentPaddingInline};
      text-align: center;
      transition: all 0.3s;
    `,
    illustration: css`
      width: ${illustrationSize};
      height: ${illustrationSize};
      margin-bottom: ${contentGap};
      object-fit: contain;
      user-select: none;
      opacity: 0.85;
    `,
    dragTitle: css`
      color: ${token.colorText};
      font-size: ${titleFontSize};
      margin: 0;
    `,
    dragHint: css`
      color: ${token.colorTextDescription};
      font-size: ${hintFontSize};
      margin: 0;
    `,
    actions: css`
      display: flex;
      justify-content: flex-end;
      gap: ${actionsGap};
      margin-top: ${actionsMarginTop};
    `,
    summary: css`
      margin-top: ${summaryMarginTop};
      display: grid;
      gap: ${summaryGap};
      width: 100%;
      font-size: ${summaryFontSize};
      color: ${token.colorTextSecondary};
    `,
    summaryMeta: css`
      display: inline-flex;
      align-items: center;
      gap: ${summaryGap};
      flex-wrap: wrap;
    `,
    errorAlert: css`
      width: 100%;

      .ant-alert {
        padding-block: var(--cvicse-pro-alert-padding-block, 8px);
        padding-inline: var(--cvicse-pro-alert-padding-inline, 12px);
      }

      .ant-alert-message {
        font-size: ${summaryFontSize};
      }
    `,
  };
});
