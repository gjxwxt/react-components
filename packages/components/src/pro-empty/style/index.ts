import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  root: css``,
  imageShell: css`
    position: relative;
    width: 100%;
    height: 100%;
  `,
  imageContent: css`
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    > * {
      max-width: 100%;
      max-height: 100%;
    }
  `,
  overlayDescription: css`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 12%;
    margin: 0;
    padding: 0 ${token.paddingSM}px;
    text-align: center;
    color: ${token.colorTextDescription};
    pointer-events: none;
  `,
}));
