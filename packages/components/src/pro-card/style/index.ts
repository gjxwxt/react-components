import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => {
  return {
    hoverCardWrapper: css`
      position: relative;
    `,
    cardActions: css`
      display: flex;
      justify-content: flex-end;
      margin-bottom: 10px;
      margin-right: 10px;
      position: absolute;
      top: 16px;
      right: 16px;
      z-index: 10;
    `,
    actionTrigger: css`
      cursor: pointer;
      color: ${token.colorTextDescription};
      background: ${token.colorBgContainer};
      border: none;
      border-radius: 50%;
      padding: 4px;
      box-shadow: ${token.boxShadowTertiary};
      transition: all 0.3s;

      &:hover {
        color: ${token.colorPrimary};
      }
    `,
  };
});
