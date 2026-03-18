import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-upload-wrapper {
      width: 100%;
    }
  `,
  actions: css`
    display: flex;
    justify-content: flex-end;
    margin-top: ${token.marginSM}px;
  `,
}));

