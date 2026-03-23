import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
  `,
  left: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXS + 2}px;
  `,
  titleWrap: css``,
  title: css`
    font-weight: ${token.fontWeightStrong};
  `,
  subTitle: css`
    opacity: 0.7;
    font-size: ${token.fontSizeSM}px;
  `,
}));
