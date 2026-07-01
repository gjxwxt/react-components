import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css }) => ({
  root: css`
    && {
      padding-block: var(--cvicse-pro-alert-padding-block, 8px);
      padding-inline: var(--cvicse-pro-alert-padding-inline, 12px);
      font-size: var(--cvicse-pro-alert-font-size, 14px);
    }

    && .ant-alert-icon {
      font-size: var(--cvicse-pro-alert-icon-size, 16px);
    }

    && .ant-alert-message,
    && .ant-alert-description {
      font-size: inherit;
    }
  `,
}));
