# GitLab CI + Nexus 发布流程图与操作手册

更新时间：2026-07-22

## 1. 这份文档解决什么问题

本文档只回答一件事：

`@cvicse` 组件库从代码提交到 Nexus 发包，再到业务项目安装验证，这条链路里每一段分别由谁负责、做什么、怎么操作。

当前约定：

1. 安装源：`http://192.168.55.3:8081/repository/npm-zjj-group/`
2. 发布源：`http://192.168.55.3:8081/repository/npm-zjj/`
3. GitLab 负责“统一校验 + 受控触发发布”
4. Nexus 负责“真正托管和分发包”
5. 外网 GitHub 现支持 GitHub Packages 发布演练，但 `@cvicse/*` 内网正式发布仍以 GitLab + Nexus 为准

## 2. 角色分工

### 2.1 GitLab CI 负责什么

GitLab CI 不是包仓库，它的职责是把“这批代码值不值得发”和“是否按约定执行发布动作”标准化。

当前 [`.gitlab-ci.yml`](../.gitlab-ci.yml) 主要负责：

1. 固定发布环境：统一 `Node 22 + pnpm 10.32.1`（通过 `CI_NODE_IMAGE` 可切换到内部 CI 基础镜像）
   - Docker runner 优先直接使用 `node:22.22.0` 镜像内的 Node。
   - Shell runner 模式下，CI 回退执行 `nvm use 22.22.0`，不在 job 内执行在线安装；Node 版本需预装在 runner 机器上。
2. SonarQube 扫描默认用于真实内网环境；本地 GitLab（`localhost/127.0.0.1`）默认自动跳过 `sonar` job，避免本地无 Sonar 服务时阻塞链路验证。
3. 安装依赖时走 `npm-zjj-group`，通过环境变量显式覆盖 registry，不改写仓库 `.npmrc`
4. 自动执行发布前门禁：
   - `verify_static`：`pnpm lint + pnpm typecheck`
   - `verify_test_coverage`：`pnpm test:ci:coverage`
   - `verify_build_artifacts`：`pnpm api:check + pnpm build + pnpm storybook:build + pnpm changeset:check`
   - `verify_consumer_nonfunctional`：`pnpm --filter @cvicse/react-components smoke:consumer`（非功能观测门禁 `observe:nonfunctional:check` 已随 `@cvicse/demo-react` 退役而移除）
5. 在 `release` job 中切换到 `npm-zjj`
6. 通过 `NPM_TOKEN` 或账号密码变量注入发布认证
7. 通过 `GITLAB_RELEASE_TOKEN` 回推 release commit、tag 和 GitLab Release
8. 仅允许默认分支手工触发 `release` job，避免误发
9. SonarQube job 显式消费 `verify_test_coverage` 产出的 `lcov.info`，不在扫描阶段重复跑测试

### 2.2 Nexus 负责什么

Nexus 是包仓库，不负责代码质量判断，只负责存储和分发包。

当前仓库角色分工是：

1. `npm-zjj-group`：业务安装用
2. `npm-zjj`：组件库发布用

也就是说：

1. 业务项目 `pnpm add` 时应走 `npm-zjj-group`
2. 组件库 `publish` 时应发到 `npm-zjj`

## 3. 总体流程图

```mermaid
flowchart TD
    A["开发者提交代码 / 合并 MR"] --> B["GitLab verify job"]
    B --> C{"门禁通过?"}
    C -- "否" --> D["修复代码 / 补 changeset / 重新提交"]
    D --> B
    C -- "是" --> E["默认分支代码就绪"]
    E --> F["维护者手工触发 release job"]
    F --> G["CI 安装依赖（npm-zjj-group）"]
    G --> H["CI 执行 release:check / release:version"]
    H --> I["CI 切换发布源到 npm-zjj"]
    I --> J["Changesets 发布到 Nexus hosted"]
    J --> K["CI 回推 release commit 与 tag"]
    K --> L["CI 创建 GitLab Release"]
    L --> M["业务项目从 npm-zjj-group 安装"]
    M --> N{"安装 / 运行验证通过?"}
    N -- "否" --> O["回滚包版本或修复后重新发布"]
    N -- "是" --> P["发布完成"]
```

## 4. 日常操作手册

### 4.1 开发阶段

开发者本地至少要做这些事情：

1. 安装依赖：`pnpm install`
   - 外网环境建议改用 `pnpm bootstrap:public`
2. 提交前静态检查：`pnpm gate:static`
3. 如果改动影响对外行为或 API，补 changeset：`pnpm changeset`
4. 发布前完整检查：`pnpm release:check`

