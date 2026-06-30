# Project Todo

本文件仅用于需要跨会话延续的任务状态。当前会话内的短期任务优先使用 agent 自带 todo。

## Active

- **尺寸 token / rem 宿主适配 (Phase 1 - SideBar 试水) 已完成**：
  - SideBar token 提取、样式改造已完成（消除硬编码 px，改为 fallback）。
  - `packages/style-base/presets/adaptive-rem.css` 已创建并加入 `package.json` 的 `files`。
  - 新增 `collapsedIcon` / `headerContentRender` API 增强已完成。
  - 测试用例补全已完成（覆盖尺寸 fallback、新 API 等，全部 413 tests 通过）。
  - Storybook 已新增 `CollapsedIconDemo` 场景。
- **下一步计划 (Phase 2 & beyond)**：
  - Phase 2: 实现 `ProConfigProvider.sizePreset`（如果需要通过 React Context 注入而非仅 CSS 引入）。
  - Phase 3+: 按照计划逐步推进 `SearchForm`、`ProForm`、`ProTable` 的 rem 适配。

## Review Notes

暂无。
