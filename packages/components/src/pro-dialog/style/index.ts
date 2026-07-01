import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css }) => ({
  root: css`
    && .ant-modal {
      top: var(--cvicse-pro-dialog-top, 100px);
      padding-bottom: var(--cvicse-pro-dialog-padding-bottom, 24px);
    }

    && .ant-modal-content {
      padding-block: var(--cvicse-pro-dialog-content-padding-block, 20px);
      padding-inline: var(--cvicse-pro-dialog-content-padding-inline, 24px);
      border-radius: var(--cvicse-pro-dialog-border-radius, 8px);
    }

    && .ant-modal-title {
      font-size: var(--cvicse-pro-dialog-title-font-size, 16px);
    }

    && .ant-modal-close {
      top: var(--cvicse-pro-dialog-close-offset, 12px);
      inset-inline-end: var(--cvicse-pro-dialog-close-offset, 12px);
      width: var(--cvicse-pro-dialog-close-button-size, 32px);
      height: var(--cvicse-pro-dialog-close-button-size, 32px);
      border-radius: var(--cvicse-pro-dialog-close-border-radius, 4px);
    }

    && .ant-modal-close-x {
      width: 100%;
      height: 100%;
      align-items: center;
      font-size: var(--cvicse-pro-dialog-close-icon-size, 16px);
      line-height: var(--cvicse-pro-dialog-close-button-size, 32px);
    }

    && .ant-modal-footer {
      margin-top: var(--cvicse-pro-dialog-footer-margin-top, 12px);
    }

    && .ant-modal-footer > .ant-btn + .ant-btn {
      margin-inline-start: var(--cvicse-pro-dialog-footer-button-gap, 8px);
    }
  `,
  body: css`
    overflow-y: auto;
  `,
}));
