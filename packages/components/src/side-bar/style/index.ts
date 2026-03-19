import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    background: ${token.colorBgContainer};
    transition: width 0.2s ease;
    overflow: hidden;
  `,
  uncollapsedHeader: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${token.marginSM}px;
    gap: ${token.marginXS}px;
    padding: ${token.paddingSM}px;
  `,
  collapsedHeader: css`
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: ${token.marginSM}px;
    gap: ${token.marginXS}px;
    padding: ${token.paddingSM}px;
  `,
  title: css`
    margin: 0;
    font-size: ${token.fontSize}px;
    font-weight: 600;
    color: ${token.colorText};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  `,
  collapsedRoot: css`
    .ant-menu-title-content {
      opacity: 0;
      width: 0;
      overflow: hidden;
    }
  `,
}));

