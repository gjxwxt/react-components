## Vue 组件库迁移 React 组件库任务清单（校准版）

更新时间：2026-03-20

目标：基于现有 Vue + Element Plus 经验，建设 React + Antd5 组件库，兼顾快速落地与产品化质量提升。

### 当前状态快照

- [x] Monorepo 基线、CI、Storybook、测试框架、发布流程
- [x] Pilot：ProButton / ProCard / ProDialog
- [x] Batch-1：ProAlert / ProDrawer / ProEllipsis / ProBreadCrumb / ProSteps
- [x] Batch-2：HeaderTags / ProPageHeader / SvgIcon / ProDescription / ProNavigation
- [x] antd v5 迁移与兼容改造（含关键 API 迁移）
- [x] demo 复杂联动页面（高覆盖组件验证）
- [x] 原子优先规范落地（README + 规范文档）
- [x] 测试目录收敛到组件内 `src/**/__tests__`
- [x] Storybook 补齐 ProConfigProvider
- [x] Batch-4 ~ Batch-5 首轮完成，进入产品化增强阶段

## 1. 决策与范围

- [x] 1.1 技术基线：`React16 + Antd5`
- [x] 1.2 开发顺序：先基础组件，再按业务场景分批推进
- [x] 1.3 仓库结构：`pnpm monorepo`
- [x] 1.4 包 scope：`@cvicse`
- [x] 1.5 API 原则：功能等价优先，不强求 props 完全一致
- [x] 1.6 复杂组件后置：ProTable / ProForm / DynamicForm
- [x] 1.7 发布策略：`next/rc` 预发布，稳定后切 `latest`
- [ ] 1.8 输出 openspec 正式提案（Why / What / Impact）
- [ ] 1.9 输出最终迁移范围与回滚策略

## 2. 盘点与映射

- [ ] 2.1 Vue 组件资产总表（组件/依赖/复杂度/优先级）
- [x] 2.2 Element Plus -> Antd 映射
- [x] 2.3 API 映射（props/events/slots）
- [x] 2.4 Vue -> React 机制映射
- [x] 2.5 样式 token 映射
- [x] 2.6 高风险组件迁移策略（Table/Form/Upload/Chart，见 `docs/history/migration-rules.md` Rule 8）

## 3. React 库基建

- [x] 3.1 packages 结构：components/icons/style-base/utils/demo-react
- [x] 3.2 TypeScript / ESLint / Prettier / 构建脚本
- [x] 3.3 Storybook 可运行可构建
- [x] 3.4 Vitest + RTL
- [x] 3.5 Changeset + release + CI
- [x] 3.6 `data-testid` 与通用工具沉淀
- [x] 3.7 公共能力路线明确：多包协同，不合并 shared-core

## 4. 公共能力包方案

- [x] 4.1 采用 `utils + style-base + icons + config-react`
- [x] 4.2 components 已通过 workspace 依赖公共包
- [x] 4.3 utils 分层与测试落地
- [x] 4.4 style-base 基础能力落地
- [x] 4.5 config-react 抽离完成（Vite/Storybook）
- [x] 4.6 tsconfig 路径映射已包含 `@cvicse/style-base`
- [x] 4.7 公共包规范文档定稿（UTF-8）

## 5. 自动化迁移能力（半自动）

- [x] 5.1 定义自动化边界（骨架生成 + TODO 注记）
- [x] 5.2 迁移脚手架（component/test/story/style）
- [x] 5.3 TODO 注记规则（slot/指令/副作用，见 `docs/history/migration-scaffold-mvp.md` 第 7 节）
- [x] 5.4 静态门禁（lint/typecheck/test，统一入口：`pnpm gate:static`，CI 已接入）

## 6. 批次迁移执行

