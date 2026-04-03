# @cvicse React Components

该仓库用于建设和维护 `@cvicse` React 组件库 Monorepo。

## 当前定位

- 独立维护的 React 组件库，而非迁移过渡项目。
- 面向企业级中后台场景，强调原子优先、组合复用、工程治理与可持续迭代。
- 当前已具备 Monorepo、Storybook、测试、CI、API 兼容检查、静态门禁与非功能观测基线。

## 当前进度

- 已完成：Monorepo 基线、CI、Storybook、测试框架、发布流程。
- 已完成：`ProButton / ProCard / ProDialog / ProAlert / ProDrawer / ProEllipsis / ProBreadCrumb / ProSteps`
- 已完成：`HeaderTags / ProPageHeader / SvgIcon / ProDescription / ProNavigation`
- 已完成：`ProSelect / SearchForm / TreeFilter / Grid`
- 已完成：`ProECharts / BatchUpload / SideBar`
- 已完成：`ProTable / ProForm / DynamicForm` 首轮产品化增强

## 主线文档

1. 架构分析：`docs/architecture-analysis.md`
2. 开发规范：`docs/development-guidelines.md`
3. 公共包方案：`docs/monorepo-shared-packages-guidelines.md`
4. 质量门禁：`docs/quality-gates.md`
5. API 兼容边界：`docs/api-compatibility-boundaries.md`
6. 发布策略：`docs/release-strategy.md`
7. 产品化路线图：`docs/react-component-library-productization-roadmap.md`
8. Vue / React 二开价值对齐分析：`docs/react-vs-vue-secondary-development-value-analysis.md`
9. 管理层摘要：`docs/react-vs-vue-management-summary.md`
10. 执行任务清单：`docs/react-component-library-execution-tasklist.md`
11. 组件资产总表：`docs/组件资产总表.md`
12. L3 标杆矩阵：`docs/l3-benchmark-matrix.md`
13. ProTable 定位：`docs/ProTable定位与边界说明.md`
14. ProTable 后续规划：`docs/ProTable推广建议与后续规划.md`
15. 企业级页面模板索引：`docs/enterprise-page-template-index.md`
16. SearchForm + ProTable 标准模板：`docs/template/search-form-pro-table-template.md`
17. TreeFilter + ProTable 左树右表模板：`docs/template/tree-filter-pro-table-template.md`
18. ProForm + ProDialog 标准模板：`docs/template/pro-form-pro-dialog-template.md`
19. 页面级详情 / 编辑模板：`docs/template/page-detail-edit-template.md`
20. 页面级导航模板：`docs/template/navigation-layout-template.md`
21. ProTable 预研：`docs/pro-table-pre-research.md`
22. Storybook 约定：`docs/storybook-rules.md`
23. 脚本命令说明：`docs/scripts-guide.md`
24. 非功能观测报告：`docs/reports/2026-03-20-nonfunctional-baseline.md`
25. 图标资源架构与决策：`docs/图标资源架构与决策.md`
26. 国际化 (I18n) 指南：`docs/i18n-guide.md`
27. 内网发布与接入指南：`docs/内网发布与接入指南.md`

## 文档维护约定

1. `docs/` 根目录默认只放当前 React 组件库主线文档。
2. 带有 Vue 对照、迁移计划、替换策略背景的资料统一归档到 `docs/history/`。
3. 同类内容优先更新现有主线文档，不新增平行“总览 / 任务清单 / 架构说明”。

## 历史资料

历史迁移背景文档已归档到：`docs/history/README.md`

适合在以下场景查阅：

1. 回溯早期组件设计来源与历史背景。
2. 查阅 Vue / React 对照关系与阶段性规划。
3. 理解历史决策，而不是作为当前项目主入口。

## 包体积约定

1. 重组件优先通过子路径引入，避免主入口体积膨胀。
2. 图表组件建议使用：`@cvicse/react-components/charts` 或 `@cvicse/react-components/pro-echarts`

## 内网落地建议

1. 当前更适合先做 1 到 2 个业务试点，再扩大推广范围。
2. 发布前至少执行一次：`pnpm release:check`
3. `pnpm release` 现在会先做 `changeset:version`，并阻止把包误发到常见公网 registry / 镜像源
4. 业务接入前请先阅读：`docs/内网发布与接入指南.md`

## 原子优先规则

1. 复合组件禁止直接使用原生交互控件（`button / input / select / textarea`）。
2. 复合组件优先复用组件库原子层，不得绕过原子层直接散落使用底层控件。
3. 如复合组件需求超出现有原子层能力，必须先补齐原子组件能力，再进入复合组件开发。
