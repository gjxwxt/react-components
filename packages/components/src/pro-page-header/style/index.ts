import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => {
  const minHeight = 'var(--cvicse-pro-page-header-min-height, 44px)';
  const gap = 'var(--cvicse-pro-page-header-gap, 10px)';
  const subTitleFontSize =
    `var(--cvicse-pro-page-header-sub-title-font-size, ${token.fontSizeSM}px)`;

  return {
    root: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: ${minHeight};
    `,
    left: css`
      display: flex;
      align-items: center;
      gap: ${gap};
    `,
    titleWrap: css``,
    title: css`
      font-weight: ${token.fontWeightStrong};
    `,
    subTitle: css`
      opacity: 0.7;
      font-size: ${subTitleFontSize};
    `,
  };
});
