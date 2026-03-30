import { createGlobalStyle } from 'antd-style';

export const GlobalStyle = createGlobalStyle`
  :root {
    --cvicse-color-primary: var(--cvicse-color-primary, #1171ff);
    --cvicse-color-primary-light-9: var(--cvicse-color-primary-light-9, #eaf3ff);
    --cvicse-color-danger: var(--cvicse-color-danger, #ee3838);
    --cvicse-text-color-primary: var(--cvicse-text-color-primary, #33383d);
    --cvicse-text-color-secondary: var(--cvicse-text-color-secondary, #94999e);
    --cvicse-border-color: var(--cvicse-border-color, #d4dce7);
    --cvicse-fill-color-extra-light: var(--cvicse-fill-color-extra-light, #f0f7ff);
    --cvicse-font-family: var(
      --cvicse-font-family,
      'SourceHanSansCN',
      'Helvetica Neue',
      Helvetica,
      'PingFang SC',
      'Hiragino Sans GB',
      'Microsoft YaHei',
      Arial,
      sans-serif
    );

    --cv-color-primary: var(--cv-color-primary, var(--cvicse-color-primary));
    --cv-color-primary-light-9: var(--cv-color-primary-light-9, var(--cvicse-color-primary-light-9));
    --cv-color-danger: var(--cv-color-danger, var(--cvicse-color-danger));
    --cv-text-color-primary: var(--cv-text-color-primary, var(--cvicse-text-color-primary));
    --cv-text-color-secondary: var(--cv-text-color-secondary, var(--cvicse-text-color-secondary));
    --cv-border-color: var(--cv-border-color, var(--cvicse-border-color));
    --cv-fill-color-extra-light: var(--cv-fill-color-extra-light, var(--cvicse-fill-color-extra-light));
    --cv-font-family: var(--cv-font-family, var(--cvicse-font-family));
  }

  body {
    font-family: var(--cvicse-font-family);
    color: var(--cvicse-text-color-primary);
  }
`;
