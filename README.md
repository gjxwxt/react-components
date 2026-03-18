# @cvicse React Components (Planned)

该目录用于建设新的 React 组件库 Monorepo。

## 任务目标

- 在本仓库完成 `@cvicse` React 组件库的基础设施搭建。
- 以现有 Vue 组件体系为参照，推进向 React 生态迁移。
- 统一工程规范、架构约束与共享包协作方式。
- 形成可持续迭代的组件开发、测试与发布基础。

## 计划概要

1. 对齐迁移范围与优先级，明确组件与能力清单。
2. 按执行计划分阶段推进：基础设施搭建 -> 核心组件迁移 -> 批量迁移与收敛。
3. 使用任务清单跟踪进度、风险和阻塞项，逐项验收。
4. 在迁移过程中同步沉淀架构与开发规范，确保团队协同一致。

## 当前进度（2026-03-18）

- 已完成：Monorepo 基线、CI、Storybook、测试框架、发布流程。
- 已完成：Pilot（ProButton / ProCard / ProDialog）。
- 已完成：Batch-1（ProAlert / ProDrawer / ProEllipsis / ProBreadCrumb / ProSteps）。
- 当前公共能力路线：`@cvicse/utils` + `@cvicse/style-base` + `@cvicse/icons`（多包协同）。
- 下一步重点：抽离 `config-react` 公共配置并启动 Batch-2 迁移。

执行计划参考：

- `F:\F-code\infor\components\docs\plans\2026-03-16-vue-to-react-execution-plan.md`
- `F:\F-code\infor\components\docs\plans\2026-03-16-vue-to-react-migration-tasklist.md`

## 执行入口（按此顺序）

1. 任务清单：`F:\F-code\infor\components\docs\plans\2026-03-16-vue-to-react-migration-tasklist.md`
2. 迁移执行规则：`docs/migration-rules.md`
3. 功能一致性硬规则：`docs/feature-parity-rules.md`
4. 二开价值与问题分析：`docs/vue-element-plus-secondary-development-analysis.md`
5. 组件映射手册：`docs/vue-to-react-component-mapping-manual.md`
6. 业务替换指南：`docs/business-replacement-guide.md`

## 关键文档

- `docs/architecture-analysis.md`
- `docs/development-guidelines.md`
- `docs/monorepo-shared-packages-guidelines.md`
