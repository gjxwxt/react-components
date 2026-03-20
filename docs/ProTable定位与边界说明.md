# ProTable 定位与边界说明

更新时间：2026-03-20

## 1. 组件定位

`ProTable` 当前定位为“轻量增强型 Table”，核心目标是：

- 保持业务方低迁移门槛（延续 antd `columns + dataSource` 认知）。
- 内置高频提效能力（列设置、列持久化、批量动作协议、工具栏扩展）。
- 不强行接管业务数据流（分页、查询、请求仍可由业务侧控制）。

## 2. 当前已具备能力

1. 基础展示：`columns`、`dataSource`、`rowKey`、分页。
2. 列设置：显隐切换、受控/非受控列可见性。
3. 列持久化：`columnPersistenceKey`（localStorage）。
4. 顶部结构：`search`、`headerExtra`、`toolbar` 插槽。
5. 批量动作协议：`batchActions` + 上下文（`selectedRowKeys` / `selectedRows` / `selectedCount` / `hasSelection` / `clearSelection` / `refresh`）。
6. a11y 基线：工具栏与列设置面板提供必要 aria 语义，支持基础读屏识别。
7. 操作入口定制：刷新按钮文案、列设置文案可配置。

## 3. 边界与取舍

当前版本刻意不做：

1. 请求接管模式（例如 `request(params)` 自动拉取）。
2. 从 `columns` 自动反向生成查询表单。
3. 重度内建 DSL（复杂列配置、全自动筛选协议）。

原因：当前迁移阶段优先“可推广、可控、低心智负担”，避免过早引入黑盒与高耦合。

## 4. 推荐使用方式

1. 查询区：使用 `ProForm` 或业务自有表单。
2. 表格区：`ProTable` 负责展示与交互增强。
3. 数据流：由页面容器统一管理查询条件、分页、加载与请求。

## 5. 不推荐使用方式

1. 在 `ProTable` 内混入重请求逻辑（会破坏组件边界）。
2. 让 `batchActions` 承担业务编排（建议只做入口，复杂流程放页面层）。

## 6. 演示入口

- Demo 页面：`/pro-table-lab`
- Storybook 场景：`SearchToolbarAndPersistence`
