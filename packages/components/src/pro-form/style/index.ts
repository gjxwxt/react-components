import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-form-item-label > label {
      color: ${token.colorTextSecondary};
    }

    .ant-form-item-explain-error {
      font-size: 12px;
    }

    .ant-form-small .ant-form-item-label > label {
      font-size: ${token.fontSizeSM}px;
    }

    .ant-form-small .cvicse-pro-form-label-wrap .anticon {
      font-size: ${token.fontSizeSM}px;
    }

    .ant-input[disabled],
    .ant-input-disabled,
    .ant-input-affix-wrapper.ant-input-affix-wrapper-disabled,
    .ant-input-number-disabled,
    .ant-picker.ant-picker-disabled {
      background: var(--cvicse-pro-form-disabled-bg, #f0f5fa);
      border-color: var(--cvicse-pro-form-disabled-border, #a4dce7);
      color: var(--cvicse-pro-form-disabled-text, #c5cacf);
    }

    .ant-input[disabled],
    .ant-input-disabled,
    .ant-input-affix-wrapper.ant-input-affix-wrapper-disabled .ant-input,
    .ant-input-number-disabled .ant-input-number-input {
      -webkit-text-fill-color: var(--cvicse-pro-form-disabled-text, #c5cacf);
      color: var(--cvicse-pro-form-disabled-text, #c5cacf);
    }
  `,
  labelWrap: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
  `,
  item: css``,
  itemFixedLabel: css`
    .ant-form-item-label {
      width: var(--cvicse-pro-form-label-width);
      max-width: var(--cvicse-pro-form-label-width);
      flex: 0 0 var(--cvicse-pro-form-label-width);
    }

    .ant-form-item-control {
      min-width: 0;
      flex: 1 1 0;
    }
  `,
  fullWidthControl: css`
    width: 100%;
  `,
  grid: css`
    display: grid;
    gap: ${token.marginSM}px ${token.margin}px;
    align-items: start;
  `,
  readonlyValue: css`
    color: ${token.colorText};
    line-height: ${token.lineHeight};
    word-break: break-word;
    display: inline-flex;
    align-items: center;
    width: 100%;
    min-height: ${token.controlHeight}px;
  `,
  operation: css`
    margin-bottom: 0;
  `,
  footer: css`
    display: flex;
    width: 100%;
    justify-content: flex-start;
  `,
  footerCenter: css`
    justify-content: center;
  `,
  footerRight: css`
    justify-content: flex-end;
  `,
  footerButtons: css`
    display: inline-flex;
    gap: ${token.marginSM}px;
  `,
}));
