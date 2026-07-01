import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  root: css`
    && .ant-empty-image {
      height: var(--cvicse-pro-empty-image-height, 100px);
    }

    && .ant-empty-description {
      font-size: var(--cvicse-pro-empty-description-font-size, 14px);
    }
  `,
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
    padding: 0 var(--cvicse-pro-empty-description-padding-inline, ${token.paddingSM}px);
    text-align: center;
    font-size: var(--cvicse-pro-empty-description-font-size, 14px);
    color: ${token.colorTextDescription};
    pointer-events: none;
  `,
}));
