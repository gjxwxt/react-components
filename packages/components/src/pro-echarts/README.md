# ProECharts 接入说明

## 依赖要求

- `echarts`：`>=5.x`（当前仓库使用 `^5.6.0`）
- `echarts-for-react`：`^3.x`
- `react` / `react-dom`：按组件库 peer 版本要求

## 最小接入示例

```tsx
import { ProECharts } from '@cvicse/components/pro-echarts';

<ProECharts option={{ series: [{ type: 'line', data: [1, 2, 3] }] }} />;
```

## 说明

- 当前 `ProECharts` 直接依赖全量 `echarts` 包，默认场景可直接使用。
- 当 `option.series` 为空时，组件会展示空态（可通过 `empty` 自定义）。
- 默认开启 `watchResize`，窗口变化时会触发图表自适应；可通过 `watchResize={false}` 关闭。

## Tree-shake 参考（Vite）

如业务需要进一步控制包体积，可在业务侧通过 `manualChunks` 或按页面拆分来降低首包成本，例如：

```ts
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          echarts: ['echarts', 'echarts-for-react'],
        },
      },
    },
  },
});
```

该方式不会改变 `ProECharts` API，仅影响构建产物分包策略。
