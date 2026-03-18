# 自动化迁移脚手架 MVP（N4）

更新时间：2026-03-18

## 1. 目标

通过一条命令生成组件迁移骨架，减少重复手工工作，并把迁移过程中的高风险检查点前置到模板中。

## 2. 命令

1. 在仓库根目录执行：
- `pnpm gen:component <ComponentName>`
- `pnpm gen:component <ComponentName> -- --kind atomic`
- `pnpm gen:component <ComponentName> -- --dry-run`

2. 直接在组件包执行：
- `pnpm --filter @cvicse/components gen:component <ComponentName>`

## 3. 生成内容

以 `ProGrid` 为例：

1. `packages/components/src/pro-grid/pro-grid.tsx`
2. `packages/components/src/pro-grid/style/index.ts`
3. `packages/components/src/pro-grid/__tests__/pro-grid.test.tsx`
4. `packages/components/src/pro-grid/index.ts`
5. `packages/components/stories/pro-grid.stories.tsx`
6. `packages/components/src/index.ts` 自动追加导出

## 4. 模板内置优化项

模板默认覆盖以下成熟度要求：

1. a11y 基线：`aria-expanded` 与可键盘触发的操作按钮。
2. 受控/非受控双模式：`open/defaultOpen/onOpenChange` 基线能力。
3. 样式隔离：组件样式落在 `style/index.ts`，避免新增全局样式依赖。
4. 测试最小集：渲染、交互、回调（受控模式）三类用例。
5. Storybook 最小集：`Basic`、`Controlled`、`EdgeCases`。
6. 迁移 TODO 注记：兼容映射、滚动锁定、分层约束、样式边界。

## 5. 使用约束

1. 该脚手架只生成“结构与基线能力”，不自动解析 Vue SFC。
2. 复杂组件迁移仍需人工完成领域逻辑与行为对齐。
3. 生成后必须执行门禁：
- `pnpm --filter @cvicse/components lint`
- `pnpm --filter @cvicse/components typecheck`
- `pnpm --filter @cvicse/components test`

## 6. 后续演进

1. 增加 Vue 组件元数据输入（props/events/slots）并自动生成 TODO 映射清单。
2. 支持批量生成（按组件列表）与差异报告输出。
3. 对接迁移看板，自动回写批次状态与验收项。
