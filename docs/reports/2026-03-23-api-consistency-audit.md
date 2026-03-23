# 2026-03-23 全库 API 一致性复评报告（2026-03-24 更新）

## 1. 核心目标
本报告对 `@cvicse/components` 核心组件的 API 设计进行全局审计，重点关注“命名规范”、“受控/非受控边界”以及“TS 接口注释完整度”，以确保不同组件之间的调用体验（DX）高度一致。

---

## 2. 受控与非受控边界复评

在 React 组件库中，标准的受控模式命名范式应为：
**`[propName]`** (受控值) + **`default[PropName]`** (非受控默认值) + **`on[PropName]Change`** (变更回调)

### ✅ 规范范例
- **`BatchUpload`**: 
  - `fileList` / `defaultFileList` / `onFileListChange`
  - `uploading` / （无默认）/ `onUploadingChange`
- **`SideBar`**:
  - `collapsed` / `defaultCollapsed` / `onCollapsedChange`

### ✅ 已完成项（2026-03-24）
1. **`ProNavigation`**：
   - 已完成 `defaultActiveKey` 命名收敛，`Demo` 使用侧已同步。
2. **`SearchForm`**：
   - 已补齐 `collapsed`（受控值）与 `onCollapsedChange`（变更回调），与 `defaultCollapsed` 形成完整受控/非受控闭环。

### ⚠️ 仍需持续关注的边界（非阻塞）
1. **`HeaderTags`**：
   - 提供了受控的 `activePath` 和 `routes`，但暴露的变更回调分别是 `onTabClick`（对应 path）和 `onRoutesChange`。
   - 完全是**纯受控设计**（无 defaultXxx），对于简单接入场景来说，强迫业务完全接管状态略显繁琐。
2. **`SideBar`**：
   - `selectedKey` / `defaultSelectedKey`，但回调叫 `onSelect`（为了迎合 ant-design Menu心智）。这属于权衡后的合理妥协，不强制修改，但需在文档注明。

---

## 3. 核心发现：操作与交互的动作闭环

组件中凡是业务动作（Action），命名均采用了 `onXxx`，未混用 `onXxxChange`。
- `SearchForm`: `onSearch`, `onReset` 闭环完整，且有 `ref` 的 `submit() / reset()` 暴露，非常标准。
- `ProTable`: `onRefresh`, `onPageChange`, `onPageSizeChange`。分页拆解成了平铺方案。
- `BatchUpload`: `onSubmitUpload`, `onRetry`, `onComplete` 生命周期极度清晰。

动作维度的 API 一致性表现良好。

---

## 4. TS 注释覆盖率复评（DX）

2026-03-24 复评结论：
- 经过两轮补充，主线组件与外围组件的 `Props` JSDoc 已大幅完善，原“覆盖率短板”已从阻塞项降级为常规维护项。
- 当前建议转为“新增组件默认带 JSDoc”与“改动即补注释”的持续治理策略，不再作为集中清债任务处理。

---

## 5. 下一步治理建议清单（收口后）

建议按以下顺序清缴这批一致性技术债：

### P0：结果固化与文档同步
1. 在资产总表与路线图中标注 API 一致性阶段性收口，避免后续文档与代码状态反向漂移。
2. 将 `dataTestid` 单轨规则与命名约束持续纳入组件评审 checklist。

### P1：样式与警告治理接续
1. 开展样式治理第二波：`DynamicForm`、`ProPageHeader`、`TreeFilter` 内联样式迁移与 token 收敛。
2. 执行 React16 + antd 菜单链路 warning inventory，先定性再修复，避免把框架噪声误当组件缺陷。

### P2：常态化复评机制
1. 按里程碑做 API 一致性抽查（建议双周或每批次收口后一次），将“集中清债”转成“日常守门”。
