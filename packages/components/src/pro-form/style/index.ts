import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-form-item-label > label {
      color: ${token.colorTextSecondary};
    }
  `,
  item: css``,
  grid: css`
    display: grid;
    gap: ${token.marginSM}px ${token.margin}px;
    align-items: start;
  `,
  readonlyValue: css`
    color: ${token.colorText};
    line-height: ${token.lineHeight}px;
    word-break: break-word;
    display: inline-block;
    min-height: 22px;
  `,
  operation: css`
    margin-bottom: 0;
  `,
  footer: css`
    display: flex;
    width: 100%;
    justify-content: flex-start;
  `,
  footerCenter: css`
    justify-content: center;
  `,
  footerRight: css`
    justify-content: flex-end;
  `,
  footerButtons: css`
    display: inline-flex;
    gap: ${token.marginSM}px;
  `,
}));
