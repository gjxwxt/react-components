import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    .ant-form-inline {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      row-gap: ${token.marginSM}px;
      column-gap: ${token.marginMD}px;
    }
  `,
  fieldItem: css`
    .ant-form-item-label > label {
      color: ${token.colorTextSecondary};
    }

    .ant-input,
    .ant-select-selector {
      min-width: 120px;
    }
  `,
  fullWidthControl: css`
    width: 100%;
  `,
  actionItem: css`
  `,
  actionItemRight: css`
    margin-left: auto;
  `,
  actionSpace: css`
    gap: ${token.marginSM}px !important;
  `,
}));
