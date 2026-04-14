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
    display: grid;
    justify-items: center;
    gap: ${token.marginSM}px;
    padding: ${token.paddingLG}px ${token.paddingSM}px;
    text-align: center;
  `,
  illustration: css`
    width: 72px;
    height: 72px;
    object-fit: contain;
    user-select: none;
  `,
  dragTitle: css`
    color: ${token.colorText};
    font-size: ${token.fontSizeLG}px;
    margin: 0;
  `,
  dragHint: css`
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    margin: 0;
  `,
  actions: css`
    display: flex;
    justify-content: flex-end;
    gap: ${token.marginXS}px;
    margin-top: ${token.marginSM}px;
  `,
  summary: css`
    margin-top: ${token.marginSM}px;
    display: flex;
    align-items: center;
    gap: ${token.marginSM}px;
    flex-wrap: wrap;
    color: ${token.colorTextSecondary};
  `,
  errorAlert: css`
    width: 100%;
  `,
}));
