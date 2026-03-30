import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css }) => ({
  dashed: css`
    && {
      border-style: dashed;
    }
  `,
}));
