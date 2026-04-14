import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-descriptions-title {
      color: var(--cvicse-pro-description-title-color, ${token.colorTextSecondary});
      font-weight: 500;
    }

    .ant-descriptions.ant-descriptions-bordered
      > .ant-descriptions-view
      .ant-descriptions-row
      > .ant-descriptions-item-label {
      background: var(--cvicse-pro-description-label-bg, #f0f5fa);
      color: var(--cvicse-pro-description-label-color, ${token.colorText});
      font-weight: 500;
    }

    .ant-descriptions.ant-descriptions-bordered
      > .ant-descriptions-view
      .ant-descriptions-row
      > .ant-descriptions-item-content {
      color: var(--cvicse-pro-description-content-color, ${token.colorText});
    }

    .ant-descriptions-item-container .ant-descriptions-item-label {
      color: var(--cvicse-pro-description-label-color, ${token.colorText});
    }

    .ant-descriptions-item-container .ant-descriptions-item-content {
      color: var(--cvicse-pro-description-content-color, ${token.colorText});
    }
  `,
}));
