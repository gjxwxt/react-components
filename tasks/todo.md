# Project Todo

本文件仅用于需要跨会话延续的任务状态。当前会话内的短期任务优先使用 agent 自带 todo。

## Active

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
- **尺寸 token / rem 宿主适配 (Phase 5 - Atomic / Overlay wrappers) 进行中**：
  - 当前范围：`ProButton`、`ProSelect`、`ProAlert`、`ProCard`、`ProEmpty`、`ProDialog`。
  - 原则：只在组件库稳定 `cvicse-*` wrapper / popup class 下消费尺寸变量，不全局覆盖宿主直接使用的 native antd 组件。
  - 重点风险：`ProCard` 默认 `bodyStyle` 内联 padding 会阻断 preset；`ProSelect` popup 和 `ProDialog` modal root 都是 portal / overlay，需要独立 scoped class。
- **下一步计划 (Phase 6+)**：
  - Phase 5 验收通过并提交后，推进 `ProTable` 的 rem 适配。

## Review Notes

暂无。
