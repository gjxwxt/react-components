# 2026-03-24 Warning Inventory（菜单链路专项）

## 1. 目标与范围

本次 inventory 目标是对 `React16 + antd` 链路中的 warning 做定性，区分：

1. 框架/测试环境噪声（可治理过滤或测试修正）
2. 组件真实问题（必须修复）

覆盖范围：

1. `SideBar` 菜单链路
2. `ProNavigation` 菜单链路
3. 高风险回归页（`BatchUpload + ProECharts + ProTable` 组合）

---

## 2. 执行命令

```bash
pnpm --filter @cvicse/components test -- \
  src/side-bar/__tests__/side-bar.test.tsx \
  src/pro-navigation/__tests__/pro-navigation.test.tsx \
  src/__tests__/high-risk-regression.test.tsx
```

---

## 3. 结论

### 3.1 菜单链路结论

`SideBar` 与 `ProNavigation` 测试运行期间未出现 warning，当前未发现菜单链路真实问题。

### 3.2 告警来源定性

此前观测到的 warning：

`Warning: Function components cannot be given refs... Check the render method of ProECharts.`

根因不是组件源码缺陷，而是 `high-risk-regression.test.tsx` 对 `echarts-for-react` 的 mock 使用了普通函数组件，`ProECharts` 传入 `ref` 时在 React16 下触发警告。

已修复：将该 mock 改为 `React.forwardRef` 并通过 `useImperativeHandle` 提供 `getEchartsInstance().resize()` stub。

---

## 4. 修复后复测结果

同一命令复测通过，且本次范围内未再输出 warning。

---

## 5. 后续建议

1. 对带 `ref` 消费的三方组件 mock（如图表、编辑器）统一采用 `forwardRef` 模板，避免重复噪声。
2. 将“warning 堆栈是否包含本仓库源码路径”作为定性标准，避免把测试环境噪声误判为组件缺陷。
