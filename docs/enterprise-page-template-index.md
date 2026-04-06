# 企业级页面模板索引

更新时间：2026-04-05

## 1. 文档定位

本文档用于作为 React 组件库页面级模板的统一选型入口。

目标：

1. 帮助业务和研发快速判断当前页面更适合哪类模板。
2. 将已有模板文档收口为一个统一入口，避免到处翻零散文档。
3. 让组件库推广从“单组件使用说明”升级到“页面级方案选型”。
4. 让试点接入问题可以直接回写到模板资产，而不是留在业务仓里各自 patch。

## 2. 当前可用模板一览

| 模板类型            | 典型组合                                   | 适用页面                             | 主文档                                       |
| ------------------- | ------------------------------------------ | ------------------------------------ | -------------------------------------------- |
| 标准列表页          | `SearchForm + ProTable`                    | 查询列表页、任务页、资产页、工单页   | `template/search-form-pro-table-template.md` |
| 左树右表页          | `ProTree + SearchForm + ProTable`          | 目录页、资源域页面、组织树场景       | `template/tree-filter-pro-table-template.md` |
| 弹层表单页          | `ProForm + ProDialog`                      | 列表内新增、编辑、轻量查看           | `template/pro-form-pro-dialog-template.md`   |
| 页面级详情 / 编辑页 | `ProPageHeader + ProDescription / ProForm` | 独立详情页、页面级编辑页             | `template/page-detail-edit-template.md`      |
| 页面级导航页        | `SideBar + ProNavigation + ProPageHeader`  | 工作台、平台首页、资源中心、配置中心 | `template/navigation-layout-template.md`     |

## 3. 如何选型

### 3.1 如果你做的是列表页

优先选择：`SearchForm + ProTable`

适合：

1. 需要查询条件和结果列表联动。
2. 需要分页、批量操作、导出、列设置。
3. 需要在标准中后台列表页中推广统一结构。

对应模板：

1. [search-form-pro-table-template.md](template/search-form-pro-table-template.md)

### 3.2 如果你做的是带左侧树筛选的目录页

优先选择：`ProTree + SearchForm + ProTable`

适合：

1. 左侧存在明显的树形业务域、目录或组织结构。
2. 右侧需要标准表格能力。
3. 希望形成“左树右表”统一页面模型。

对应模板：

1. [tree-filter-pro-table-template.md](template/tree-filter-pro-table-template.md)

### 3.3 如果你做的是列表页内的新增 / 编辑弹层

优先选择：`ProForm + ProDialog`

适合：

1. 就地新增或编辑。
2. 处理完成后希望留在当前页面。
3. 内容较轻，不需要进入完整页面。

对应模板：

1. [pro-form-pro-dialog-template.md](template/pro-form-pro-dialog-template.md)

### 3.4 如果你做的是独立详情页或页面级编辑页

优先选择：`ProPageHeader + ProDescription / ProForm`

适合：

1. 产品明确要求进入详情页。
2. 页面需要承载更完整的详情信息或编辑内容。
3. 页面需要明确的返回关系、标题语义和页面级操作区。

对应模板：

1. [page-detail-edit-template.md](template/page-detail-edit-template.md)

### 3.5 如果你做的是平台级导航壳子页面

优先选择：`SideBar + ProNavigation + ProPageHeader`

适合：

1. 页面需要左侧导航、顶部导航和页面级头部协同。
2. 希望统一工作台、平台首页、资源中心等页面壳子结构。
3. 需要把导航布局沉淀为可推广方案。

对应模板：

1. [navigation-layout-template.md](template/navigation-layout-template.md)

## 4. 选型速查表

| 当前需求                         | 推荐模板                                   | 说明                     |
| -------------------------------- | ------------------------------------------ | ------------------------ |
| 查询 + 分页 + 列表展示           | `SearchForm + ProTable`                    | 中后台最常见主模板       |
| 左侧树筛选 + 右侧结果表格        | `ProTree + SearchForm + ProTable`          | 目录页和业务域场景主模板 |
| 列表页中新增一条数据             | `ProForm + ProDialog`                      | 就地处理，关闭后回到列表 |
| 列表页中编辑当前记录             | `ProForm + ProDialog`                      | 轻量编辑优先用弹层       |
| 点击详情进入独立页面             | `ProPageHeader + ProDescription / ProForm` | 页面级详情模板           |
| 详情页中切换编辑模式             | `ProPageHeader + ProDescription / ProForm` | 详情态和编辑态双态承载   |
| 平台首页 / 工作台 / 资源中心壳子 | `SideBar + ProNavigation + ProPageHeader`  | 页面级导航模板           |

## 5. 模板之间的关系

### 5.1 模板不是互斥组件，而是页面方案

这些模板不是在比较哪个组件“更高级”，而是在回答不同页面场景应该采用什么组合方式。

例如：

1. 列表页用 `SearchForm + ProTable`。
2. 左树目录页用 `ProTree + SearchForm + ProTable`。
3. 列表页中的轻量新增用 `ProForm + ProDialog`。
4. 点击详情页后再用 `ProPageHeader + ProDescription / ProForm`。
5. 平台类页面外壳用 `SideBar + ProNavigation + ProPageHeader`。

也就是说，它们可以在同一个产品中分层共存，而不是互相替代。

### 5.2 推荐的典型串联方式

典型业务流程可以这样组织：

1. 列表首页：`SearchForm + ProTable`
2. 目录型列表：首页：`ProTree + SearchForm + ProTable`
3. 新增 / 编辑：`ProForm + ProDialog`
4. 深入详情：`ProPageHeader + ProDescription / ProForm`
5. 平台级外壳：`SideBar + ProNavigation + ProPageHeader`

## 6. 当前模板覆盖情况

目前已补齐：

1. 标准列表页模板。
2. 左树右表模板。
3. 弹层表单模板。
4. 页面级详情 / 编辑模板。
5. 页面级导航模板。

当前仍建议后续继续补齐：

1. `DynamicForm + ProCard` 动态明细录入模板。
2. `ProForm + ProDrawer` 场景模板。
3. 真实请求版页面容器模板。
4. 更复杂的高级筛选版模板。

## 7. Storybook 页面模板入口

当前建议直接在 Storybook 中查看以下页面级演示：

1. `页面模板/标准列表页`
2. `页面模板/左树右表页`
3. `页面模板/详情编辑页`
4. `页面模板/页面级导航页`

## 8. 使用建议

1. 新页面建设优先从本索引中选模板，不建议先自由拼装再补文档。
2. 若场景明显匹配某个模板，优先复用模板中的职责边界、状态流和参数约定。
3. 若场景与现有模板都不完全匹配，应先补模板文档，再推广到更多页面。
4. 试点接入时，同步使用 `docs/template/试点问题回写台账模板.md` 记录问题并回写到对应模板、Storybook 或组件实现。

## 9. 关联文档

1. [search-form-pro-table-template.md](template/search-form-pro-table-template.md)
2. [tree-filter-pro-table-template.md](template/tree-filter-pro-table-template.md)
3. [pro-form-pro-dialog-template.md](template/pro-form-pro-dialog-template.md)
4. [page-detail-edit-template.md](template/page-detail-edit-template.md)
5. [navigation-layout-template.md](template/navigation-layout-template.md)
6. `docs/React16-Umi-antd5-试点接入专项任务清单.md`
7. `docs/试点问题回写机制.md`
