# Project Knowledge

本文件记录长期有效的项目知识、领域约束和架构决策索引。不要记录临时任务状态。

## Knowledge

- 项目级强约束入口是 `docs/rules.md`，涉及稳定发布、文档一致性、Storybook 和验证要求时必须优先读取。
- 详细文档路由见 `tasks/index.md`。
- 尺寸 token 与 rem 宿主适配的长期决策见 `docs/size-token-rem-adaptation-decision.md`；核心原则是保留 `number -> px`，默认尺寸走 token/fallback，显式 props 才内联覆盖，rem 宿主通过官方 preset 接入。
- 尺寸体系的长期目标不是停留在“基础 token -> 组件 token”，而是正式采用四层模型：`foundation -> semantic role -> component alias -> component consumption`；语义角色层用于实现“一改一组联动”，组件别名层保留单组件 override 能力。
- 四层模型的当前首批落地范围已覆盖 `ProButton`、`ProSelect`、`ProAlert`、`ProCard`、`ProDialog`、`ProEmpty`、`SearchForm`、`ProForm`、`ProTable`；`action-*`、`field-*`、`surface-*`、`list-*` 是当前稳定语义角色族。
- native antd 直接使用场景长期保持 host-owned；组件库只接管稳定 `cvicse-*` wrapper / popup class 下的几何。`ProTable` 也只接管自身 root/search/toolbar/selection alert/setting panel/empty 等布局，不接管 native `table cell padding` 和 `pagination` internals。
- 尺寸 token/rem 适配先以 `SideBar` 打样，验收通过后再推广到 `SearchForm`、`ProForm`、`ProTable`；接力状态见 `tasks/size-token-rem-adaptation-handoff.md`，SideBar 排查经验见 `tasks/side-bar-size-token-rem-debugging-summary.md`。
