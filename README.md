# @cvicse React Components (Planned)

该目录用于建设新的 React 组件库 Monorepo。

## 任务目标

- 在本仓库完成 `@cvicse` React 组件库的基础设施搭建。
- 以现有 Vue 组件体系为参照，建设高质量 React 组件产品体系。
- 统一工程规范、架构约束与共享包协作方式。
- 形成可持续迭代的组件开发、测试与发布基础。

## 计划概要

1. 对齐迁移范围与优先级，明确组件与能力清单。
2. 按执行计划分阶段推进：基础设施搭建 -> 核心组件建设 -> 批量演进与产品化收敛。
3. 使用任务清单跟踪进度、风险和阻塞项，逐项验收。
4. 在迁移过程中同步沉淀架构与开发规范，确保团队协同一致。
5. 采用“原子优先”策略：先建设原子组件，再由复合组件统一复用原子层。

## 当前进度（2026-03-20）

- 已完成：Monorepo 基线、CI、Storybook、测试框架、发布流程。
- 已完成：Pilot（ProButton / ProCard / ProDialog）。
- 已完成：Batch-1（ProAlert / ProDrawer / ProEllipsis / ProBreadCrumb / ProSteps）。
- 已完成：Batch-2（HeaderTags / ProPageHeader / SvgIcon / ProDescription / ProNavigation）。
- 已完成：antd v5 迁移与核心兼容改造。
- 已完成：Batch-3 首批（ProSelect / SearchForm）与 demo 联动验证。
- 已完成：测试目录收敛到组件内 `src/**/__tests__`。
- 当前公共能力路线：`@cvicse/utils` + `@cvicse/style-base` + `@cvicse/icons`（多包协同）。
- 已完成：迁移批次门禁（DoD + Code Review 清单）文档化。
- 已完成：API 兼容边界与例外说明（7.2）文档化。
- 已完成：自动化迁移脚手架 MVP（N4）落地。
- 已完成：并行演进协作策略（非替代）与产品化路线文档化。
- 已完成：L3 标杆首轮建设（SearchForm / ProDrawer / ProSelect）与对照矩阵。
- 已完成：ProTable 预研原型（第二轮 L3 启动项）。
- 已完成：API 兼容性自动检查（api-extractor 基线 + CI 门禁）。
- 下一步重点：完善迁移 TODO 注记规则（5.3），并补齐 openspec 提案（1.8）、迁移范围与回滚策略（1.9）、Vue 资产总表（2.1）。

执行计划参考：

- `docs/plans/2026-03-16-vue-to-react-execution-plan.md`
- `docs/plans/2026-03-16-vue-to-react-migration-tasklist.md`

## 执行入口（按此顺序）

1. 任务清单：`docs/plans/2026-03-16-vue-to-react-migration-tasklist.md`
2. 迁移执行规则：`docs/migration-rules.md`
3. 功能一致性硬规则：`docs/feature-parity-rules.md`
4. 二开价值与问题分析：`docs/vue-element-plus-secondary-development-analysis.md`
5. 组件映射手册：`docs/vue-to-react-component-mapping-manual.md`
6. 业务替换指南：`docs/business-replacement-guide.md`
7. 批次质量门禁：`docs/quality-gates.md`
8. API 兼容边界：`docs/api-compatibility-boundaries.md`
9. 自动化迁移脚手架：`docs/migration-scaffold-mvp.md`
10. 并行演进协作策略：`docs/parallel-evolution-collaboration-strategy.md`
11. React 产品化路线：`docs/react-component-library-productization-roadmap.md`
12. L3 标杆对照矩阵：`docs/l3-benchmark-matrix.md`
13. ProTable 预研结论：`docs/pro-table-pre-research.md`

## 文档维护约定（收敛）

1. 任务清单只维护在：`docs/plans/2026-03-16-vue-to-react-migration-tasklist.md`
2. 架构主文档只维护在：`docs/architecture-analysis.md`
3. 同类型内容优先更新上述现有文档，不新增平行“任务清单/架构说明”文档。

## 包体积约定（新增）

1. 重组件优先通过子路径引入，避免主入口体积膨胀。
2. 图表组件请使用：`@cvicse/components/charts` 或 `@cvicse/components/pro-echarts`。

## 原子优先硬规则（新增）

1. 复合组件禁止直接使用原生交互控件（`button/input/select/textarea`）。
2. 复合组件优先复用组件库原子层（如 `ProButton`），不得绕过原子层直接散落使用底层控件。
3. 如复合组件需求超出现有原子层能力，必须先补齐原子组件能力，再进入复合组件开发。
4. 已有复合组件发现绕过原子层时，按迁移清单逐步回收，不得继续新增同类绕过用法。

## 关键文档

- `docs/architecture-analysis.md`
- `docs/development-guidelines.md`
- `docs/monorepo-shared-packages-guidelines.md`
- `docs/release-strategy.md`
- `docs/quality-gates.md`
- `docs/api-compatibility-boundaries.md`
- `docs/migration-scaffold-mvp.md`
- `docs/parallel-evolution-collaboration-strategy.md`
- `docs/react-component-library-productization-roadmap.md`
- `docs/l3-benchmark-matrix.md`
- `docs/pro-table-pre-research.md`
