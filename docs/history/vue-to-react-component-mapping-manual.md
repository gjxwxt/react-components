# Vue 老组件 -> React 新组件映射手册

更新时间：2026-03-18

## 1. 批次映射总览

| Vue 组件 | React 组件 | 当前状态 | 说明 |
| --- | --- | --- | --- |
| `ProButton` | `ProButton` | 已完成 | 保留 `dashed` 与 `dataTestid` 兼容。 |
| `ProCard` | `ProCard` | 已完成 | 保留 actions/dropdown 场景。 |
| `ProDialog` | `ProDialog` | 已完成 | 保留 `dialogVisible` 兼容。 |
| `ProAlert` | `ProAlert` | 已完成 | 透传 antd props。 |
| `ProDrawer` | `ProDrawer` | 已完成 | 保留 `drawerVisible` 兼容。 |
| `ProEllipsis` | `ProEllipsis` | 已完成 | 保留“真实溢出才 tooltip”行为。 |
| `ProBreadCrumb` | `ProBreadCrumb` | 已完成 | 数据驱动展示。 |
| `ProSteps` | `ProSteps` | 已完成 | 基础场景完成。 |
| `HeaderTags` | `HeaderTags` | Batch-2 已完成 | 标签导航 + 更多操作命令。 |
| `ProPageHeader` | `ProPageHeader` | Batch-2 已完成 | 页头能力迁移。 |
| `SvgIcon` | `SvgIcon` | Batch-2 已完成 | class 前缀图标方案保留。 |
| `ProDescription` | `ProDescription` | Batch-2 已完成 | `schema + data` 配置模式保留。 |
| `ProNavigation` | `ProNavigation` | Batch-2 已完成 | 顶部导航与动作区能力迁移。 |
| `TreeFilter` | `TreeFilter` | 已完成 | Batch-3 完成，支持树筛选与受控模式。 |
| `ProSelect` | `ProSelect` | 已完成 | Batch-3 完成。 |
| `Grid` | `Grid` | 已完成 | Batch-3 完成，支持固定列与自适应列宽。 |
| `SearchForm` | `SearchForm` | 已完成 | Batch-3 完成。 |
| `ProECharts` | `ProECharts` | 已完成（MVP） | Batch-4 已启动，支持 option 与事件透传。 |
| `BatchUpload` | `BatchUpload` | 已完成（MVP） | Batch-4 已启动，支持手动批量文件导入与列表清空。 |
| `SideBar` | `SideBar` | 已完成（MVP） | Batch-4 已完成，支持折叠与菜单选中联动。 |
| `ProTable` | `ProTable` | 未开始 | Batch-5 高风险组件。 |
| `ProForm` | `ProForm` | 未开始 | Batch-5 高风险组件。 |
| `DynamicForm` | `DynamicForm` | 未开始 | Batch-5 高风险组件。 |

## 2. 兼容命名约定

1. 可见性双向绑定兼容命名保留：`dialogVisible`、`drawerVisible`。
2. 测试标识兼容命名保留：`dataTestid`（内部映射到 `data-testid`）。
3. 事件命名遵循 React 语义，同时保留原业务语义（例如 `actionClick -> onActionClick`）。

## 3. 高风险能力提醒

以下能力必须在迁移时单独验收，不允许仅做外壳迁移：

1. `ProTable`：搜索、分页、列设置、筛选映射。
2. `ProForm`：配置化渲染、字段依赖联动、动态隐藏。
3. `DynamicForm`：动态增删行、行级校验、批量重置。
4. `ProDrawer`：嵌套抽屉尺寸联动。
5. `ProEllipsis`：真实溢出判定。
