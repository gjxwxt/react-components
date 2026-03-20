import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: grid;
    gap: ${token.marginMD}px;
  `,
  row: css`
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    padding: ${token.paddingSM}px ${token.paddingMD}px;
    background: ${token.colorBgContainer};
    display: grid;
    gap: ${token.marginSM}px;
  `,
  rowFields: css`
    display: grid;
    gap: ${token.marginXS}px ${token.marginMD}px;

    @media (max-width: 960px) {
      grid-template-columns: 1fr;
    }
  `,
  readonlyValue: css`
    color: ${token.colorText};
    line-height: ${token.lineHeight}px;
    word-break: break-word;
    display: inline-block;
    min-height: 22px;
  `,
}));
