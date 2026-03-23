import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-form-item-label > label {
      color: ${token.colorTextSecondary};
    }
  `,
  labelWrap: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
  `,
  item: css``,
  fullWidthControl: css`
    width: 100%;
  `,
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
