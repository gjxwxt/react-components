# ProECharts 接入说明

## 二开解决了什么问题

直接使用原生 ECharts 时，业务方通常需要自行处理以下三个问题：

| 痛点 | ProECharts 的处理 |
|------|-----------------|
| **窗口 resize 不适配** | 内置防抖 resize 监听（200ms），窗口变化时自动调整图表尺寸，无需业务手动实现 |
| **无数据时页面空白** | `option.series` 为空时自动渲染空态占位，可通过 `empty` prop 自定义内容 |
| **需要命令式操作图表** | 通过 `ref` 暴露 `getInstance()` / `resize()`，业务可直接拿到 ECharts 实例或主动触发 resize |

## 安装

```bash
pnpm add @cvicse/components
```

`echarts` 和 `echarts-for-react` 已内置为直接依赖，**无需单独安装**。

## 最小接入示例

```tsx
import { ProECharts } from '@cvicse/components/pro-echarts';

<ProECharts option={{ series: [{ type: 'line', data: [1, 2, 3] }] }} />;
```

## 常用场景

**空状态自定义**
```tsx
<ProECharts option={{ series: [] }} empty={<span>暂无趋势数据</span>} />
```

**通过 ref 主动触发 resize**（如侧边栏收起时）
```tsx
const chartRef = React.useRef<ProEChartsRef>(null);

// 侧边栏收起后手动触发
chartRef.current?.resize();

<ProECharts ref={chartRef} option={option} />
```

**关闭自动 resize 监听**
```tsx
<ProECharts option={option} watchResize={false} />
```

## 控制包体积（可选）

`ProECharts` 引用了全量 `echarts`，如需缩减首包体积，可在 `vite.config.ts` 中将 echarts 拆包：

```ts
// vite.config.ts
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

该配置仅影响构建分包，不改变 `ProECharts` 的任何 API。
