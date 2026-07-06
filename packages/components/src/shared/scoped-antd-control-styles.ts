type ScopedAntdControlLabelMinHeightMode = 'horizontal-only' | 'none';

export interface ScopedAntdControlStyleOptions {
  helperTextColor: string;
  helperTextFontSize?: string;
  labelColor?: string;
  labelFontSize?: string;
  labelMinHeightMode?: ScopedAntdControlLabelMinHeightMode;
  formItemMarginBottom?: string;
}

export const createScopedAntdControlStyles = ({
  helperTextColor,
  helperTextFontSize = 'var(--cvicse-font-size-sm, 12px)',
  labelColor,
  labelFontSize = 'var(--cvicse-font-size-md, 14px)',
  labelMinHeightMode = 'horizontal-only',
  formItemMarginBottom,
}: ScopedAntdControlStyleOptions) => {
  const fontSizeSm = 'var(--cvicse-font-size-sm, 12px)';
  const fontSizeMd = 'var(--cvicse-font-size-md, 14px)';
  const fontSizeLg = 'var(--cvicse-font-size-lg, 16px)';
  const controlHeightSm = 'var(--cvicse-control-height-sm, 24px)';
  const controlHeightMd = 'var(--cvicse-control-height-md, 32px)';
  const controlHeightLg = 'var(--cvicse-control-height-lg, 40px)';
  const controlPaddingBlockSm = 'var(--cvicse-control-padding-block-sm, 1px)';
  const controlPaddingBlockMd = 'var(--cvicse-control-padding-block-md, 4px)';
  const controlPaddingBlockLg = 'var(--cvicse-control-padding-block-lg, 7px)';
  const controlPaddingInlineSm = 'var(--cvicse-control-padding-inline-sm, 7px)';
  const controlPaddingInlineMd = 'var(--cvicse-control-padding-inline-md, 11px)';
  const controlPaddingInlineLg = 'var(--cvicse-control-padding-inline-lg, 15px)';
  const controlRadiusSm = 'var(--cvicse-control-border-radius-sm, 4px)';
  const controlRadiusMd = 'var(--cvicse-control-border-radius-md, 6px)';
  const controlRadiusLg = 'var(--cvicse-control-border-radius-lg, 8px)';
  const controlIconSizeSm = 'var(--cvicse-control-icon-size-sm, 10px)';
  const controlIconSizeMd = 'var(--cvicse-control-icon-size-md, 11px)';
  const controlIconSizeLg = 'var(--cvicse-control-icon-size-lg, 13px)';
  const selectHeightSm =
    'var(--cvicse-pro-select-height-sm, var(--cvicse-control-height-sm, 24px))';
  const selectHeightMd =
    'var(--cvicse-pro-select-height-md, var(--cvicse-control-height-md, 32px))';
  const selectHeightLg =
    'var(--cvicse-pro-select-height-lg, var(--cvicse-control-height-lg, 40px))';
  const selectFontSizeSm =
    'var(--cvicse-pro-select-font-size-sm, var(--cvicse-font-size-sm, 12px))';
  const selectFontSizeMd =
    'var(--cvicse-pro-select-font-size-md, var(--cvicse-font-size-md, 14px))';
  const selectFontSizeLg =
    'var(--cvicse-pro-select-font-size-lg, var(--cvicse-font-size-lg, 16px))';
  const selectPaddingInline =
    'var(--cvicse-pro-select-padding-inline, var(--cvicse-control-padding-inline-md, 11px))';
  const choiceSizeSm = 'var(--cvicse-choice-size-sm, 14px)';
  const choiceSizeMd = 'var(--cvicse-choice-size-md, 16px)';
  const choiceSizeLg = 'var(--cvicse-choice-size-lg, 18px)';
  const choiceGapSm = 'var(--cvicse-choice-gap-sm, 6px)';
  const choiceGapMd = 'var(--cvicse-choice-gap-md, 8px)';
  const choiceGapLg = 'var(--cvicse-choice-gap-lg, 10px)';
  const choiceDotSizeSm = 'var(--cvicse-choice-dot-size-sm, 6px)';
  const choiceDotSizeMd = 'var(--cvicse-choice-dot-size-md, 8px)';
  const choiceDotSizeLg = 'var(--cvicse-choice-dot-size-lg, 10px)';
  const checkboxTickWidthSm = 'var(--cvicse-checkbox-tick-width-sm, 4px)';
  const checkboxTickWidthMd = 'var(--cvicse-checkbox-tick-width-md, 5px)';
  const checkboxTickWidthLg = 'var(--cvicse-checkbox-tick-width-lg, 6px)';
  const checkboxTickHeightSm = 'var(--cvicse-checkbox-tick-height-sm, 7px)';
  const checkboxTickHeightMd = 'var(--cvicse-checkbox-tick-height-md, 9px)';
  const checkboxTickHeightLg = 'var(--cvicse-checkbox-tick-height-lg, 10px)';
  const switchHeight = 'var(--cvicse-switch-height, 22px)';
  const switchHeightSm = 'var(--cvicse-switch-height-sm, 16px)';
  const switchMinWidth = 'var(--cvicse-switch-min-width, 44px)';
  const switchMinWidthSm = 'var(--cvicse-switch-min-width-sm, 28px)';
  const switchPadding = 'var(--cvicse-switch-padding, 2px)';
  const switchHandleSize = 'var(--cvicse-switch-handle-size, 18px)';
  const switchHandleSizeSm = 'var(--cvicse-switch-handle-size-sm, 12px)';
  const switchInnerFontSize = 'var(--cvicse-switch-inner-font-size, 12px)';
  const switchInnerFontSizeSm = 'var(--cvicse-switch-inner-font-size-sm, 10px)';
  const switchInnerMinMargin = 'var(--cvicse-switch-inner-min-margin, 9px)';
  const switchInnerMaxMargin = 'var(--cvicse-switch-inner-max-margin, 24px)';
  const switchInnerMinMarginSm = 'var(--cvicse-switch-inner-min-margin-sm, 6px)';
  const switchInnerMaxMarginSm = 'var(--cvicse-switch-inner-max-margin-sm, 16px)';
  const labelMinHeightStyles =
    labelMinHeightMode === 'horizontal-only'
      ? `
        .ant-form-horizontal .ant-form-item-label > label {
          min-height: ${controlHeightMd};
          display: inline-flex;
          align-items: center;
        }

        .ant-form-horizontal.ant-form-small .ant-form-item-label > label {
          min-height: ${controlHeightSm};
        }

        .ant-form-horizontal.ant-form-large .ant-form-item-label > label {
          min-height: ${controlHeightLg};
        }
      `
      : '';
  const resolvedLabelColor = labelColor ? `color: ${labelColor};` : '';
  const formItemMarginBottomStyles = formItemMarginBottom
    ? `
        .ant-form-item {
          margin-bottom: ${formItemMarginBottom};
        }
      `
    : '';

  return `
    .ant-form-item {
      font-size: ${fontSizeMd};
    }

    .ant-form-small .ant-form-item {
      font-size: ${fontSizeSm};
    }

    .ant-form-large .ant-form-item {
      font-size: ${fontSizeLg};
    }

    ${formItemMarginBottomStyles}

    .ant-form-item-label > label {
      ${resolvedLabelColor}
      font-size: ${labelFontSize};
    }

    .ant-form-small .ant-form-item-label > label {
      font-size: ${fontSizeSm};
    }

    .ant-form-large .ant-form-item-label > label {
      font-size: ${fontSizeLg};
    }

    .ant-form-item-label .anticon,
    .ant-form-item-label .ant-form-item-tooltip {
      font-size: ${controlIconSizeMd};
    }

    .ant-form-small .ant-form-item-label .anticon,
    .ant-form-small .ant-form-item-label .ant-form-item-tooltip {
      font-size: ${controlIconSizeSm};
    }

    .ant-form-large .ant-form-item-label .anticon,
    .ant-form-large .ant-form-item-label .ant-form-item-tooltip {
      font-size: ${controlIconSizeLg};
    }

    ${labelMinHeightStyles}

    .ant-form-item-control-input {
      min-height: ${controlHeightMd};
    }

    .ant-form-item-control-input-content {
      font-size: inherit;
    }

    .ant-form-small .ant-form-item-control-input {
      min-height: ${controlHeightSm};
    }

    .ant-form-large .ant-form-item-control-input {
      min-height: ${controlHeightLg};
    }

    .ant-form-item-explain,
    .ant-form-item-extra {
      margin-top: var(--cvicse-space-xs, 4px);
      font-size: ${helperTextFontSize};
      line-height: 1.5;
      color: ${helperTextColor};
    }

    .ant-form-item-explain-error {
      font-size: ${helperTextFontSize};
    }

    input.ant-input,
    .ant-input-affix-wrapper {
      height: ${controlHeightMd};
      padding: ${controlPaddingBlockMd} ${controlPaddingInlineMd};
      font-size: ${fontSizeMd};
      border-radius: ${controlRadiusMd};
    }

    .ant-input-affix-wrapper .ant-input-prefix,
    .ant-input-affix-wrapper .ant-input-suffix,
    .ant-input-affix-wrapper .ant-input-password-icon {
      font-size: ${controlIconSizeMd};
    }

    input.ant-input.ant-input-sm,
    .ant-input-affix-wrapper-sm {
      height: ${controlHeightSm};
      padding: ${controlPaddingBlockSm} ${controlPaddingInlineSm};
      font-size: ${fontSizeSm};
      border-radius: ${controlRadiusSm};
    }

    .ant-input-affix-wrapper-sm .ant-input-prefix,
    .ant-input-affix-wrapper-sm .ant-input-suffix,
    .ant-input-affix-wrapper-sm .ant-input-password-icon {
      font-size: ${controlIconSizeSm};
    }

    input.ant-input.ant-input-lg,
    .ant-input-affix-wrapper-lg {
      height: ${controlHeightLg};
      padding: ${controlPaddingBlockLg} ${controlPaddingInlineLg};
      font-size: ${fontSizeLg};
      border-radius: ${controlRadiusLg};
    }

    .ant-input-affix-wrapper-lg .ant-input-prefix,
    .ant-input-affix-wrapper-lg .ant-input-suffix,
    .ant-input-affix-wrapper-lg .ant-input-password-icon {
      font-size: ${controlIconSizeLg};
    }

    .ant-input-affix-wrapper input.ant-input {
      height: auto;
      padding: 0;
      font-size: inherit;
      border-radius: 0;
    }

    .ant-input-search .ant-input-search-button {
      height: ${controlHeightMd};
      font-size: ${fontSizeMd};
      border-radius: ${controlRadiusMd};
    }

    .ant-input-search .ant-input-search-button.ant-btn-icon-only {
      width: ${controlHeightMd};
      padding-inline: 0;
    }

    .ant-input-search .ant-input-search-button .anticon {
      font-size: ${controlIconSizeMd};
    }

    .ant-input-search.ant-input-search-sm .ant-input-search-button,
    .ant-input-search .ant-input-search-button.ant-btn-sm {
      height: ${controlHeightSm};
      font-size: ${fontSizeSm};
      border-radius: ${controlRadiusSm};
    }

    .ant-input-search.ant-input-search-sm .ant-input-search-button.ant-btn-icon-only,
    .ant-input-search .ant-input-search-button.ant-btn-sm.ant-btn-icon-only {
      width: ${controlHeightSm};
    }

    .ant-input-search.ant-input-search-sm .ant-input-search-button .anticon,
    .ant-input-search .ant-input-search-button.ant-btn-sm .anticon {
      font-size: ${controlIconSizeSm};
    }

    .ant-input-search.ant-input-search-lg .ant-input-search-button,
    .ant-input-search .ant-input-search-button.ant-btn-lg {
      height: ${controlHeightLg};
      font-size: ${fontSizeLg};
      border-radius: ${controlRadiusLg};
    }

    .ant-input-search.ant-input-search-lg .ant-input-search-button.ant-btn-icon-only,
    .ant-input-search .ant-input-search-button.ant-btn-lg.ant-btn-icon-only {
      width: ${controlHeightLg};
    }

    .ant-input-search.ant-input-search-lg .ant-input-search-button .anticon,
    .ant-input-search .ant-input-search-button.ant-btn-lg .anticon {
      font-size: ${controlIconSizeLg};
    }

    textarea.ant-input {
      min-height: ${controlHeightMd};
      padding: ${controlPaddingBlockMd} ${controlPaddingInlineMd};
      font-size: ${fontSizeMd};
      border-radius: ${controlRadiusMd};
    }

    textarea.ant-input.ant-input-sm {
      min-height: ${controlHeightSm};
      padding: ${controlPaddingBlockSm} ${controlPaddingInlineSm};
      font-size: ${fontSizeSm};
      border-radius: ${controlRadiusSm};
    }

    textarea.ant-input.ant-input-lg {
      min-height: ${controlHeightLg};
      padding: ${controlPaddingBlockLg} ${controlPaddingInlineLg};
      font-size: ${fontSizeLg};
      border-radius: ${controlRadiusLg};
    }

    .ant-input-number {
      height: ${controlHeightMd};
      padding-inline: ${controlPaddingInlineMd};
      font-size: ${fontSizeMd};
      border-radius: ${controlRadiusMd};
    }

    .ant-input-number-sm {
      height: ${controlHeightSm};
      padding-inline: ${controlPaddingInlineSm};
      font-size: ${fontSizeSm};
      border-radius: ${controlRadiusSm};
    }

    .ant-input-number-lg {
      height: ${controlHeightLg};
      padding-inline: ${controlPaddingInlineLg};
      font-size: ${fontSizeLg};
      border-radius: ${controlRadiusLg};
    }

    .ant-input-number-input-wrap {
      height: 100%;
    }

    .ant-input-number-input {
      height: 100%;
      padding: 0;
      font-size: inherit;
    }

    .ant-picker {
      height: ${controlHeightMd};
      padding: ${controlPaddingBlockMd} ${controlPaddingInlineMd};
      font-size: ${fontSizeMd};
      border-radius: ${controlRadiusMd};
    }

    .ant-picker-small {
      height: ${controlHeightSm};
      padding: ${controlPaddingBlockSm} ${controlPaddingInlineSm};
      font-size: ${fontSizeSm};
      border-radius: ${controlRadiusSm};
    }

    .ant-picker-large {
      height: ${controlHeightLg};
      padding: ${controlPaddingBlockLg} ${controlPaddingInlineLg};
      font-size: ${fontSizeLg};
      border-radius: ${controlRadiusLg};
    }

    .ant-picker-input > input {
      font-size: inherit;
    }

    .ant-picker .ant-picker-suffix,
    .ant-picker .ant-picker-clear,
    .ant-picker .ant-picker-range-separator {
      font-size: ${controlIconSizeMd};
    }

    .ant-picker-small .ant-picker-suffix,
    .ant-picker-small .ant-picker-clear,
    .ant-picker-small .ant-picker-range-separator {
      font-size: ${controlIconSizeSm};
    }

    .ant-picker-large .ant-picker-suffix,
    .ant-picker-large .ant-picker-clear,
    .ant-picker-large .ant-picker-range-separator {
      font-size: ${controlIconSizeLg};
    }

    .ant-select {
      font-size: ${selectFontSizeMd};
    }

    .ant-select-single:not(.ant-select-customize-input) .ant-select-selector {
      height: ${selectHeightMd};
      padding-inline: ${selectPaddingInline};
      font-size: ${selectFontSizeMd};
      border-radius: ${controlRadiusMd};
    }

    .ant-select-single:not(.ant-select-customize-input) .ant-select-selection-item,
    .ant-select-single:not(.ant-select-customize-input) .ant-select-selection-placeholder {
      font-size: ${selectFontSizeMd};
      line-height: calc(${selectHeightMd} - 2px);
    }

    .ant-select .ant-select-arrow,
    .ant-select .ant-select-clear {
      font-size: ${controlIconSizeMd};
    }

    .ant-select .ant-select-selector {
      font-size: inherit;
    }

    .ant-select .ant-select-selection-search {
      display: flex;
      align-items: center;
    }

    .ant-select .ant-select-selection-search-input {
      height: 100%;
      font-size: inherit;
      line-height: inherit;
    }

    .ant-select.ant-select-sm {
      font-size: ${selectFontSizeSm};
    }

    .ant-select-single.ant-select-sm:not(.ant-select-customize-input) .ant-select-selector {
      height: ${selectHeightSm};
      padding-inline: ${controlPaddingInlineSm};
      font-size: ${selectFontSizeSm};
      border-radius: ${controlRadiusSm};
    }

    .ant-select-single.ant-select-sm:not(.ant-select-customize-input) .ant-select-selection-item,
    .ant-select-single.ant-select-sm:not(.ant-select-customize-input)
      .ant-select-selection-placeholder {
      font-size: ${selectFontSizeSm};
      line-height: calc(${selectHeightSm} - 2px);
    }

    .ant-select.ant-select-sm .ant-select-arrow,
    .ant-select.ant-select-sm .ant-select-clear {
      font-size: ${controlIconSizeSm};
    }

    .ant-select.ant-select-lg {
      font-size: ${selectFontSizeLg};
    }

    .ant-select-single.ant-select-lg:not(.ant-select-customize-input) .ant-select-selector {
      height: ${selectHeightLg};
      padding-inline: ${controlPaddingInlineLg};
      font-size: ${selectFontSizeLg};
      border-radius: ${controlRadiusLg};
    }

    .ant-select-single.ant-select-lg:not(.ant-select-customize-input) .ant-select-selection-item,
    .ant-select-single.ant-select-lg:not(.ant-select-customize-input)
      .ant-select-selection-placeholder {
      font-size: ${selectFontSizeLg};
      line-height: calc(${selectHeightLg} - 2px);
    }

    .ant-select.ant-select-lg .ant-select-arrow,
    .ant-select.ant-select-lg .ant-select-clear {
      font-size: ${controlIconSizeLg};
    }

    .ant-select-multiple .ant-select-selector {
      min-height: ${selectHeightMd};
      padding-block: 1px;
      padding-inline: ${controlPaddingInlineMd};
      border-radius: ${controlRadiusMd};
      font-size: ${selectFontSizeMd};
    }

    .ant-select-multiple.ant-select-sm .ant-select-selector {
      min-height: ${selectHeightSm};
      padding-inline: ${controlPaddingInlineSm};
      border-radius: ${controlRadiusSm};
      font-size: ${selectFontSizeSm};
    }

    .ant-select-multiple.ant-select-lg .ant-select-selector {
      min-height: ${selectHeightLg};
      padding-inline: ${controlPaddingInlineLg};
      border-radius: ${controlRadiusLg};
      font-size: ${selectFontSizeLg};
    }

    .ant-checkbox-wrapper,
    .ant-radio-wrapper {
      display: inline-flex;
      align-items: center;
      gap: ${choiceGapMd};
      font-size: ${fontSizeMd};
      line-height: inherit;
    }

    .ant-checkbox,
    .ant-radio {
      top: 0;
      align-self: center;
    }

    .ant-checkbox-wrapper .ant-checkbox + span,
    .ant-radio-wrapper .ant-radio + span {
      padding-inline-start: 0;
      padding-inline-end: 0;
      font-size: inherit;
      line-height: inherit;
    }

    .ant-checkbox-inner,
    .ant-radio-inner {
      width: ${choiceSizeMd};
      height: ${choiceSizeMd};
    }

    .ant-radio-inner::after {
      width: ${choiceDotSizeMd};
      height: ${choiceDotSizeMd};
      margin-block-start: calc(${choiceDotSizeMd} / -2);
      margin-inline-start: calc(${choiceDotSizeMd} / -2);
    }

    .ant-checkbox .ant-checkbox-inner::after {
      width: ${checkboxTickWidthMd};
      height: ${checkboxTickHeightMd};
    }

    .ant-form-small .ant-checkbox-wrapper,
    .ant-form-small .ant-radio-wrapper {
      gap: ${choiceGapSm};
      font-size: ${fontSizeSm};
    }

    .ant-form-large .ant-checkbox-wrapper,
    .ant-form-large .ant-radio-wrapper {
      gap: ${choiceGapLg};
      font-size: ${fontSizeLg};
    }

    .ant-form-small .ant-checkbox-inner,
    .ant-form-small .ant-radio-inner {
      width: ${choiceSizeSm};
      height: ${choiceSizeSm};
    }

    .ant-form-small .ant-radio-inner::after {
      width: ${choiceDotSizeSm};
      height: ${choiceDotSizeSm};
      margin-block-start: calc(${choiceDotSizeSm} / -2);
      margin-inline-start: calc(${choiceDotSizeSm} / -2);
    }

    .ant-form-small .ant-checkbox .ant-checkbox-inner::after {
      width: ${checkboxTickWidthSm};
      height: ${checkboxTickHeightSm};
    }

    .ant-form-large .ant-checkbox-inner,
    .ant-form-large .ant-radio-inner {
      width: ${choiceSizeLg};
      height: ${choiceSizeLg};
    }

    .ant-form-large .ant-radio-inner::after {
      width: ${choiceDotSizeLg};
      height: ${choiceDotSizeLg};
      margin-block-start: calc(${choiceDotSizeLg} / -2);
      margin-inline-start: calc(${choiceDotSizeLg} / -2);
    }

    .ant-form-large .ant-checkbox .ant-checkbox-inner::after {
      width: ${checkboxTickWidthLg};
      height: ${checkboxTickHeightLg};
    }

    .ant-switch {
      min-width: ${switchMinWidth};
      height: ${switchHeight};
      line-height: ${switchHeight};
    }

    .ant-switch .ant-switch-handle {
      top: ${switchPadding};
      inset-inline-start: ${switchPadding};
      width: ${switchHandleSize};
      height: ${switchHandleSize};
    }

    .ant-switch .ant-switch-inner {
      height: 100%;
      padding-inline-start: ${switchInnerMaxMargin};
      padding-inline-end: ${switchInnerMinMargin};
    }

    .ant-switch .ant-switch-inner-checked,
    .ant-switch .ant-switch-inner-unchecked {
      min-height: ${switchHeight};
      font-size: ${switchInnerFontSize};
      line-height: ${switchHeight};
    }

    .ant-switch .ant-switch-inner-checked {
      margin-inline-start: calc(-100% + ${switchHandleSize} + ${switchPadding} * 2 - ${switchInnerMaxMargin} * 2);
      margin-inline-end: calc(100% - ${switchHandleSize} - ${switchPadding} * 2 + ${switchInnerMaxMargin} * 2);
    }

    .ant-switch .ant-switch-inner-unchecked {
      margin-top: calc(${switchHeight} * -1);
      margin-inline-start: 0;
      margin-inline-end: 0;
    }

    .ant-switch.ant-switch-checked .ant-switch-handle {
      inset-inline-start: calc(100% - ${switchHandleSize} - ${switchPadding});
    }

    .ant-switch.ant-switch-checked .ant-switch-inner {
      padding-inline-start: ${switchInnerMinMargin};
      padding-inline-end: ${switchInnerMaxMargin};
    }

    .ant-switch.ant-switch-checked .ant-switch-inner-checked {
      margin-inline-start: 0;
      margin-inline-end: 0;
    }

    .ant-switch.ant-switch-checked .ant-switch-inner-unchecked {
      margin-inline-start: calc(100% - ${switchHandleSize} - ${switchPadding} * 2 + ${switchInnerMaxMargin} * 2);
      margin-inline-end: calc(-100% + ${switchHandleSize} + ${switchPadding} * 2 - ${switchInnerMaxMargin} * 2);
    }

    .ant-switch.ant-switch-small {
      min-width: ${switchMinWidthSm};
      height: ${switchHeightSm};
      line-height: ${switchHeightSm};
    }

    .ant-switch.ant-switch-small .ant-switch-handle {
      width: ${switchHandleSizeSm};
      height: ${switchHandleSizeSm};
    }

    .ant-switch.ant-switch-small .ant-switch-inner {
      padding-inline-start: ${switchInnerMaxMarginSm};
      padding-inline-end: ${switchInnerMinMarginSm};
    }

    .ant-switch.ant-switch-small .ant-switch-inner-checked,
    .ant-switch.ant-switch-small .ant-switch-inner-unchecked {
      min-height: ${switchHeightSm};
      font-size: ${switchInnerFontSizeSm};
      line-height: ${switchHeightSm};
    }

    .ant-switch.ant-switch-small .ant-switch-inner-checked {
      margin-inline-start: calc(-100% + ${switchHandleSizeSm} + ${switchPadding} * 2 - ${switchInnerMaxMarginSm} * 2);
      margin-inline-end: calc(100% - ${switchHandleSizeSm} - ${switchPadding} * 2 + ${switchInnerMaxMarginSm} * 2);
    }

    .ant-switch.ant-switch-small .ant-switch-inner-unchecked {
      margin-top: calc(${switchHeightSm} * -1);
    }

    .ant-switch.ant-switch-small.ant-switch-checked .ant-switch-handle {
      inset-inline-start: calc(100% - ${switchHandleSizeSm} - ${switchPadding});
    }

    .ant-switch.ant-switch-small.ant-switch-checked .ant-switch-inner {
      padding-inline-start: ${switchInnerMinMarginSm};
      padding-inline-end: ${switchInnerMaxMarginSm};
    }

    .ant-switch.ant-switch-small.ant-switch-checked .ant-switch-inner-unchecked {
      margin-inline-start: calc(100% - ${switchHandleSizeSm} - ${switchPadding} * 2 + ${switchInnerMaxMarginSm} * 2);
      margin-inline-end: calc(-100% + ${switchHandleSizeSm} + ${switchPadding} * 2 - ${switchInnerMaxMarginSm} * 2);
    }
  `;
};

