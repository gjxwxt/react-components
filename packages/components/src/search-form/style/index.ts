import { createStyles } from 'antd-style';
import {
  createScopedAntdControlStyles,
  createScopedAntdPickerPopupStyles,
} from '../../shared/scoped-antd-control-styles.js';

export const useStyles = createStyles(({ css, token }) => {
  const searchFormFieldMinWidth = 'var(--cvicse-search-form-field-min-width, 160px)';
  const searchFormFieldMaxWidth = 'var(--cvicse-search-form-field-max-width, 320px)';
  const searchFormActionsMinWidth = 'var(--cvicse-search-form-actions-min-width, 260px)';
  const searchFormRowGap = `var(--cvicse-search-form-row-gap, ${token.marginLG}px)`;
  const searchFormColumnGap = `var(--cvicse-search-form-column-gap, ${token.marginXL}px)`;
  const searchFormPadding = `var(--cvicse-search-form-padding, ${token.paddingLG}px)`;
  const searchFormActionSpaceGap = `var(--cvicse-search-form-action-space-gap, ${token.marginSM}px)`;
  const searchFormTogglePaddingInline = `var(--cvicse-search-form-toggle-padding-inline, ${token.paddingXS}px)`;
  const searchFormToggleFontSize = `var(--cvicse-search-form-toggle-font-size, ${token.fontSize}px)`;

  return {
    root: css`
      padding: ${searchFormPadding};
      ${createScopedAntdControlStyles({
        helperTextColor: token.colorTextSecondary,
        labelColor: token.colorTextSecondary,
      })}

      .ant-form {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        row-gap: ${searchFormRowGap};
        column-gap: ${searchFormColumnGap};
      }
    `,
    fieldsWrap: css`
      min-width: 0;
    `,
    fieldsWrapFlex: css`
      width: 100%;
      display: grid;
      /* 用 max() 确保每列最小宽度同时满足字段和操作区两侧需求：
         auto-fit 按此最小值算列数，操作区落入任意单列时都不会比 actions-min-width 窄。 */
      grid-template-columns: repeat(
        auto-fit,
        minmax(max(${searchFormFieldMinWidth}, ${searchFormActionsMinWidth}), 1fr)
      );
      gap: ${searchFormRowGap} ${searchFormColumnGap};
      align-items: start;
    `,
    fieldsWrapColumns: css`
      width: 100%;
      display: grid;
      grid-template-columns: repeat(var(--cvicse-search-form-columns, 1), minmax(0, 1fr));
      gap: ${searchFormRowGap} ${searchFormColumnGap};
      align-items: start;
    `,
    fieldItem: css`
      min-width: 0;

      && {
        margin-inline-end: 0;
        margin-bottom: 0;
      }

      .ant-form-item-row {
        display: grid;
        grid-template-columns: var(--cvicse-search-form-label-width, auto) minmax(0, 1fr);
        align-items: center;
        column-gap: 0;
        width: 100%;
      }

      .ant-form-item-label {
        width: auto;
        min-width: 0;
        padding: 0;
        text-align: var(--cvicse-search-form-label-align, right);
      }

      .ant-form-item-label > label {
        width: 100%;
        color: ${token.colorTextSecondary};
        justify-content: var(--cvicse-search-form-label-justify, flex-end);
        white-space: nowrap;
        text-align: inherit;
      }

      .ant-form-item-control {
        min-width: 0;
      }

      .ant-form-item-control-input,
      .ant-form-item-control-input-content {
        width: 100%;
      }

      .ant-input,
      .ant-picker,
      .ant-select,
      .ant-select-selector {
        width: 100%;
      }
    `,
    fieldItemFlex: css`
      width: 100%;
      max-width: ${searchFormFieldMaxWidth};
    `,
    fieldItemColumns: css`
      width: 100%;
    `,
    fullWidthControl: css`
      width: 100%;
    `,
    pickerPopup: css`
      ${createScopedAntdPickerPopupStyles()}
    `,
    gridFiller: css`
      min-width: 0;
      visibility: hidden;
      pointer-events: none;
    `,
    actionsWrap: css`
      min-width: 0;
      display: flex;
      align-items: center;
      grid-column: 1 / -1; /* default to full row, but we override in flex/columns mode to auto / -1 if possible */
    `,
    actionsWrapFlex: css`
      grid-column: auto / -1;
      min-width: ${searchFormActionsMinWidth};
    `,
    actionsWrapColumns: css`
      grid-column: auto / -1;
      width: 100%;
    `,
    actionsWrapLeft: css`
      justify-content: flex-start;
    `,
    actionsWrapRight: css`
      justify-content: flex-end;
    `,
    actionItem: css`
      width: 100%;

      && {
        margin-inline-end: 0;
        margin-bottom: 0;
      }

      .ant-form-item-row,
      .ant-form-item-control,
      .ant-form-item-control-input,
      .ant-form-item-control-input-content {
        width: 100%;
      }
    `,
    actionItemLeft: css`
      text-align: left;
    `,
    actionItemRight: css`
      text-align: right;
    `,
    actionSpace: css`
      width: 100%;

      && {
        gap: ${searchFormActionSpaceGap};
      }
    `,
    actionSpaceLeft: css`
      justify-content: flex-start;
    `,
    actionSpaceRight: css`
      justify-content: flex-end;
    `,
    collapseToggle: css`
      && {
        padding-inline: ${searchFormTogglePaddingInline};
        color: ${token.colorPrimary};
        font-size: ${searchFormToggleFontSize};
        white-space: nowrap;

        &:hover {
          color: ${token.colorPrimaryHover};
          text-decoration: none;
        }
      }
    `,
  };
});
