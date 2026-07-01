import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css }) => {
  const heightSm = 'var(--cvicse-pro-button-height-sm, 24px)';
  const heightMd = 'var(--cvicse-pro-button-height-md, 32px)';
  const heightLg = 'var(--cvicse-pro-button-height-lg, 40px)';
  const fontSizeSm = 'var(--cvicse-pro-button-font-size-sm, 14px)';
  const fontSizeMd = 'var(--cvicse-pro-button-font-size-md, 14px)';
  const fontSizeLg = 'var(--cvicse-pro-button-font-size-lg, 16px)';
  const paddingSm = 'var(--cvicse-pro-button-padding-inline-sm, 7px)';
  const paddingMd = 'var(--cvicse-pro-button-padding-inline-md, 15px)';
  const paddingLg = 'var(--cvicse-pro-button-padding-inline-lg, 15px)';

  return {
    root: css`
      && {
        height: ${heightMd};
        padding-inline: ${paddingMd};
        font-size: ${fontSizeMd};
        gap: var(--cvicse-pro-button-icon-gap, 8px);
      }

      &&.ant-btn-sm {
        height: ${heightSm};
        padding-inline: ${paddingSm};
        font-size: ${fontSizeSm};
      }

      &&.ant-btn-lg {
        height: ${heightLg};
        padding-inline: ${paddingLg};
        font-size: ${fontSizeLg};
      }

      &&.ant-btn-icon-only {
        width: ${heightMd};
        padding-inline: 0;
      }

      &&.ant-btn-icon-only.ant-btn-sm {
        width: ${heightSm};
      }

      &&.ant-btn-icon-only.ant-btn-lg {
        width: ${heightLg};
      }
    `,
    dashed: css`
      && {
        border-style: dashed;
      }
    `,
  };
});
