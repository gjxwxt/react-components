import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    align-items: center;
    gap: ${token.marginSM}px;
    width: 100%;
  `,
  tabs: css`
    flex: 1;
    min-width: 0;

    && {
      margin-bottom: 0;
    }

    .ant-tabs-nav {
      margin-bottom: 0;
    }
  `,
  tabLabel: css`
    display: inline-flex;
    align-items: center;
  `,
  tabLabelWithIcon: css`
    margin-left: ${token.marginXXS}px;
  `,
}));
