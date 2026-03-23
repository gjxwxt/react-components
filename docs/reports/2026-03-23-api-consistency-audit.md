# 2026-03-23 全库 API 一致性复评报告

## 1. 核心目标
本报告对 `@cvicse/components` 核心组件的 API 设计进行全局审计，重点关注“命名规范”、“受控/非受控边界”以及“TS 接口注释完整度”，以确保不同组件之间的调用体验（DX）高度一致。

---

## 2. 核心发现：受控与非受控边界规范

在 React 组件库中，标准的受控模式命名范式应为：
**`[propName]`** (受控值) + **`default[PropName]`** (非受控默认值) + **`on[PropName]Change`** (变更回调)

### ✅ 规范范例
- **`BatchUpload`**: 
  - `fileList` / `defaultFileList` / `onFileListChange`
  - `uploading` / （无默认）/ `onUploadingChange`
- **`SideBar`**:
  - `collapsed` / `defaultCollapsed` / `onCollapsedChange`

### ⚠️ 命名的离群值 (Inconsistencies)
1. **`ProNavigation`**：
   - 受控属性叫 `activeKey`，非受控属性却叫 `defaultActive`（**丢了 Key 后缀**）。
   - 这会导致直觉上的割裂，推荐统一为 `defaultActiveKey`。
2. **`HeaderTags`**：
   - 提供了受控的 `activePath` 和 `routes`，但暴露的变更回调分别是 `onTabClick`（对应 path）和 `onRoutesChange`。
   - 完全是**纯受控设计**（无 defaultXxx），对于简单接入场景来说，强迫业务完全接管状态略显繁琐。
3. **`SideBar`**：
   - `selectedKey` / `defaultSelectedKey`，但回调叫 `onSelect`（为了迎合 ant-design Menu心智）。这属于权衡后的合理妥协，不强制修改，但需在文档注明。

### ⚠️ 能力的残缺边界
- **`SearchForm`**: 
  - 提供了展开/收起的非受控初始值 `defaultCollapsed`。
  - **缺失** `collapsed`（受控值）和 `onCollapsedChange`（回调）。导致业务方一旦想要通过外部按钮（或联动）来接管它的展开状态，就会发现组件不支持。

---

## 3. 核心发现：操作与交互的动作闭环

组件中凡是业务动作（Action），命名均采用了 `onXxx`，未混用 `onXxxChange`。
- `SearchForm`: `onSearch`, `onReset` 闭环完整，且有 `ref` 的 `submit() / reset()` 暴露，非常标准。
- `ProTable`: `onRefresh`, `onPageChange`, `onPageSizeChange`。分页拆解成了平铺方案。
- `BatchUpload`: `onSubmitUpload`, `onRetry`, `onComplete` 生命周期极度清晰。

动作维度的 API 一致性表现良好。

---

## 4. 核心发现：TS 注释覆盖率 (DX 短板)

经过查阅 8 个主线组件的源码 `interface XXXProps`：
- 当前代码库的大部分入参**缺乏 JSDoc 特性注释**。
- 只有部分经过重点关注的属性（如 BatchUpload 的 `dragText`，原生 Select 的透传属性）带有 `/** ... */`。
- **负面影响**：业务方在 VSCode 等 IDE 里悬浮（Hover）时，只能看到类型，看不到字段含义，还得切回浏览器去查看官网的 README 文档。这是一流组件库必须补齐的功课。

---

## 5. 修复与治理建议清单

建议按以下顺序清缴这批一致性技术债：

### P0：修补明显残缺与错位（高优，涉及 API 变更但向下兼容）
1. `SearchForm`: 增加 `collapsed` 和 `onCollapsedChange` 属性，彻底补齐受控能力。
2. `ProNavigation`: 将 `defaultActive` 标记为 `@deprecated`，新增标准别名 `defaultActiveKey`。

### P1：补齐 TS JSDoc（无需重构组件逻辑，脏活累活）
针对 `ProTable`, `ProNavigation`, `SideBar`, `HeaderTags`, `SearchForm`, `BatchUpload`, `ProECharts`, 等全量核心 Props，对照着各组件目前的 README 文档，把属性说明复制进 `interface` 的 `/** */` 注释块中。

### P2：统一代码底盘规范（代码整洁度）
- 全库确认内部的 `const testId = ...` 生成逻辑统一且健壮（目前多数已接入 `createTestId`）。
