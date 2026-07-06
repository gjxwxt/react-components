# Project Todo

本文件仅用于需要跨会话延续的任务状态。当前会话内的短期任务优先使用 agent 自带 todo。

## Current Status

- **尺寸 token / rem 宿主适配 (Phase 1 - SideBar 试水) 已完成**：
  - SideBar token 提取、样式改造已完成（消除硬编码 px，改为 fallback）。
  - `packages/style-base/presets/adaptive-rem.css` 已创建并加入 `package.json` 的 `files`。
  - 新增 `collapsedIcon` / `headerContentRender` API 增强已完成。
  - 测试用例补全已完成（覆盖尺寸 fallback、新 API 等，全部 413 tests 通过）。
  - Storybook 已新增 `CollapsedIconDemo` 场景。
- **尺寸 token / rem 宿主适配 (Phase 3 - SearchForm) 已完成**：
  - SearchForm 已完成尺寸 token 化：字段最小/最大宽度、actions 最小宽度、padding、row/column gap、操作区 gap、折叠按钮字号/内边距均改为 CSS 变量 fallback。
  - `fieldMinWidth` / `fieldMaxWidth` / `labelWidth` 保持 `number -> px`，并新增字符串 CSS length 透传。
  - `adaptive-rem.css` 已补齐 SearchForm rem 映射，Storybook 已新增 rem preset 模拟示例。
  - 测试已覆盖默认不内联、显式 px、字符串单位、Provider cssVariables 注入和多实例覆盖隔离。
  - 已提交：`e312f07 feat(search-form): add size token rem preset support`。
- **尺寸 token / rem 宿主适配 (Phase 2 - Provider 动态注入) 已完成**：
  - 新增 `ProConfigProvider.sizePreset="adaptive-rem"`，通过既有 `<style data-cvicse-theme-vars>` 注入尺寸变量。
  - 新增 `sizePresets` 支持业务追加/覆盖尺寸预设；`cssVariables` 仍保持最高优先级。
  - Provider 内置 `adaptive-rem` 变量与 `@cvicse/react-style-base/presets/adaptive-rem.css` 对齐。
  - 已提交：`fe5875b feat(provider): add adaptive size preset injection`。
- **尺寸 token / rem 宿主适配 (Phase 4 - ProForm) 已完成**：
  - ProForm 已完成组件自有尺寸 token 化：label tooltip gap、错误文案字号、small 字号、grid row/column gap、只读态 min-height、footer button gap。
  - `labelWidth` 仍保持显式 prop 语义：`number -> px`，字符串 CSS length 透传；footer offset 通过 `--cvicse-pro-form-footer-offset` 跟随显式 labelWidth。
  - `tokens.css`、`adaptive-rem.css` 和 Provider 内置 `adaptive-rem` map 已补齐 ProForm 变量。
  - Storybook 已新增 `adaptive-rem 尺寸预设` 示例；测试已覆盖 preset 注入、默认不内联和显式字符串长度。
  - 本地验证已通过：ProForm/Provider targeted tests、变量表一致性、lint、typecheck、changeset check、api:check、storybook:build、静态 diff check。
  - 已提交：`3ea82bd feat(pro-form): add size token rem preset support`。
- **尺寸 token / rem 宿主适配 (Phase 5 - Atomic / Overlay wrappers) 已完成**：
  - 已提交：`dc5882f feat(atomics): add size token rem preset support`
  - 已提交：`90aeeab feat(pro-dialog): add size token rem preset support`
  - 原则保持不变：只在组件库稳定 `cvicse-*` wrapper / popup class 下消费尺寸变量，不全局覆盖宿主直接使用的 native antd 组件。
- **尺寸 token / rem 宿主适配 (Phase 6 - ProTable) 已完成**：
  - 已完成宿主 `_base.scss` 覆盖归类，见 `tasks/search-host-antd-override-mapping.md`。
  - 已补 `SearchForm` / `ProForm` / `ProTable.search` 范围内的 scoped native antd control rem 覆盖，统一 label、helper text、input/select/picker/input-number/checkbox/radio/switch 等基础控件的尺寸缩放。
  - 已把 picker popup 面板字号、日期格尺寸、时间列高度，以及 choice/switch 几何 token 收回组件库；宿主仅保留 direct antd 全局兜底。
  - 本轮优先接管 `ProTable` 自有布局、search 区域、selection alert、column setting overlay、empty state 和 fullscreen 几何。
  - 已在 `inforsearch` 宿主完成一轮 ownership 验证：删除了与 `ProButton` 重复的全局 `.ant-btn` rem 覆盖；`SearchForm` 多行场景保留 `--cvicse-search-form-row-gap: 24px` 的宿主变量覆盖，以维持旧观感密度。
  - 边界结论已明确：`.ant-table` cell padding / `.ant-pagination` native internals **不纳入本轮 token 化范围**，继续保持 host-owned，避免直接打平 antd `size` 语义。
  - `ProTable` Storybook 已补集中回归示例，统一验收 search、selection alert、toolbar、scroll、column setting、empty，以及“语义角色联动 / 组件 alias 单点覆盖”。
  - 宿主验证结论已回写到 `tasks/search-host-antd-override-mapping.md`，后续不应再回到大范围全局 `.ant-*` 兜底。
  - 当前完成定义已满足：
    - `ProTable` 自有几何通过组件库 scoped token/preset 驱动，不依赖宿主全局 `.ant-*` 兜底。
    - `search` 宿主对 `ProTable` ownership 的重复覆盖已清理，局部保留项有文档说明。
    - Storybook 与真实宿主都已有对应回归入口，可验证 `adaptive-rem` 下的主路径表现。
