# Project Todo

本文件仅用于需要跨会话延续的任务状态。当前会话内的短期任务优先使用 agent 自带 todo。

## Active

- **尺寸 token / rem 宿主适配 (Phase 1 - SideBar 试水) 已完成**：
  - SideBar token 提取、样式改造已完成（消除硬编码 px，改为 fallback）。
  - `packages/style-base/presets/adaptive-rem.css` 已创建并加入 `package.json` 的 `files`。
  - 新增 `collapsedIcon` / `headerContentRender` API 增强已完成。
  - 测试用例补全已完成（覆盖尺寸 fallback、新 API 等，全部 413 tests 通过）。
  - Storybook 已新增 `CollapsedIconDemo` 场景。
- **尺寸 token / rem 宿主适配 (Phase 3 - SearchForm) 已进入提交前验证**：
  - SearchForm 已完成尺寸 token 化：字段最小/最大宽度、actions 最小宽度、padding、row/column gap、操作区 gap、折叠按钮字号/内边距均改为 CSS 变量 fallback。
  - `fieldMinWidth` / `fieldMaxWidth` / `labelWidth` 保持 `number -> px`，并新增字符串 CSS length 透传。
  - `adaptive-rem.css` 已补齐 SearchForm rem 映射，Storybook 已新增 rem preset 模拟示例。
  - 测试已覆盖默认不内联、显式 px、字符串单位、Provider cssVariables 注入和多实例覆盖隔离。
  - 仍需提交前确认静态门禁、API baseline、Storybook build 与必要的真实宿主视觉验收。
- **下一步计划 (Phase 2 & beyond)**：
  - 先收口并提交 Phase 3 SearchForm。
  - Phase 2: 实现 `ProConfigProvider.sizePreset`（如果需要通过 React Context 注入而非仅 CSS 引入）。
  - Phase 4+: 按照计划逐步推进 `ProForm`、`ProTable` 的 rem 适配。

## Review Notes

暂无。
