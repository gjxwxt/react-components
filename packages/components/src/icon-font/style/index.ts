import { createStyles, keyframes } from 'antd-style';

const spinKeyframes = keyframes`
  100% {
    transform: rotate(360deg);
  }
`;

export const useStyles = createStyles(({ css }) => ({
  root: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: inherit;
    font-style: normal;
    line-height: 0;
    text-align: center;
    text-transform: none;
    vertical-align: -0.125em;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    & > * {
      line-height: 1;
    }
  `,
  spin: css`
    animation: ${spinKeyframes} 1s infinite linear;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,
  clickable: css`
    cursor: pointer;
  `,
}));
