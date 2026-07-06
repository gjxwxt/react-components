import { createStyles } from 'antd-style';
import { createScopedAntdControlStyles } from '../../shared/scoped-antd-control-styles.js';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    ${createScopedAntdControlStyles({
      helperTextColor: token.colorTextSecondary,
      labelColor: token.colorText,
    })}
  `,
  defaultMinWidth: css`
    min-width: var(--cvicse-pro-tree-select-min-width, 220px);
  `,
  popup: css`
    .ant-select-tree {
      font-size: var(--cvicse-field-font-size-md, 14px);
    }

    .ant-select-tree .ant-select-tree-node-content-wrapper {
      min-height: var(--cvicse-pro-tree-node-min-height, var(--cvicse-field-height-sm, 24px));
      display: inline-flex;
      align-items: center;
    }
  `,
}));
