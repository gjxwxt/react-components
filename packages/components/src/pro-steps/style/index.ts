import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css }) => ({
  root: css`
    width: 100%;
  `,
  panel: css`
    margin-top: var(--cvicse-pro-steps-panel-margin-top, 24px);
  `,
  footer: css`
    margin-top: var(--cvicse-pro-steps-footer-margin-top, 24px);
    display: flex;
    gap: var(--cvicse-pro-steps-footer-gap, 12px);
  `,
}));
