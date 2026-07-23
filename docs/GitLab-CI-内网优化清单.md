# GitLab CI 内网优化清单

更新时间：2026-07-22

## 1. 目标

这份清单只服务一个目标：

1. 在外网 GitHub 发布链路已经验证通过的前提下，把内网 GitLab + Nexus + Sonar + 业务接入链路补到“可长期使用、可审计、可交付”的状态。

当前判断：

1. GitHub 外网链路已基本完成架构验证。
2. 内网侧当前不缺主流程，缺的是“可观测性、报告产物、真实联调验证”。
3. 参考 `vue-vite-template` 的价值，主要在测试报告、覆盖率产物、Sonar 串联与缓存策略，不在 Docker / K8s / Jenkins 这类应用部署链路。

当前实现状态：

1. 已完成：`verify_test_coverage` 输出 junit / lcov / cobertura，并挂到 GitLab artifacts / reports。
2. 已完成：`sonar` 改为消费 verify 阶段 coverage artifact，不再在扫描阶段重跑 Vitest。
3. 待环境联调：真实内网 runner 的 `release` 闭环、Nexus 安装验证、业务项目最小接入验证。

## 2. P0：本轮必须补

### 2.1 Verify 结果产物化

目标：

1. 让 GitLab pipeline 页面能直接看到测试和检查结果，而不是只看控制台日志。

建议动作：

1. 为测试输出 `junit.xml`
2. 为覆盖率输出 `coverage/lcov.info` 和 `coverage/cobertura-coverage.xml`
3. 为非功能检查保留 `docs/reports/**` artifact
4. 为 API 检查保留必要产物或差异报告

验收口径：

1. GitLab job 页能直接看到 junit / coverage report
2. 失败时不用只靠翻长日志定位问题

### 2.2 Sonar 显式依赖覆盖率产物

目标：

1. 不让 Sonar 在自己的 job 里临时重跑一遍测试，而是消费 verify 阶段已经生成的 coverage 产物。

建议动作：

1. 拆出 coverage 产物生成步骤
2. 让 `sonar` job 用 `needs` 或 artifacts 读取 coverage
3. 把 `coverage/lcov.info` 缺失作为显式失败条件

验收口径：

1. `sonar` job 不再承担重复测试职责
2. Sonar 扫描输入来源单一、可复查

### 2.3 Release 主链路真实联调

目标：

1. 把当前 `.gitlab-ci.yml` 里的 `release` job 从“脚本设计完成”推进到“真实内网变量 + 真仓库 + 真 tag + 真 release”闭环。

建议动作：

1. 核对 `NPM_TOKEN` 或 `NPM_PUBLISH_USERNAME/NPM_PUBLISH_PASSWORD`
2. 核对 `GITLAB_RELEASE_TOKEN`
3. 在真实内网 runner 上跑一次默认分支 manual `release`
4. 检查 release commit、tag、GitLab Release 是否自动回推成功

验收口径：

1. 发布后 Nexus 能看到新版本
2. GitLab 能看到 release commit、tag、Release

### 2.4 Nexus 安装验证补齐

目标：

1. 证明内网发布出来的包不是“发成功了”，而是“能被业务项目稳定安装和运行”。

建议动作：

1. 用最小业务项目或最小消费脚本走 `npm-zjj-group` 安装
2. 验证 `@cvicse/react-components`、`@cvicse/react-style-base`、必要时 `@cvicse/icons`
3. 验证基础样式与 `ProConfigProvider` 主链路

验收口径：

1. install 成功
2. build 成功
3. 页面主链路渲染正常

### 2.5 变量与权限矩阵文档化

目标：

1. 避免后续维护者只知道“缺变量”，不知道“谁配置、配在哪里、需要什么权限”。

建议动作：

1. 明确 group / project 级变量边界
2. 明确 `NPM_*`、`GITLAB_RELEASE_TOKEN`、`SONAR_*` 的权限要求
3. 明确默认分支、受保护标签、release bot 的权限要求

验收口径：

1. 新维护者按文档可独立完成内网变量配置

## 3. P1：建议补，但不阻塞首轮走通

### 3.1 缓存策略精细化

建议借鉴点：

1. `rules + changes + cache policy`

建议改造方向：

1. `pnpm-lock.yaml` 变化时允许更新缓存
2. 平时 job 只读缓存
3. 优先围绕 `.pnpm-store` 优化，不要沿用 `npm + package-lock.json` 的旧思路

### 3.2 Verify Job 拆分

目标：

1. 提高失败定位速度，而不是堆在一个大 job 里一起失败。

建议拆分方向：

1. `lint-typecheck`
2. `unit-test-and-coverage`
3. `build-and-api-check`
4. `consumer-smoke-and-nonfunctional`

说明：

1. 这一步是可观测性优化，不是必须第一轮就做。

### 3.3 模板侧内网 E2E

目标：

1. 如果后续要把 `template-react` 当成正式交付入口，内网 GitLab 最终应具备模板级别的 smoke 或 E2E。

建议：

1. 先不要一上来引入完整 Playwright 门禁
2. 等组件库主发布链路稳定后，再决定是否补模板登录页 / 布局 / 关键页面 smoke

### 3.4 Runner 基础镜像统一

目标：

1. 降低 shell runner 与 docker runner 的行为漂移。

建议：

1. 内网若已有统一 Node 基础镜像，优先收口到固定镜像
2. shell runner 保留为兜底，不作为长期主路径

## 4. P2：当前明确不做

以下内容对当前“组件库内网发布可交付”目标帮助不大，先不进入本轮范围：

1. Docker 构建
2. K8s 部署
3. Jenkins 联动
4. AI review / AI task job
5. 全量视觉回归作为硬门禁

说明：

1. 这些更偏业务前端应用交付，不是组件库仓库当前主职责。

## 5. 推荐执行顺序

建议按下面顺序推进，避免多问题叠加导致排障失焦：

1. 补 junit / coverage / report artifacts
2. 调整 Sonar，改为消费 coverage 产物
3. 在本地 GitLab 或测试 GitLab 跑通 `verify`
4. 在真实内网 runner 跑通 `release`
5. 去 Nexus 和最小业务项目验证安装与运行

## 6. 完成标准

满足下面条件后，可以认为内网主链路已具备收口条件：

1. GitLab `verify` 可稳定执行，且产物在 UI 可见
2. GitLab `sonar` 可稳定消费 coverage 结果
3. GitLab `release` 可真实发包到 Nexus
4. GitLab 自动创建 release commit、tag、GitLab Release
5. 业务项目能通过 `npm-zjj-group` 安装并完成最小运行验证

## 7. 与现有文档的关系

这份清单是执行视角，不替代现有发布文档：

1. 流程认知看 [GitLab CI + Nexus 发布流程图与操作手册](./GitLab-CI-Nexus-发布流程图与操作手册.md)
2. 接入说明看 [内网发布与接入指南](./内网发布与接入指南.md)
3. 版本与 tag 策略看 [Release Strategy（Changeset 基线）](./release-strategy.md)
