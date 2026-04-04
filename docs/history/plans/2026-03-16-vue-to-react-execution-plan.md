## Vue -> React 组件库执行计划（校准版）

更新时间：2026-03-18

## 1. 计划边界

1. 目标版本线：`React16 + Antd5`
2. 仓库形态：`pnpm monorepo`
3. 仓库目录：`F:\F-code\infor\cvicse-react-components`
4. 包 scope：`@cvicse`
5. 演进原则：功能等价优先 + React 产品化增强，不强求 props 100% 同名
6. 发布策略：`next/rc` -> `latest`
7. 复杂组件后置：`ProTable / ProForm / DynamicForm`
8. 跨库关系：Vue/React 并行演进，非替代关系

## 2. 分阶段计划

### Phase 0：仓库与治理基线

目标：建立可持续开发与发布基线。

状态：已完成

交付：

1. Monorepo 结构与 workspace 配置
2. CI（lint/typecheck/test/build）
3. Storybook、Vitest、发布流程

### Phase 1：公共能力与共享配置

目标：先统一公共能力，再推进组件迁移。

状态：已完成（按多包协同方案）

交付：

1. `@cvicse/react-utils`
2. `@cvicse/style-base`
3. `@cvicse/icons`
4. `@cvicse/config-react`（Vite/Storybook alias 基线）

### Phase 2：基础组件批次迁移

目标：先稳定基础组件，再逐步扩展。

状态：已完成（Pilot + Batch-1 + Batch-2）

已完成批次：

1. Pilot：`ProButton / ProCard / ProDialog`
2. Batch-1：`ProAlert / ProDrawer / ProEllipsis / ProBreadCrumb / ProSteps`
3. Batch-2：`HeaderTags / ProPageHeader / SvgIcon / ProDescription / ProNavigation`

### Phase 3：中复杂组件增量迁移

目标：按业务接入优先级持续迁移，边迁移边验收。

状态：进行中（Batch-3 已完成，Batch-4 启动）

计划范围：

1. Batch-3：`TreeFilter / Grid`（已完成）
2. Batch-4：`ProECharts / BatchUpload / SideBar`（已完成 MVP）

### Phase 4：复杂组件攻坚

目标：完成高复杂组件并稳定接入。

状态：未开始

范围：

1. `ProTable`
2. `ProForm`
3. `DynamicForm`

## 3. 当前重点（下一步）

1. 启动 Batch-5 高风险组件专项（`ProTable` 从预研进入增强阶段）
2. 持续执行批次门禁并补齐场景级回归用例（6.9）
3. 补充 L3 对照矩阵中 Batch-4 组件的标杆项记录

## 4. 执行状态快照

1. 已完成 antd v5 迁移与验收
2. 已完成 demo 复杂联动验证页
3. 已完成复合组件关键按钮统一到 `ProButton` 的第一轮收口
4. 已完成测试目录内聚（`src/**/__tests__`）与 Storybook 缺失项补齐
5. 已完成 DoD + Code Review 门禁文档化（`docs/quality-gates.md`）
6. 已完成 API 兼容边界与例外说明（`docs/api-compatibility-boundaries.md`）
7. 已完成自动化迁移脚手架 MVP（`docs/history/migration-scaffold-mvp.md`）
8. 已完成并行演进协作策略（`docs/history/parallel-evolution-collaboration-strategy.md`）
9. 已完成 React 组件库产品化路线（历史文档已归档，当前参考 `docs/react-component-library-execution-tasklist.md`）
10. 已完成 L3 标杆首轮（`SearchForm / ProDrawer / ProSelect`）与对照矩阵（历史文档已归档，当前参考 `docs/react-component-library-execution-tasklist.md`）
11. 已完成 `ProTable` 预研原型（历史文档已归档，当前参考 `docs/template/search-form-pro-table-template.md`）
