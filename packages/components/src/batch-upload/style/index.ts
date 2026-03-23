import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    flex-direction: column;
  `,
  draggerWrap: css`
    width: 100%;
  `,
  actions: css`
    display: flex;
    justify-content: flex-end;
    gap: ${token.marginXS}px;
    margin-top: ${token.marginSM}px;
  `,
  summary: css`
    margin-top: ${token.marginSM}px;
    display: flex;
    align-items: center;
    gap: ${token.marginSM}px;
    flex-wrap: wrap;
    color: ${token.colorTextSecondary};
  `,
  errorAlert: css`
    width: 100%;
  `,
}));
