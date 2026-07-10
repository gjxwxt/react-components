import { createStyles } from 'antd-style';
import { createScopedAntdControlStyles } from '../../shared/scoped-antd-control-styles.js';

export const useStyles = createStyles(({ css, token }) => {
  const formGap = `var(--cvicse-dynamic-form-gap, ${token.marginMD}px)`;
  const rowGap = `var(--cvicse-dynamic-form-row-gap, ${token.marginSM}px)`;
  const rowColumnGap = `var(--cvicse-dynamic-form-row-column-gap, ${token.marginMD}px)`;
  const fieldGap = `var(--cvicse-dynamic-form-field-gap, ${token.marginXS}px)`;
  const rowPaddingBlock = `var(--cvicse-dynamic-form-row-padding-block, ${token.paddingSM}px)`;
  const rowPaddingInline = `var(--cvicse-dynamic-form-row-padding-inline, ${token.paddingMD}px)`;
  const rowBorderRadius = `var(--cvicse-dynamic-form-row-border-radius, ${token.borderRadiusLG}px)`;
  const readonlyMinHeight =
    'var(--cvicse-dynamic-form-readonly-min-height, var(--cvicse-field-readonly-min-height, 32px))';

  return {
    root: css`
      display: grid;
      gap: ${formGap};
      ${createScopedAntdControlStyles({
        helperTextColor: token.colorTextSecondary,
        labelColor: token.colorText,
      })}
    `,
    row: css`
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${rowBorderRadius};
      padding-block: ${rowPaddingBlock};
      padding-inline: ${rowPaddingInline};
      background: ${token.colorBgContainer};
      display: grid;
      gap: ${rowGap};
    `,
    rowFields: css`
      display: grid;
      gap: ${fieldGap} ${rowColumnGap};
      grid-template-columns: repeat(var(--cvicse-dynamic-form-columns, 2), minmax(0, 1fr));

      @media (max-width: 960px) {
        grid-template-columns: 1fr;
      }
    `,
    fullWidthControl: css`
      width: 100%;
    `,
    readonlyValue: css`
      color: ${token.colorText};
      line-height: ${token.lineHeight}px;
      word-break: break-word;
      display: inline-block;
      min-height: ${readonlyMinHeight};
    `,
  };
});
