import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-form-item-label > label {
      color: ${token.colorTextSecondary};
    }
  `,
  item: css``,
  operation: css`
    margin-bottom: 0;
  `,
  footerButtons: css`
    display: inline-flex;
    gap: ${token.marginSM}px;
  `,
}));

