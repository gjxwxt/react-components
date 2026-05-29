---
'@cvicse/react-components': patch
---

移除 `dist-cjs` 入口里对 `require.extensions['.svg']` 的注入，避免在 webpack 优化阶段出现 `require.extensions is not supported by webpack` 告警。

对常规 ESM（`module`/`import`）消费路径无影响。
