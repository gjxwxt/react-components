# ProECharts 接入说明

## 二开价值

| 业务痛点           | ProECharts 处理方式                                  |
| ------------------ | ---------------------------------------------------- |
| 窗口 resize 不适配 | 内置 200ms 防抖 resize 监听                          |
| 无数据时页面空白   | `option.series` 为空时自动渲染空态，可自定义 `empty` |
| 需要命令式操作图表 | 通过 `ref` 暴露 `getInstance()` / `resize()`         |

## 测试标识约定

1. 推荐使用 `dataTestid` 作为组件入参。
2. 同时兼容外部直接透传 `'data-testid'`，且显式传入时优先级更高。
3. 组件最终渲染的 DOM 属性统一为标准 `data-testid`。

## 安装

```bash
pnpm add @cvicse/react-components
```

`echarts` 与 `echarts-for-react` 已作为组件库直接依赖，无需额外安装。

## 最小接入示例

```tsx
import { ProECharts } from '@cvicse/react-components/pro-echarts';

<ProECharts option={{ series: [{ type: 'line', data: [1, 2, 3] }] }} />;
```

## 常见用法

### 空状态自定义

```tsx
<ProECharts option={{ series: [] }} empty={<span>暂无趋势数据</span>} />
```

### 手动触发 resize

```tsx
const chartRef = React.useRef<ProEChartsRef>(null);

chartRef.current?.resize();

<ProECharts ref={chartRef} option={option} />;
```

### 关闭自动 resize 监听

```tsx
<ProECharts option={option} watchResize={false} />
```

## 包体积控制（可选）

`ProECharts` 默认依赖全量 `echarts`。如需优化首包，可在业务侧拆分 chunk：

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
