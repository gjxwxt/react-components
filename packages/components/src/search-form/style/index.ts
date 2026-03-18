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
    margin-right: ${token.marginMD}px !important;
    margin-bottom: ${token.marginSM}px !important;

    .ant-form-item-label > label {
      color: ${token.colorTextSecondary};
    }

    .ant-input,
    .ant-select-selector {
      min-width: 120px;
    }
  `,
  actionItem: css`
    margin-right: 0 !important;
    margin-bottom: ${token.marginSM}px !important;
  `,
  actionSpace: css`
    gap: ${token.marginSM}px !important;
  `,
}));
