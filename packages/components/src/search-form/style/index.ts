import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    --cvicse-search-form-columns: 1;
    --cvicse-search-form-field-min-width: 160px;
    --cvicse-search-form-field-max-width: 320px;
    --cvicse-search-form-actions-min-width: 176px;
    --cvicse-search-form-label-width: auto;
    --cvicse-search-form-label-align: right;
    --cvicse-search-form-label-justify: flex-end;
    --cvicse-search-form-row-gap: ${token.marginLG}px;
    --cvicse-search-form-column-gap: ${token.marginXL}px;

    padding: ${token.paddingLG}px;

    .ant-form {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      row-gap: var(--cvicse-search-form-row-gap);
      column-gap: var(--cvicse-search-form-column-gap);
    }
  `,
  fieldsWrap: css`
    min-width: 0;
  `,
  fieldsWrapFlex: css`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(var(--cvicse-search-form-field-min-width), 1fr));
    gap: var(--cvicse-search-form-row-gap) var(--cvicse-search-form-column-gap);
    align-items: start;
  `,
  fieldsWrapColumns: css`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(var(--cvicse-search-form-columns), minmax(0, 1fr));
    gap: var(--cvicse-search-form-row-gap) var(--cvicse-search-form-column-gap);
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
    width: 100%;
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
    align-items: center;
    grid-column: 1 / -1; /* default to full row, but we override in flex/columns mode to auto / -1 if possible */
  `,
  actionsWrapFlex: css`
    grid-column: auto / -1;
    min-width: var(--cvicse-search-form-actions-min-width);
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
      gap: ${token.marginSM}px;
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
      padding-inline: ${token.paddingXS}px;
      color: ${token.colorPrimary};
      font-size: ${token.fontSize}px;
      white-space: nowrap;

      &:hover {
        color: ${token.colorPrimaryHover};
        text-decoration: none;
      }
    }
  `,
}));
