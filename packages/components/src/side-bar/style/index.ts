import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css`
    display: flex;
    flex-direction: column;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    background: ${token.colorBgContainer};
    transition: width 200ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 160ms ease;
    overflow: hidden;
    min-height: 260px;

    &:hover {
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
    }
  `,
  header: css`
    border-bottom: 1px solid ${token.colorBorderSecondary};
    min-height: 52px;
    padding: ${token.paddingSM}px ${token.paddingSM + 2}px;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  headerCollapsed: css`
    padding-inline: ${token.paddingXS}px;
  `,
  headerInner: css`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: ${token.marginSM}px;
    transition: gap 200ms cubic-bezier(0.4, 0, 0.2, 1);
  `,
  headerInnerCollapsed: css`
    justify-content: center;
    gap: ${token.marginXS}px;
  `,
  headerIcon: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    font-size: 16px;
    flex: 0 0 auto;
  `,
  title: css`
    margin: 0;
    font-size: ${token.fontSize}px;
    font-weight: 600;
    color: ${token.colorText};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 156px;
    opacity: 1;
    transform: translateX(0);
    transition: opacity 140ms ease, transform 200ms cubic-bezier(0.4, 0, 0.2, 1), max-width 200ms cubic-bezier(0.4, 0, 0.2, 1);
  `,
  titleCollapsed: css`
    max-width: 0;
    opacity: 0;
    transform: translateX(-8px);
  `,
  menuWrap: css`
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: ${token.paddingXS}px 0;
    transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);
  `,
  menuWrapCollapsed: css`
    padding-top: ${token.paddingXXS}px;
    padding-bottom: ${token.paddingXXS}px;
  `,
  footer: css`
    min-height: 42px;
    border-top: 1px solid ${token.colorBorderSecondary};
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${token.paddingXS}px;
    transition: padding 200ms cubic-bezier(0.4, 0, 0.2, 1);
  `,
  footerCollapsed: css`
    padding-inline: ${token.paddingXXS}px;
  `,
  footerToggle: css`
    width: 100%;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: ${token.marginXXS}px;
    border-radius: ${token.borderRadiusSM}px;
    transition: background-color 150ms ease, transform 120ms ease;

    &:hover {
      background: ${token.colorFillTertiary};
    }

    &:active {
      transform: scale(0.98);
    }
  `,
  toggleText: css`
    display: inline-block;
    overflow: hidden;
    max-width: 44px;
    opacity: 1;
    transition: max-width 180ms ease, opacity 120ms ease;
  `,
  toggleTextCollapsed: css`
    max-width: 0;
    opacity: 0;
  `,
}));
