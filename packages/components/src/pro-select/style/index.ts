import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css }) => {
  const heightSm = 'var(--cvicse-pro-select-height-sm, 24px)';
  const heightMd = 'var(--cvicse-pro-select-height-md, 32px)';
  const heightLg = 'var(--cvicse-pro-select-height-lg, 40px)';
  const fontSizeSm = 'var(--cvicse-pro-select-font-size-sm, 14px)';
  const fontSizeMd = 'var(--cvicse-pro-select-font-size-md, 14px)';
  const fontSizeLg = 'var(--cvicse-pro-select-font-size-lg, 16px)';
  const paddingInline = 'var(--cvicse-pro-select-padding-inline, 11px)';

  return {
    root: css`
      && {
        font-size: ${fontSizeMd};
      }

      &&.ant-select-single:not(.ant-select-customize-input) .ant-select-selector {
        height: ${heightMd};
        padding-inline: ${paddingInline};
        font-size: ${fontSizeMd};
      }

      &&.ant-select-single:not(.ant-select-customize-input) .ant-select-selection-item,
      &&.ant-select-single:not(.ant-select-customize-input) .ant-select-selection-placeholder {
        line-height: calc(${heightMd} - 2px);
      }

      &&.ant-select-single.ant-select-sm:not(.ant-select-customize-input) .ant-select-selector {
        height: ${heightSm};
        font-size: ${fontSizeSm};
      }

      &&.ant-select-single.ant-select-sm:not(.ant-select-customize-input)
        .ant-select-selection-item,
      &&.ant-select-single.ant-select-sm:not(.ant-select-customize-input)
        .ant-select-selection-placeholder {
        line-height: calc(${heightSm} - 2px);
      }

      &&.ant-select-single.ant-select-lg:not(.ant-select-customize-input) .ant-select-selector {
        height: ${heightLg};
        font-size: ${fontSizeLg};
      }

      &&.ant-select-single.ant-select-lg:not(.ant-select-customize-input)
        .ant-select-selection-item,
      &&.ant-select-single.ant-select-lg:not(.ant-select-customize-input)
        .ant-select-selection-placeholder {
        line-height: calc(${heightLg} - 2px);
      }

      &&.ant-select-multiple .ant-select-selector {
        min-height: ${heightMd};
        font-size: ${fontSizeMd};
      }

      &&.ant-select-multiple.ant-select-sm .ant-select-selector {
        min-height: ${heightSm};
        font-size: ${fontSizeSm};
      }

      &&.ant-select-multiple.ant-select-lg .ant-select-selector {
        min-height: ${heightLg};
        font-size: ${fontSizeLg};
      }
    `,
    readonly: css`
      display: inline-flex;
      align-items: center;
      min-height: var(--cvicse-pro-select-readonly-min-height, 32px);
      font-size: ${fontSizeMd};
    `,
    popup: css`
      && .ant-select-item {
        min-height: var(--cvicse-pro-select-option-height, 32px);
        padding-block: var(--cvicse-pro-select-option-padding-block, 5px);
        padding-inline: var(--cvicse-pro-select-option-padding-inline, 12px);
        font-size: var(--cvicse-pro-select-option-font-size, 14px);
      }

      && .ant-select-item-option-content {
        font-size: inherit;
      }
    `,
  };
});
