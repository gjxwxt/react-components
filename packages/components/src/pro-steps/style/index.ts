import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  horizontal: css`
    &.ant-steps {
      .ant-steps-item-container {
        display: flex;
        align-items: center;
        gap: ${token.marginXS}px;
      }

      .ant-steps-item-icon {
        margin-bottom: 0;
      }

      .ant-steps-item-content {
        min-height: auto;
      }
    }
  `,
  footer: css`
    margin-top: 24px;
    display: flex;
    gap: 8px;
  `,
}));