export const createScopedAntdPickerPopupStyles = () => {
  const pickerPanelFontSize =
    'var(--cvicse-picker-panel-font-size, var(--cvicse-font-size-md, 14px))';
  const pickerPanelWeekFontSize =
    'var(--cvicse-picker-panel-week-font-size, var(--cvicse-font-size-sm, 12px))';
  const pickerPanelCellSize = 'var(--cvicse-picker-panel-cell-size, 24px)';
  const pickerPanelTimeOptionHeight = 'var(--cvicse-picker-panel-time-option-height, 28px)';

  return `
    font-size: ${pickerPanelFontSize};

    .ant-picker-panel-container,
    .ant-picker-panel,
    .ant-picker-header,
    .ant-picker-body,
    .ant-picker-content,
    .ant-picker-footer,
    .ant-picker-footer-extra,
    .ant-picker-ranges,
    .ant-picker-time-panel-column {
      font-size: inherit;
    }

    .ant-picker-header-view,
    .ant-picker-header button,
    .ant-picker-cell,
    .ant-picker-cell-inner,
    .ant-picker-time-panel-column > li,
    .ant-picker-now-btn,
    .ant-picker-ok button,
    .ant-picker-ranges li {
      font-size: inherit;
    }

    .ant-picker-content th {
      font-size: ${pickerPanelWeekFontSize};
      line-height: ${pickerPanelCellSize};
    }

    .ant-picker-cell-inner {
      min-width: ${pickerPanelCellSize};
      height: ${pickerPanelCellSize};
      line-height: ${pickerPanelCellSize};
    }

    .ant-picker-time-panel-column > li {
      min-height: ${pickerPanelTimeOptionHeight};
      line-height: ${pickerPanelTimeOptionHeight};
    }
  `;
};
