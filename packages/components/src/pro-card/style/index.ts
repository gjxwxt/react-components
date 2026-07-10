import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => {
  return {
    hoverCardWrapper: css`
      position: relative;
    `,
    card: css`
      && .ant-card-body {
        padding: var(--cvicse-pro-card-body-padding, 16px);
      }
    `,
    cardActions: css`
      display: flex;
      justify-content: flex-end;
      margin-bottom: var(--cvicse-pro-card-action-gap, 10px);
      margin-right: var(--cvicse-pro-card-action-gap, 10px);
      position: absolute;
      top: var(--cvicse-pro-card-action-offset, 16px);
      right: var(--cvicse-pro-card-action-offset, 16px);
      z-index: 10;
    `,
    actionTrigger: css`
      cursor: pointer;
      color: ${token.colorTextDescription};
      background: ${token.colorBgContainer};
      border: none;
      border-radius: 50%;
      padding: var(--cvicse-pro-card-action-trigger-padding, 4px);
      box-shadow: ${token.boxShadowTertiary};
      transition: all 0.3s;

      &:hover {
        color: ${token.colorPrimary};
      }
    `,
  };
});
