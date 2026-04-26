# Project AGENTS

本文件是项目级 AI 入口，只负责说明项目规则、任务状态和长期知识的发现路径，不承载完整知识库。

## 默认读取顺序

1. 先读本文件，确认项目级入口。
2. 中等及以上复杂度任务，读 `tasks/index.md` 判断还需要哪些项目文档。
3. 涉及组件库规则、Storybook、发布、质量门禁时，读 `docs/rules.md`。
4. 涉及历史纠错或踩坑时，读 `tasks/lessons.md`。
5. 涉及既有架构、领域约束、长期项目知识时，读 `tasks/knowledge.md`。

## 项目规则入口

- `docs/rules.md`：项目级强约束，包含稳定发布、文档一致性、Storybook、验证要求。
- `tasks/index.md`：问题类型到文档/知识文件的路由表。
- `tasks/todo.md`：当前或近期任务计划与执行状态。
- `tasks/lessons.md`：用户纠正、复盘结论、踩坑规则。
- `tasks/knowledge.md`：长期有效的项目知识、领域约束、架构决策索引。

## 任务管理

- 简单任务可直接执行，但仍需保持最小改动和验证证据。
- 涉及 public API、组件行为、测试/Storybook/docs 同步、发布/CI/构建脚本、架构/规则/流程/长期记忆时，至少按中等任务处理。
- 中等及以上复杂度任务，在用户确认计划或 Spec 后再开始实现。
- 当前会话内任务优先使用 agent 自带 todo；需要跨会话延续时，再同步到 `tasks/todo.md`。
- 每完成一项，立即更新任务状态；任务结束后补充 review 或剩余风险。

## 记忆与文档写入

- 临时任务状态写入 `tasks/todo.md`，不要写入长期知识。
- 用户纠正、复盘规则、反复出现的协作偏好写入 `tasks/lessons.md`。
- 长期有效的项目事实、架构约束、领域知识写入 `tasks/knowledge.md`。
- 新增或更新 docs 后，应在 `tasks/index.md` 或 `tasks/knowledge.md` 登记“何时需要读取该文档”。
- 不要把大量项目细节直接写进本文件；本文件应保持轻量入口。

写入长期知识前，先确认它满足：长期有效、可复用、不能直接从代码/现有文档推导、适用场景明确。

## 冲突处理

当用户提出新的项目规则、长期知识或工作方式时：

1. 先判断应写入 `AGENTS.md`、`tasks/lessons.md`、`tasks/knowledge.md`、`docs/*`，还是只作为当前会话约束。
2. 检查是否与本文件、`docs/rules.md`、`tasks/lessons.md`、`tasks/knowledge.md` 冲突。
3. 如有冲突，必须请用户确认：覆盖旧规则、作为例外、仅本次生效、暂不写入。
4. 未确认前不得静默覆盖已有规则或长期知识。