- [x] 6.1 Pilot 完成并复盘
- [x] 6.2 Batch-1 完成
- [x] 6.3 Batch-2 完成
- [x] 6.4 Batch-3：TreeFilter / Grid（ProSelect / SearchForm / TreeFilter / Grid 已完成）
- [x] 6.5 Batch-4：ProECharts / BatchUpload / SideBar（均已完成 MVP）
- [x] 6.6 Batch-5：ProTable / ProForm / DynamicForm（首轮可用）
- [ ] 6.7 每批固定节奏：迁移 -> 修复 -> 测试 -> Storybook -> RC -> 复盘
- [x] 6.8 每批输出“二开能力保留清单”（原 `l3-benchmark-matrix` 已归档，当前参考 `docs/react-component-library-execution-tasklist.md`）
- [x] 6.9 高风险组件补齐场景级回归用例（首轮：`src/__tests__/high-risk-regression.test.tsx`）
- [x] 6.10 关键交互增强项首轮收口（ProDrawer 嵌套、ProEllipsis、ProButton 开箱可用）
- [x] 6.11 DynamicForm 进入维护态（L3 首轮达标）
- [x] 6.12 ProTable 产品化增强第一阶段（查询联动/工具栏扩展/列设置持久化）

## 7. 兼容与切换

- [x] 7.1 Vue -> React 组件映射手册
- [x] 7.2 API 兼容边界与例外说明（`docs/api-compatibility-boundaries.md`）
- [x] 7.3 业务替换指南
- [x] 7.4 并行演进协作策略（非替代，`docs/history/parallel-evolution-collaboration-strategy.md`）
- [x] 7.5 跨库协作治理与版本对齐机制（见 `docs/history/parallel-evolution-collaboration-strategy.md` 7.x）

## 8. 质量与治理

- [x] 8.1 Definition of Done 固化（`docs/quality-gates.md`）
- [x] 8.2 Code Review 清单固化（兼容/a11y/性能，见 `docs/quality-gates.md`）
- [x] 8.3 周级看板与里程碑节奏（见 `docs/history/parallel-evolution-collaboration-strategy.md` 7.4）
- [x] 8.4 风险预警机制（见 `docs/history/parallel-evolution-collaboration-strategy.md` 7.5）
- [x] 8.5 API 兼容性自动检查（`api-extractor` 基线 + CI 门禁已接入）
- [x] 8.6 非功能观测（bundle/性能/a11y，基线命令：`pnpm observe:nonfunctional`，报告作为过程产物已清理，不再保留在主线文档目录）
- [x] 8.7 原子优先规则落地（文档 + 首轮代码迁移）

## 9. 交付物

- [ ] 9.1 迁移提案与任务看板
- [x] 9.2 组件/API/token 映射文档
- [x] 9.3 React 组件库源码与文档站点基线
- [ ] 9.4 自动化迁移工具与说明
- [x] 9.5 测试报告与发布记录基线
- [x] 9.6 业务接入迁移手册
- [x] 9.7 并行演进能力对照矩阵（首轮文档已归档，当前参考 `docs/react-component-library-execution-tasklist.md`）
- [x] 9.8 公共包策略文档
- [x] 9.9 React 组件库产品化路线（原路线文档已归档，当前参考 `docs/react-component-library-execution-tasklist.md`）

## 10. 下一步（建议优先级）

- [x] N1 启动 Batch-3：先落 `ProSelect` + `SearchForm`（最高复用）
- [x] N2 输出 DoD + Code Review 清单，作为批次门禁（`docs/quality-gates.md`）
- [x] N3 完成兼容边界文档（7.2），供业务接入与评估（`docs/api-compatibility-boundaries.md`）
- [x] N4 启动自动化迁移脚手架最小可用版（5.1/5.2，见 `docs/history/migration-scaffold-mvp.md`）
- [x] N5 明确并行演进协作策略（7.4，见 `docs/history/parallel-evolution-collaboration-strategy.md`）
- [x] N6 推进产品化标杆组件（L3）并沉淀对照矩阵（首轮文档已归档，见 `docs/react-component-library-execution-tasklist.md`）
- [x] N7 推进第二轮 L3 标杆组件（含 ProTable 预研，原文档已归档，见 `docs/template/search-form-pro-table-template.md`）
- [x] N8 DynamicForm 完成 L3 首轮闭环并转维护态
- [x] N9 ProTable 进入产品化实现主线（查询联动 + 工具栏扩展 + 列能力）
- [x] N10 ProTable 第二阶段：批量协议标准化与 a11y 回归增强（批量上下文标准字段 + 工具栏/列设置 aria 语义 + 回归测试）
