# 文档主线与历史资料分层设计

日期：2026-03-23

## 背景

当前仓库文档长期沿用“Vue 迁移到 React”的组织方式，但项目定位已经调整为独立维护的 React 组件库。继续以迁移为主线，会让文档入口与真实产品定位不一致。

## 目标

1. 保留现有迁移资料，作为历史背景沉淀，不丢失上下文。
2. 将 `docs/` 根目录调整为 React 组件库当前主线文档区。
3. 让 `README` 首屏表达“这是一个 React 组件库”，而不是“这是一个迁移项目”。

## 方案

采用“主线重置、历史归档”的平衡方案：

1. 新建 `docs/history/` 目录。
2. 将带明显迁移背景的文档迁移到 `docs/history/`。
3. 保留架构、开发规范、质量门禁、产品化路线、L3 矩阵、ProTable 定位等主线文档在 `docs/` 根目录。
4. 在 `README.md` 中拆分“主线文档入口”和“历史资料入口”。

## 归档范围

建议迁移到 `docs/history/` 的文档：

- `business-replacement-guide.md`
- `feature-parity-rules.md`
- `migration-rules.md`
- `migration-scaffold-mvp.md`
- `parallel-evolution-collaboration-strategy.md`
- `pilot-evaluation.md`
- `vue-element-plus-secondary-development-analysis.md`
- `vue-to-react-component-mapping-manual.md`
- `vue-to-react-mapping.md`
- `docs/history/plans/2026-03-16-vue-to-react-execution-plan.md`
- `docs/history/plans/2026-03-16-vue-to-react-migration-tasklist.md`

## 调整原则

1. 不删除历史内容，只改变目录语义与入口层级。
2. 当前主线文档中的引用统一更新到 `docs/history/`。
3. 历史资料允许保留原有“迁移”表述，不强制重写内容。

## 验收标准

1. `README.md` 不再以“迁移”为主叙事。
2. `docs/` 根目录主要呈现 React 组件库当前文档。
3. 历史迁移资料可通过 `docs/history/README.md` 统一索引。
