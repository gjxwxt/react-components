# Search 宿主 `_base.scss` 覆盖归类

更新时间：2026-07-02

目标：把 `inforsearch/src/core/public/rendering/_base.scss` 里的 rem 适配覆盖，拆成“组件库应接管”和“宿主继续持有”两类，避免后续又回到全局 `.ant-*` 兜底。

## 判断规则

- 有稳定 `cvicse-*` wrapper / popup class 的，优先收回组件库。
- 宿主直接使用的 native antd 组件，继续由宿主管。
- 混合区先拆 ownership，再决定是否做 scoped override；不做新的全局 `.ant-*`。

## 当前归类

| 宿主覆盖                                                                                                               | 归属判断                                             | 当前状态           | 备注                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `:root --cvicse-sidebar-*`                                                                                             | 组件库尺寸变量入口                                   | 已完成             | SideBar 已支持 token + `adaptive-rem` preset，宿主可继续局部覆盖变量。                                                                                                                                                         |
| `.ant-btn` / `.ant-select` / `.ant-card` / `.ant-modal`                                                                | 分两层：wrapper 场景归组件库；direct antd 继续归宿主 | 已完成归属拆分     | `ProButton` / `ProSelect` / `ProCard` / `ProDialog` 已有 scoped token；`search` 宿主里与 `ProButton` 重复的全局 `.ant-btn` rem 覆盖已删除。宿主直接写的 native antd 组件仍需自己的 rem 规则。                                |
| `.ant-form-item` / `.ant-input` / `.ant-input-number` / `.ant-picker` / `.ant-checkbox` / `.ant-radio` / `.ant-switch` | 混合区                                               | 组件内场景已收回   | `SearchForm` / `ProForm` / `ProTable.search` 已在各自 `cvicse-*` wrapper 下补 scoped rem override，覆盖 label、helper text、input/select/picker、checkbox/radio/switch 等基础控件；picker popup 通过 scoped popup class 收口。 |
| `.ant-table` / `.ant-pagination`                                                                                       | 混合区，仅接管 ProTable 自有布局                     | 边界已定           | `ProTable` 自有 header、search、selection alert、column setting、empty、fullscreen 继续由组件库接管；native table cell padding 与 pagination internals 不再纳入本轮 token 化。                                                |
| `.ant-tooltip` / `.ant-dropdown` / `.ant-progress` / `.ant-tabs` / `.ant-tag` / `.ant-space-gap-*`                     | 宿主继续持有                                         | 保持现状           | 这些要么是 direct antd primitive，要么超出当前 wrapper 范围。                                                                                                                                                                  |

## 对 ProTable 的具体边界

本轮先由组件库接管：

- 根容器和 fullscreen padding
- header / header-left / search / tools gap
- search 区域内 form label / helper / input / input-number / picker / select / checkbox / radio 的 scoped rem override
- selection alert 的 gap / padding / radius
- column setting panel 的宽高、padding、title、item、fixed button 几何
- empty state 的 gap / padding / min-height / font-size

本轮明确不接管：

- `.ant-table-thead > th` / `.ant-table-tbody > td` 的全局 cell padding
- `.ant-pagination` 的整套 native 内部尺寸
- direct antd `Dropdown.Menu` / `Tooltip` / `Modal` 的全局 rem 适配

原因：

- `ProTable` 暴露了 `size`、pagination 透传和大量 antd 原生能力，直接在这一轮硬接管 native 内部尺寸，容易把 `small / middle / large` 语义打平。
- 先把 `ProTable` 自己真正拥有的几何量收口，风险更低，也更符合“wrapper scoped”原则。

## 当前宿主验证结论

1. `search` 宿主 `_base.scss` 中对 `.ant-btn` 的全局 rem 覆盖，与 `ProButton` scoped token 重复；已确认可删除。
2. `SearchForm` 多行场景在 `adaptive-rem` 下使用 `2.4rem` row gap，会随宽屏放大，`search` 实际观感偏松。
3. 当前 `search` 宿主通过 `:root { --cvicse-search-form-row-gap: 24px; }` 保留旧观感密度；这是宿主视觉选择，不是组件库缺失 token。

## 后续执行顺序

1. 先完成 `ProTable` 自有布局和 column setting overlay 的 token 化。
2. 到 `inforsearch` 验证：优先看列表页 search 区、toolbar、selection alert、empty、fullscreen、列设置弹层。
3. 不再把 `.ant-table` / `.ant-pagination` native internals 做成 `.cvicse-pro-table` 下的 scoped rem override。
4. 其余 direct antd 全局 rem 规则继续留在宿主 `_base.scss`，但避免与组件库 wrapper ownership 重复。
