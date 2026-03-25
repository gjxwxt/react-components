import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-form {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      row-gap: ${token.marginLG}px;
      column-gap: ${token.marginXL}px;
    }
  `,
  fieldsWrap: css`
    min-width: 0;
  `,
  fieldsWrapFlex: css`
    flex: 1 1 0;
    display: flex;
    flex-wrap: wrap;
    row-gap: ${token.marginLG}px;
    column-gap: ${token.marginXL}px;
  `,
  fieldsWrapColumns: css`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(var(--cvicse-search-form-columns), minmax(0, 1fr));
    gap: ${token.marginLG}px ${token.marginXL}px;
    align-items: start;
  `,
  fieldItem: css`
    margin-inline-end: 0 !important;
    margin-bottom: 0 !important;
    min-width: 0;

    .ant-form-item-row {
      display: grid;
      grid-template-columns: var(--cvicse-search-form-label-width) minmax(0, 1fr);
      align-items: center;
      column-gap: 0;
      width: 100%;
    }

    .ant-form-item-label {
      width: auto;
      min-width: 0;
      padding: 0;
      text-align: var(--cvicse-search-form-label-align);
    }

    .ant-form-item-label > label {
      width: 100%;
      color: ${token.colorTextSecondary};
      justify-content: var(--cvicse-search-form-label-justify);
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
    flex: 1 1 var(--cvicse-search-form-field-max-width);
    min-width: var(--cvicse-search-form-field-min-width);
    max-width: var(--cvicse-search-form-field-max-width);
  `,
  fieldItemColumns: css`
    width: 100%;
  `,
  fullWidthControl: css`
    width: 100%;
  `,
  gridFiller: css`
    min-width: 0;
    visibility: hidden;
    pointer-events: none;
  `,
  actionsWrap: css`
    min-width: 0;
    display: flex;
    justify-content: flex-end;
    align-items: center;
  `,
  actionsWrapFlex: css`
    margin-left: auto;
    min-width: var(--cvicse-search-form-actions-min-width);
  `,
  actionsWrapColumns: css`
    width: 100%;
  `,
  actionsWrapLeft: css`
    justify-content: flex-start;
  `,
  actionsWrapRight: css`
    justify-content: flex-end;
  `,
  actionItem: css`
    margin-inline-end: 0 !important;
    margin-bottom: 0 !important;
    width: 100%;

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
    gap: ${token.marginSM}px !important;
  `,
  actionSpaceLeft: css`
    justify-content: flex-start;
  `,
  actionSpaceRight: css`
    justify-content: flex-end;
  `,
}));
