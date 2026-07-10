import { createStyles } from 'antd-style';
import {
  createScopedAntdControlStyles,
  createScopedAntdPickerPopupStyles,
} from '../../shared/scoped-antd-control-styles.js';

export const useStyles = createStyles(({ css, token }) => {
  const proFormLabelWidth = 'var(--cvicse-pro-form-label-width, 140px)';
  const proFormFooterOffset =
    'var(--cvicse-pro-form-footer-offset, var(--cvicse-pro-form-label-width, 0px))';
  const proFormLabelTooltipGap = 'var(--cvicse-pro-form-label-tooltip-gap, 4px)';
  const proFormErrorFontSize = 'var(--cvicse-pro-form-error-font-size, 12px)';
  const proFormSmallFontSize = `var(--cvicse-pro-form-small-font-size, ${token.fontSizeSM}px)`;
  const proFormRowGap = `var(--cvicse-pro-form-row-gap, ${token.marginSM}px)`;
  const proFormColumnGap = `var(--cvicse-pro-form-column-gap, ${token.margin}px)`;
  const proFormReadonlyMinHeight = `var(--cvicse-pro-form-readonly-min-height, ${token.controlHeight}px)`;
  const proFormFooterButtonGap = `var(--cvicse-pro-form-footer-button-gap, ${token.marginSM}px)`;
  const proFormItemMarginBottom = `var(--cvicse-pro-form-item-margin-bottom, ${token.marginLG}px)`;

  return {
    root: css`
      ${createScopedAntdControlStyles({
        helperTextColor: token.colorTextDescription || token.colorTextSecondary,
        helperTextFontSize: proFormSmallFontSize,
        labelColor: token.colorTextSecondary,
        formItemMarginBottom: proFormItemMarginBottom,
      })}

      .ant-form-item-label > label {
        color: ${token.colorTextSecondary};
      }

      .cvicse-pro-form-item-fixed-label {
        .ant-form-item-label {
          width: ${proFormLabelWidth};
          max-width: ${proFormLabelWidth};
          flex: 0 0 ${proFormLabelWidth};
        }

        .ant-form-item-control {
          min-width: 0;
          flex: 1 1 0;
        }
      }

      .ant-form-item-explain-error {
        font-size: ${proFormErrorFontSize};
      }

      .ant-form-small .ant-form-item-label > label {
        font-size: ${proFormSmallFontSize};
      }

      .ant-form-small .cvicse-pro-form-label-wrap .anticon {
        font-size: ${proFormSmallFontSize};
      }
    `,
    labelWrap: css`
      display: inline-flex;
      align-items: center;
      gap: ${proFormLabelTooltipGap};
    `,
    item: css``,
    itemFixedLabel: css`
      .ant-form-item-label {
        width: ${proFormLabelWidth};
        max-width: ${proFormLabelWidth};
        flex: 0 0 ${proFormLabelWidth};
      }

      .ant-form-item-control {
        min-width: 0;
        flex: 1 1 0;
      }
    `,
    fullWidthControl: css`
      width: 100%;
    `,
    pickerPopup: css`
      ${createScopedAntdPickerPopupStyles()}
    `,
    grid: css`
      display: grid;
      gap: ${proFormRowGap} ${proFormColumnGap};
      align-items: start;
    `,
    readonlyValue: css`
      color: ${token.colorText};
      line-height: ${token.lineHeight};
      word-break: break-word;
      display: inline-flex;
      align-items: center;
      width: 100%;
      min-height: ${proFormReadonlyMinHeight};
    `,
    operation: css`
      margin-bottom: 0;
    `,
    footer: css`
      display: flex;
      width: 100%;
      justify-content: flex-start;
    `,
    footerOffset: css`
      margin-inline-start: ${proFormFooterOffset};
    `,
    footerCenter: css`
      justify-content: center;
    `,
    footerRight: css`
      justify-content: flex-end;
    `,
    footerButtons: css`
      display: inline-flex;
      gap: ${proFormFooterButtonGap};
    `,
  };
});
