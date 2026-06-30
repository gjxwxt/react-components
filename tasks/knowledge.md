# Project Knowledge

本文件记录长期有效的项目知识、领域约束和架构决策索引。不要记录临时任务状态。

## Knowledge

- 项目级强约束入口是 `docs/rules.md`，涉及稳定发布、文档一致性、Storybook 和验证要求时必须优先读取。
- 详细文档路由见 `tasks/index.md`。
- 尺寸 token 与 rem 宿主适配的长期决策见 `docs/size-token-rem-adaptation-decision.md`；核心原则是保留 `number -> px`，默认尺寸走 token/fallback，显式 props 才内联覆盖，rem 宿主通过官方 preset 接入。
- 尺寸 token/rem 适配先以 `SideBar` 打样，验收通过后再推广到 `SearchForm`、`ProForm`、`ProTable`；接力状态见 `tasks/size-token-rem-adaptation-handoff.md`，SideBar 排查经验见 `tasks/side-bar-size-token-rem-debugging-summary.md`。
