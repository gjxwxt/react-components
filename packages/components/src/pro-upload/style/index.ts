import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    flex-direction: column;
  `,
  draggerWrap: css`
    width: 100%;
  `,
  draggerContent: css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${token.marginXS}px;
    padding: ${token.paddingMD}px ${token.paddingSM}px;
    text-align: center;
    transition: all 0.3s;
  `,
  illustration: css`
    width: 48px;
    height: 48px;
    margin-bottom: ${token.marginXS}px;
    object-fit: contain;
    user-select: none;
    opacity: 0.85;
  `,
  dragTitle: css`
    color: ${token.colorText};
    font-size: ${token.fontSize}px;
    margin: 0;
  `,
  dragHint: css`
    color: ${token.colorTextDescription};
    font-size: ${token.fontSizeSM}px;
    margin: 0;
  `,
  actions: css`
    display: flex;
    justify-content: flex-end;
    gap: ${token.marginXS}px;
    margin-top: ${token.marginXS}px;
  `,
  summary: css`
    margin-top: ${token.marginXS}px;
    display: flex;
    align-items: center;
    gap: ${token.marginXS}px;
    flex-wrap: wrap;
    font-size: ${token.fontSizeSM}px;
    color: ${token.colorTextSecondary};
  `,
  errorAlert: css`
    width: 100%;
  `,
}));
