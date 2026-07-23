# Project Task and Knowledge Index

本文件是项目级路由表，用于帮助 agent 在不同任务场景下读取最少但必要的项目文档。只记录“何时读什么”，不承载文档正文。

## 文档优先级

| 级别 | 含义              | 读取策略                     |
| ---- | ----------------- | ---------------------------- |
| P0   | 项目强约束        | 相关任务必须读取             |
| P1   | 高频专项规则      | 命中任务类型时读取           |
| P2   | 低频专项/背景文档 | 用户明确相关或排查需要时读取 |

## 核心入口

| 优先级 | 场景                                    | 优先读取             |
| ------ | --------------------------------------- | -------------------- |
| P0     | 项目强约束、稳定性、Storybook、验证要求 | `docs/rules.md`      |
| P0     | 当前或近期任务状态                      | `tasks/todo.md`      |
| P1     | 历史纠错、复盘经验、踩坑规则            | `tasks/lessons.md`   |
| P1     | 长期项目知识、架构约束、领域决策        | `tasks/knowledge.md` |

## 常见任务路由

| 优先级 | 任务类型                        | 建议读取                                                                                                                                                                                                                                  |
| ------ | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P0     | 组件 API 或行为变更             | `docs/rules.md`、`docs/api-compatibility-boundaries.md`、相关组件源码/测试/story                                                                                                                                                          |
| P0     | Storybook 示例或文档面板        | `docs/rules.md`、`docs/storybook-rules.md`                                                                                                                                                                                                |
| P0     | 质量门禁、测试、类型检查        | `docs/quality-gates.md`、`docs/rules.md`                                                                                                                                                                                                  |
| P1     | 发布流程、脚本、CI、Nexus       | `docs/release-strategy.md`、`docs/scripts-guide.md`、`docs/GitLab-CI-Nexus-发布流程图与操作手册.md`、`docs/内网发布与接入指南.md`                                                                                                         |
| P1     | GitHub Pages 外网展示与模板预览 | `docs/GitHub-Pages-外网展示部署计划.md`、`docs/GitHub-Actions-发布流水线说明.md`、`apps/template-react/docs/TEMPLATE_REPO_SYNC.md`                                                                                                        |
| P1     | SonarQube 扫描接入与鉴权排障    | `docs/SonarQube-扫描接入与排障小结.md`、`docs/quality-gates.md`、`.gitlab-ci.yml`、`sonar-project.properties`                                                                                                                             |
| P1     | i18n / locale                   | `docs/i18n-guide.md`                                                                                                                                                                                                                      |
| P1     | 样式架构                        | `docs/组件库样式架构决策.md`、`docs/development-guidelines.md`、`docs/size-token-rem-adaptation-decision.md`                                                                                                                              |
| P1     | 尺寸 token / rem 宿主适配       | `docs/size-token-rem-adaptation-decision.md`、`tasks/size-token-rem-adaptation-plan.md`、`tasks/size-token-rem-adaptation-handoff.md`、`tasks/side-bar-size-token-rem-debugging-summary.md`、`tasks/search-host-antd-override-mapping.md` |
| P1     | 图标资源                        | `docs/图标资源架构与决策.md`                                                                                                                                                                                                              |
| P1     | 组件资产状态                    | `docs/组件资产总表.md`                                                                                                                                                                                                                    |
| P2     | 企业页面模板                    | `docs/enterprise-page-template-index.md`、`docs/template/*.md`                                                                                                                                                                            |
| P2     | 试点接入和问题回写              | `docs/React16-Umi-antd5-试点接入专项任务清单.md`、`docs/试点问题回写机制.md`                                                                                                                                                              |
| P2     | 组件库维护、路线图、业务方评估  | `docs/组件库维护指南.md`、`docs/组件库负责人30-60-90天路线图.md`、`docs/业务方接入视角组件库评估与迭代方向.md`                                                                                                                            |

## 验证矩阵

| 任务类型      | 验证方式                                               |
| ------------- | ------------------------------------------------------ |
| 代码变更      | 相关测试、类型检查、必要的 Storybook/UI 验证           |
| 文档/规则变更 | 路径存在、索引可发现、无重复权威位置、无明显冲突       |
| 发布/脚本变更 | dry-run、脚本帮助信息、`pnpm release:check` 或等价检查 |
| review        | 结论必须绑定文件路径、行为证据、测试结果或明确需求     |

## 维护规则

- 新增重要 docs 后，在本文件补一行“任务类型 -> 文档路径”。
- 如果文档只服务一次性任务，不要加入本索引。
- 如果用户补充长期项目知识，优先写入 `tasks/knowledge.md`，再在必要时补充本索引。
- 如果用户纠正 agent 行为，优先写入 `tasks/lessons.md`。
- 不把文档正文、任务细节或临时结论写入本文件。