如果想先看将来真正发出的包长什么样，可以执行：

```bash
pnpm pack:all
```

产物会输出到仓库根目录 `.pack-artifacts/`。

### 4.2 MR / 默认分支阶段

代码推到 GitLab 后，重点看两类流水线：

1. `verify / quality`
   作用：证明这批代码在统一环境下可 lint、可 typecheck、可输出 coverage、可构建、可消费、可做 Sonar 扫描
2. `release`
   作用：在默认分支上，由维护者手工触发真正的发包动作

这意味着：

1. `verify_static`、`verify_test_coverage`、`verify_build_artifacts`、`verify_consumer_nonfunctional` 通过，不代表已经发包
2. `release` 执行成功，才代表包已经进入 Nexus

其中 `verify_test_coverage` 会把下面产物挂到 GitLab UI：

1. `packages/utils/coverage/junit.xml`
2. `packages/components/coverage/*/junit.xml`
3. `packages/**/coverage/**/cobertura-coverage.xml`
4. `packages/utils/coverage/lcov.info`
5. `packages/components/coverage/lcov.info`

### 4.3 正式发包阶段

推荐动作是：

1. 确认默认分支对应提交已经通过 `verify`
2. 确认 `changeset` 已补齐
3. 在 GitLab 上手工触发 `release` job
4. 等待 `release` job 执行：
   - 安装阶段走 `npm-zjj-group`
   - 发布阶段走 `npm-zjj`
   - 发布成功后自动回推 release commit
   - 自动创建 tag 与 GitLab Release
5. 到 Nexus 检查 `@cvicse/*` 新版本是否出现

### 4.4 业务验证阶段

包发布成功后，业务项目不要直接连 `npm-zjj`，仍然走 `npm-zjj-group`：

```bash
pnpm config set registry http://192.168.55.3:8081/repository/npm-zjj-group/
pnpm config set @cvicse:registry http://192.168.55.3:8081/repository/npm-zjj-group/
pnpm add @cvicse/react-components @cvicse/react-style-base
```

至少验证：

1. 能正常安装
2. 构建通过
3. 页面运行正常
4. 样式入口正常生效
5. 重点试点页面交互正常

## 5. GitLab 在这条链路里的实际价值

如果没有 GitLab CI，发布链路会退化成“每个人用自己的本机环境判断是否能发”。这会有几个问题：

1. 本地环境不一致，结果不可复现
2. 容易忘跑某一步检查
3. 容易把包误发到错误 registry
4. 发布记录和责任边界不清楚

有了 GitLab CI，这条链路会被拆成两层：

1. `verify`：统一证明“代码质量和产物质量没问题”
2. `release`：统一证明“发包动作按受控流程执行”

所以 GitLab 的价值不是“替 Nexus 存包”，而是：

1. 把发布前检查标准化
2. 把发布动作受控化
3. 把发布记录审计化

## 6. 常见判断口径

### 6.1 `verify` 绿了，是不是就已经发布了

不是。

`verify` 只说明：

1. 代码通过统一门禁
2. 构建和消费冒烟通过

真正发布要看 `release` job 是否执行成功。

### 6.2 为什么安装走 group，发布走 hosted

因为两者职责不同：

1. `group` 适合业务统一安装，能聚合 hosted / proxy
2. `hosted` 才是私包真正落库的位置

### 6.3 为什么不建议手工本地直接 publish

不是绝对不能，而是不推荐作为主路径。因为：

1. 本地环境不可控
2. 容易遗漏门禁
3. 认证和 registry 更容易配错

推荐主路径仍然是：

1. 本地做 `release:check`
2. GitLab 做统一 `release`

## 7. 推荐执行顺序

给维护者的最短可执行顺序如下：

1. 本地补完代码与 changeset
2. 本地执行 `pnpm release:check`
3. 如需验货，执行 `pnpm pack:all`
4. 提交并合并到默认分支
5. 等 `verify` 通过
6. 手工触发 GitLab `release`
7. 到 Nexus 检查 `npm-zjj` 是否出现新版本
8. 在业务项目通过 `npm-zjj-group` 安装并验证

## 8. 关联文档

1. [内网发布与接入指南](./内网发布与接入指南.md)
2. [Release Strategy（Changeset 基线）](./release-strategy.md)
3. [脚本命令说明](./scripts-guide.md)
4. [GitLab CI 内网优化清单](./GitLab-CI-内网优化清单.md)