- **尺寸 token / rem 宿主适配 (Phase 7 - 四层模型升级) 已完成**：
  - 长期方案已确认，见 `docs/size-token-rem-adaptation-decision.md`：`foundation -> semantic role -> component alias -> component consumption`。
  - 本阶段目标不是新增更多零散 token，而是把现有尺寸体系改造成“可联动、可局部覆写、可持续扩展”的引用链。
  - 第一批语义角色族：
    - `action-*`：按钮、高频操作控件、关闭按钮等
    - `field-*`：表单控件高度、内边距、option height、picker/popup 基础尺寸
    - `list-*` / `surface-*`：SearchForm / ProTable 的 search row gap、toolbar gap、split padding、容器 padding
  - 执行步骤：
    - 在 `tokens.css` 中新增语义角色 token，并让现有组件 alias token 默认引用它们
    - 在 `presets/adaptive-rem.css` 与 `ProConfigProvider` 内置 `adaptive-rem` map 中同步这批语义角色 token
    - 首批迁移 `ProButton`、`ProSelect`、`ProDialog`、`SearchForm`、`ProTable search/toolbar/selection alert`
    - 新增测试与 Storybook 示例，分别验证“语义角色联动”和“组件 alias 单独 override”
  - 当前进展：
    - 已落首批 `action-*`、`field-*`、`surface-*`、`list-*` 语义角色 token。
    - 已把 `ProButton`、`ProSelect`、`ProDialog`、`SearchForm`、`ProForm readonly`、`ProTable` 相关 alias 改成默认引用语义角色层。
    - 已补 Provider / SearchForm / ProForm / ProTable 断言，验证预设注入与引用链存在。
    - 第二批已继续接入 `ProCard`、`ProEmpty`、`ProDialog` 的容器级尺寸，重点覆盖 body padding、action offset、empty 描述 padding、dialog content/footer spacing。
    - 第三批已继续收口 `ProTable` root / search split / setting panel / empty 这组默认几何，避免列表页容器和列设置面板继续留散落直值。
    - 已补独立 `adaptive-rem` Storybook / targeted test 入口的组件包括：`ProButton`、`ProSelect`、`ProAlert`、`ProCard`、`ProDialog`、`ProForm`、`ProTable`。
    - 已继续把一组低争议 alias 收回基础/语义层：`ProForm` 的 gap/font-size/margin 以及 `ProDialog` 的 radius，不再保留重复直值。
  - 统一验收已完成：
    - 修改语义角色 token，可联动按钮、控件、列表间距等一组相关组件。
    - 修改组件 alias token，仍只影响单组件，不会把 override 扩散到不相关组件。
    - 现有 `number -> px`、显式字符串长度、局部 inline override 语义保持不变。
- **尺寸 token / rem 宿主适配 (Phase 8 - 统一验收) 已完成**：
  - Storybook 已具备集中回归入口：`ProTable` 主回归故事覆盖 selection alert、showSelectionAlert=false、多行 search row gap、toolbar、column setting、scroll、empty，以及“语义角色联动 / 组件 alias 单点覆盖”。
  - `ProButton`、`ProSelect`、`ProAlert`、`ProCard`、`ProDialog`、`SearchForm`、`ProForm`、`ProTable` 均已有独立 `adaptive-rem` Storybook 示例或 targeted preset 测试。
  - 真实宿主 ownership 验收已沉淀到 `tasks/search-host-antd-override-mapping.md`，明确区分：
    - 组件库接管的 scoped wrapper / popup 几何；
    - 宿主继续持有的 native antd table / pagination / direct primitive 分支；
    - 为维持旧观感保留的少量宿主变量 override。
  - 发布前关键门禁已跑通：`pnpm release:check` 已完整通过（覆盖 lint、typecheck、test、`api:check`、`build:packages`、`storybook:build`、`changeset:check`）。
- **尺寸 token / rem 宿主适配 (Post-Phase Wrapper Batch) 已完成**：
  - 已继续补齐一批仍由组件库自己拥有几何、但尚未进入 `adaptive-rem` 回归链路的 wrapper 组件：`DynamicForm`、`HeaderTags`、`ProPageHeader`、`ProSteps`、`ProTreeSelect`。
  - `DynamicForm` 与 `ProTreeSelect` 已接入 scoped antd control 尺寸链，不再只做容器 spacing token；内部 Input / Select / TreeSelect 控件在 rem 宿主下会跟随 field/control 角色层缩放。
  - `HeaderTags`、`ProPageHeader`、`ProSteps` 的组件自有几何已收回 alias token，包括：tab 默认最大宽度、关闭按钮预留宽度/入场位移、标题位移、页头最小高度/左右 gap、steps 面板上边距和 footer gap。
  - Storybook 已新增或补齐对应 `adaptive-rem` 示例；`ProPageHeader` 现已具备独立 story。
  - targeted tests 已覆盖 token 消费与 `ProConfigProvider sizePreset="adaptive-rem"` 注入链路。

## Future Backlog

- `native antd table / pagination` 仍保持 host-owned；除非后续明确要接管 native antd 尺寸语义，否则不要在组件库里继续扩大 scoped 覆盖范围。
- 没有稳定共享语义的组件尺寸，允许继续停留在 component alias 层；只有确认存在真实复用价值时，才新增新的 semantic role 族。

## Review Notes

暂无。
