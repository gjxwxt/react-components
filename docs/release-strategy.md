# Release Strategy（Changeset 基线）

更新时间：2026-07-20

## 1. 目标

1. 保证多包版本变更可追溯、可审计、可回滚。
2. 发布动作统一走 Changeset，禁止手工改版本号直发。
3. 预发布与稳定发布分离，降低业务接入风险。

## 2. 发布通道

1. 预发布通道：`next` 或版本号带 `-rc.x`
2. 稳定通道：`latest`

## 3. Changeset 规范

1. 每个影响包行为或 API 的 PR 必须包含 changeset 文件。
2. changeset 内容必须包含：
   - 变更摘要
   - 兼容性影响
   - 升级说明
3. 文档改动且不影响包行为时可不写 changeset。
4. 多包联动时，所有受影响包必须同时声明。

### 3.3 `workspace:*` 与发布态版本语义

1. 源码仓库中的 `workspace:*` 只服务于 monorepo 开发态，表示“这里必须链接当前仓库里的内部包源码”。
2. 对外正式发包时，`workspace:*` 不能保留给业务方；发布脚本、打包产物和模板导出都必须改写为真实版本号。
3. 当前仓库遵循这个规则：
   - 组件库发布时，内部依赖由 Changesets / 发布脚本改写为真实版本
   - 模板导出到独立仓库时，组件库依赖也会从 `workspace:*` 改写为真实版本
4. 因此业务项目真正安装到的是“具体版本组合”，不是 workspace 协议。
5. 这也意味着：如果某个顶层包依赖的内部包发了 patch，顶层包通常也需要补一个 patch 才能把新的内部版本带给业务方。

## 3.1 内网发布约束

1. 仓库根 `.npmrc` 默认将安装源收口到 `http://192.168.55.3:8081/repository/npm-zjj-group/`。
2. 各发布包的 `publishConfig.registry` 固定指向 `http://192.168.55.3:8081/repository/npm-zjj/`。
3. CI 可通过 `NPM_INSTALL_REGISTRY_URL` / `NPM_PUBLISH_REGISTRY_URL` 覆盖默认安装源与发布源；`NPM_REGISTRY_URL` 仅保留为发布源兼容别名。
4. 发布凭据通过环境变量 `NPM_TOKEN` 注入，禁止把 token 写入仓库。
5. GitLab `release` job 必须在受保护分支下手动触发，并由具备内网仓库权限的账号执行。
6. 本地或 CI 执行 `pnpm release:publish` 时，若当前 registry 指向常见公网 registry / 镜像源，命令必须失败。

## 3.2 内外网环境变量约定

1. 由于仓库代码会在外网 GitHub 与内网 GitLab 间同步，提交到仓库的 `.npmrc` 继续保留内网默认语义，不作为外网环境的唯一真值。
2. 外网安装、外网验证统一通过环境变量或包装脚本覆盖 registry，不要求手改 `.npmrc`。
3. 变量优先级约定：
   - 安装源：`NPM_INSTALL_REGISTRY_URL`
   - 发布源：`NPM_PUBLISH_REGISTRY_URL`
   - 兼容别名：`NPM_REGISTRY_URL`，仅作为内网发布源回退
   - 认证：`NPM_TOKEN` 或 `NPM_PUBLISH_USERNAME/NPM_PUBLISH_PASSWORD`
4. 推荐入口：
   - 外网安装：`pnpm bootstrap:public`
   - 内网安装：`pnpm bootstrap:internal`
5. 外网正式发布统一走 GitHub Packages，不走 npmjs.org；内网正式发布继续走 GitLab + Nexus。

## 4. 发布流程（本地 / CI 一致）

1. 质量门禁（lint、ts、单元测试校验）：`pnpm gate:static`
2. API 兼容检查（build生成.d.ts文件，对比上个版本，检查是否与上个版本不兼容）：`pnpm api:check`
3. 创建变更记录（记录变更，包括patch还是minor还是major以及变更的具体描述）：`pnpm changeset`
4. 版本提升与 changelog 生成（根据变更记录生成，修改子包version、生成各包Changelog）：`pnpm changeset:version`
5. 构建产物：`pnpm build`
6. 执行发布（会先校验 registry，再发包）：`pnpm release:publish`

一键发布入口：`pnpm release`

### 4.1 外网 GitHub Packages 发布说明

当前外网正式发布通道是 GitHub Packages，而不是 npmjs.org。选择这条路径的原因如下：

1. `@cvicse` 在公网 npm 已不可用，无法沿用同名包直接发布到 npmjs.org。
2. GitHub Packages 支持私有 npm 包，并且可直接复用 GitHub 仓库协作权限。
3. 外网先走通 GitHub Packages 的 release / tag / publish，再平移到 GitLab + Nexus，迁移成本更低。

当前约定：

1. 外网工作流使用 GitHub owner 作为默认 scope，例如 `gjxwxt/react-components` 仓库默认发布为 `@gjxwxt/*`。
2. 如果要固定成其它 scope，需要同时配置仓库变量 `PACKAGES_SCOPE`、`PACKAGES_REPOSITORY_URL`，并提供有对应权限的 `GITHUB_PACKAGES_TOKEN`。
3. 源码仓库内仍然保留 `@cvicse/*` 包名；外网发布时通过临时 staging 工作区做 scope 重写，不改源码。
4. GitHub Packages 发布由 `release-github-packages.yml` 驱动，自动创建 changeset 版本 PR，并在 release commit 落到 `main` 后按仓库自定义规则创建 tag / release / package。
5. GitHub 工作流中 `changesets/action` 只负责 release PR，不再直接 publish。
6. 正式 publish、tag、GitHub Release 统一由仓库脚本接管，避免 scope 改写后的包名与 `changesets/action` 内建 publish/tag 逻辑冲突。
7. 如果某次 release commit 已经合入 `main`，但当次 publish 或打 tag 失败，后续 `push main` 或 `workflow_dispatch` 会按“当前版本缺失 canonical tag”自动进入补发逻辑，而不是永久 no-op。
8. `apps/template-react` 不直接对业务方暴露 monorepo；模板交付会通过 `release-github-packages.yml` 内的下游同步 job 单向同步到独立模板仓库 `gjxwxt/template-react-starter`。

## 5. 范围说明

### 5.1 默认纳入发布治理的变更

1. 组件对外 API、导出、类型或行为变化
2. 组件样式协议、主题能力或显式暴露 class 的变化
3. 公共包能力变化，例如 `utils / style-base / icons`
4. 会影响 Storybook、业务模板、构建产物或接入路径的工程变更

### 5.2 可降级处理的变更

1. 纯文档修订
2. 纯测试修订
3. 不影响对外行为的内部重构

## 6. 风险分级与回滚策略

### 6.1 低风险

场景：纯修复、纯文档、局部样式微调、测试补齐

要求：

1. 通过静态门禁
2. 必要时补充 changeset
3. 无需单独回滚预案

### 6.2 中风险

场景：组件行为增强、受控/非受控逻辑调整、样式架构收敛、Storybook / 业务模板接入变化

要求：

1. 提供影响范围说明
2. 提供验证路径
3. 若上线后异常，优先回退到上一版本包或关闭新能力入口

### 6.3 高风险

场景：公共协议调整、批量 API 变更、表单核心语义调整、跨多个组件的样式或交互改造

要求：

1. 提供简版提案（Why / What / Impact / Risk / Verify）
2. 提供回滚策略
3. 必须经过完整验收后才可进入稳定通道

## 7. 回滚策略模板

高风险改动至少给出以下内容：

1. 影响范围：影响哪些组件、哪些业务接入路径
2. 回滚动作：回退包版本、关闭功能开关或撤销导出
3. 数据影响：是否涉及持久化配置、缓存或用户设置
4. 验收动作：回滚后如何确认恢复正常

## 8. 合并门禁建议

1. 未附 changeset（且非文档/纯测试变更）不可合并。
2. 未通过 `gate:static / api:check / build` 不可发布。
3. 重大变更需在主线文档中同步风险说明；背景说明直接并入对应主线文档，不再单独维护历史目录。

## 9. Tag 与维护分支

### 9.1 Tag 命名规则

1. 组件库主发布线使用无前缀 tag：`vX.Y.Z`
2. 模板或其他交付物使用带前缀 tag：`template-react-vX.Y.Z`
3. 预发布沿用同一规则追加后缀：`vX.Y.Z-rc.1`、`template-react-vX.Y.Z-rc.1`
4. Git tag 代表“可回溯交付点”，不要把临时验证提交打成正式 tag
5. 当前外网 GitHub Packages 发布线与该规则保持一致：
   - `react-components` 使用 `vX.Y.Z`
   - 其他发布包使用 `{pkg}-vX.Y.Z`

### 9.2 旧版本热修复规则

1. 需要给旧版本补 bug 时，从对应旧 tag 拉维护分支，例如 `maintenance/v1.4` 或 `maintenance/template-react-v1.4`
2. 维护分支只接收同版本线的 patch 修复，不合并 `main/develop` 全量历史
3. 修复优先在主线完成，再按需 `cherry-pick` 到维护分支，避免双线漂移
4. 维护分支发布时只提升 patch 号，例如 `v1.4.3 -> v1.4.4`
5. 模板或业务母版若依赖旧版组件库，依赖版本也要锁在对应维护线，不能顺手升到最新主线

### 9.2.1 多包联动补丁判断规则

旧版本补丁时，不要只看“改了哪个源码包”，要看“业务方实际安装的是哪一层包”。

判断顺序：

1. 先确认业务方安装的是顶层聚合包、单独工具包，还是独立模板仓库。
2. 再确认 bug 落点是在业务直接安装的包里，还是它的内部依赖里。
3. 只要业务直接安装的包依赖了这次修复的内部包，业务直接安装的包通常也要重新发 patch。

例子：

1. 如果修的是 `@cvicse/react-utils`，但业务方实际安装的是 `@cvicse/react-components`，那通常要发：
   - `@cvicse/react-utils` patch
   - `@cvicse/react-components` patch
2. 如果修的是 `@cvicse/icons`，且业务方就是直接安装 `icons`，那只发 `icons` patch 即可。
3. 如果修的是模板仓库自身页面逻辑，不涉及组件库版本变化，那只维护模板对应版本线；不要顺手升级组件库。
4. 如果模板问题实际来自组件库，则先在组件库对应维护线补丁发版，再把模板依赖提升到这条维护线的新 patch。

一句话规则：

1. **看业务安装入口发包，不只看源码改动点发包。**
2. **看维护线发 patch，不从主线顺手带新版本。**

### 9.3 当前自动化边界

1. 当前 GitLab `release` job 仍负责内网校验、版本提升和发包
2. 外网 GitHub 当前同时承担 `verify.yml` 和 `release-github-packages.yml`
3. GitLab `release` job 现已补齐自动回推 release commit、自动创建 GitLab tag / Release
4. 因此当前自动化状态是：
   - 外网：GitHub Packages 自动 release
   - 内网：仍以手工触发 `release` job 为主，但 job 内已自动完成 version / publish / commit / tag / release
5. GitHub Packages 工作流当前应统一使用 `changesets/action` 稳定版 `v1.x`；`v2` 仍处于开发/预发布阶段，不应直接引用 `changesets/action@v2`
6. 当前外网自动化闭环分两段：
   - `changesets/action` 创建或更新版本 PR
   - 发布脚本基于 release commit 重新校验、发包、打 tag、创建 GitHub Release
7. 如果需要从 GitHub Actions 列表视角理解 PR / main / release PR / 模板同步的完整顺序，参考 [《GitHub Actions 发布流水线说明》](./GitHub-Actions-发布流水线说明.md)

### 9.4 为什么不做外网 npm 发布

当前不建议在外网继续推进 npm 发布自动化，原因有三点：

1. npm 官方文档当前仍要求私有包使用付费账号 / 组织
2. `@cvicse` 这个 scope 在外网 npm 已被占用，现有包名无法直接发布
3. 当前外网没有真实部署或分发需求，继续维护一条公网发布链路没有收益

因此当前推荐口径是：

1. GitHub 正式发布统一改为 GitHub Packages
2. GitLab + 内网 registry 仍然是 `@cvicse/*` 正式内网交付的权威链路
3. 如果未来真的需要外网 npmjs.org 分发，再单独评估：
   - 购买 npm 私有组织并改用新的外网 scope
   - 自建外网私有 registry

## 10. 自动化发版目标架构

### 10.1 设计目标

成熟组件库的发版不应停留在“手工跑脚本 + 手工打 tag + 手工写 release note”。本仓库的目标自动化架构应满足：

1. 版本提升动作可审阅，不在黑盒 job 里直接改版本号
2. tag 由流水线统一生成，避免本地 tag 漏打、错打、重打
3. release note 自动从 changeset / changelog / 提交范围中汇总
4. 内网 GitLab 与外网 GitHub 职责分离，不让两边同时成为同一条发布线的“主控”
5. 旧版本维护线可持续发 patch，不被主线 release 流程绑死

### 10.2 总体原则

1. GitLab 是内网稳定发布的权威入口
2. GitHub 承担外网协作、镜像展示、verify 和 GitHub Packages 发布
3. release 过程拆成“准备版本”和“正式发布”两段，而不是在一个 job 内把版本、tag、publish 全做完
4. changeset 仍然是版本意图的唯一来源，禁止绕开 changeset 直接改版本号
5. 模板独立仓库只承担业务交付入口，由源仓库自动同步，禁止长期双向开发
6. GitHub 外网链路必须遵守 `PR -> Verify -> merge main -> Verify(push main) -> Release -> Template Sync` 的顺序，不允许 release 和 template sync 在 verify 之前启动

### 10.3 推荐流水线分层

#### 10.3.1 Verify Lane

触发时机：

1. Merge Request
2. 默认分支每次提交
3. 维护分支每次提交

职责：

1. `pnpm gate:static`
2. `pnpm api:check`
3. `pnpm build`
4. `pnpm storybook:build`
5. `pnpm changeset:check`
6. `pnpm --filter @cvicse/react-components smoke:consumer`

说明：

1. 这条线只负责证明“代码可发”，不做版本提升、不做 tag、不做 publish
2. 当前仓库的 `verify` job 已基本覆盖这条职责
3. `push main` 的 Verify 成功结果，是外网 release workflow 的唯一自动触发条件

#### 10.3.2 Release Prepare Lane

触发时机：

1. 默认分支合并后自动触发
2. 或维护者手工触发 `release_prepare`

职责：

1. 检测默认分支上是否存在待消费 changeset
2. 执行 `pnpm changeset:version`
3. 生成版本提升后的 `package.json`、`CHANGELOG.md` 变更
4. 汇总一份本次批次的 release summary
5. 以机器人身份创建或更新 release 分支与 release MR

推荐产物：

1. release 分支：`release/main`、`release/maintenance-v1.4`
2. release MR 标题：`chore(release): version packages`
3. MR 描述包含：
   - 受影响包
   - 版本变化
   - breaking change 摘要
   - 对应迁移说明链接

为什么要这一层：

1. 版本号变化和 changelog 是“代码资产”，应该可 review、可 diff、可回滚
2. 把 `changeset version` 的结果放进 MR，比在 publish job 里临时改文件更可控

#### 10.3.3 Release Publish Lane

触发时机：

1. release MR 合并到受保护分支后自动触发
2. 或维护者手工批准受保护的 `release_publish` job

职责：

1. 基于“已经 version 好的 commit”重新跑 `pnpm release:check`
2. 解析本次发布批次的包和版本
3. 向目标 registry 发包
4. 创建 git tag
5. 创建 GitLab Release
6. 输出发布批次清单和可追溯产物
7. 若模板需要同步，必须等当前发布 job 成功后，才能进入模板同步 job

关键约束：

1. 这条线不再执行 `changeset version`
2. 只允许对已经 review 过的 release commit 发包
3. tag 创建成功但 publish 失败时，job 必须中止并给出回滚指引，不允许静默继续

### 10.4 推荐 tag 生成规则

#### 10.4.1 Canonical Tag

1. 如果本次批次包含 `@cvicse/react-components`，则以它的版本生成 canonical tag：`vX.Y.Z`
2. `vX.Y.Z` 是仓库主交付 tag，也是默认的 GitLab Release 锚点
3. 对外沟通和业务接入，默认只引用 canonical tag

#### 10.4.2 Package Tag

1. 除主包外，其它发布包使用带前缀 tag：
   - `react-style-base-vX.Y.Z`
   - `react-utils-vX.Y.Z`
   - `icons-vX.Y.Z`
   - `config-react-vX.Y.Z`
   - `template-react-vX.Y.Z`
2. 如果一次批次里主包未变，只变了辅助包，则该批次只创建对应 package tag，不强造 `vX.Y.Z`

#### 10.4.3 Maintenance Tag

1. 维护分支沿用相同命名规则，例如 `v1.4.4`、`template-react-v1.4.4`
2. 维护线只允许 patch tag，禁止在旧线做 minor / major

### 10.5 推荐 release note 生成规则

release note 不应手写起草，应由流水线自动生成基础内容，再允许维护者补充一句两句说明。

自动生成内容至少包括：

1. 发布日期与 commit SHA
2. 受影响包列表
3. 每个包的版本变化
4. changeset 摘要
5. Breaking Changes
6. Migration Notes
7. 产物校验信息，例如 pack/tarball 或 Storybook 构建产物链接

推荐结构：

```md
## Packages

- @cvicse/react-components: 0.3.0 -> 0.4.0
- @cvicse/react-utils: 0.1.1 -> 0.1.2

## Highlights

- 新增 xxx
- 修复 xxx

## Breaking Changes

- xxx

## Migration

- 参考 docs/xxx.md
```

### 10.6 GitLab 与 GitHub 的职责切分

#### 10.6.1 GitLab

作为内网权威发布入口，负责：

1. verify
2. release prepare MR
3. internal publish
4. git tag 创建
5. GitLab Release 生成

#### 10.6.2 GitHub

作为外网镜像和验证入口，负责：

1. 代码镜像
2. 外网 issue / PR 协作
3. 外网 verify
4. GitHub Packages 发包
5. GitHub tag / Release 创建
6. 模板独立仓库同步

强约束：

1. 内网 stable 发布不要由 GitHub Actions 触发
2. 同一条版本线不要让 GitLab 和 GitHub 同时各自生成一套 tag
3. GitHub 发布线默认使用 GitHub owner 对应 scope，不直接代表内网同名 `@cvicse/*` 包
4. 模板仓库同步不能与 GitHub Packages publish 并行跑，必须挂在同一 release workflow 的下游 job 上

### 10.7 推荐权限与凭据模型

至少需要以下机器人权限：

1. GitLab Bot Token
   - `write_repository`
   - `api`
   - 受保护分支 push 权限
   - 受保护 tag 创建权限
2. 内网 Nexus 发布凭据
   - `NPM_TOKEN` 或 `NPM_PUBLISH_USERNAME/NPM_PUBLISH_PASSWORD`
3. 可选 GitHub Token
   - `contents:write`
   - `metadata:read`
   - 如果要发公网 npm，再加 `packages:write` 或 npm 官方 token

保护策略建议：

1. 受保护分支：`main`、`maintenance/*`
2. 受保护 tag：`v*`、`*-v*`
3. 只有 release bot 和少数维护者可创建正式 release tag

### 10.8 维护分支自动化策略

维护分支也应接入与主线相同的 prepare/publish 两段式，但增加额外限制：

1. 只允许 patch 级别 changeset
2. 不允许合入来自 `main/develop` 的大规模版本漂移
3. release 分支命名区分主线与旧线，例如：
   - `release/main`
   - `release/maintenance-v1.4`
4. publish 成功后，自动在 release note 中标记：
   - `release line: maintenance/v1.4`
   - `change type: patch-only`

### 10.9 当前仓库推荐的落地顺序

#### Phase 1

先做 release prepare 自动化：

1. 自动跑 `changeset version`
2. 自动生成 release MR
3. 仍然保留人工触发 publish

收益：

1. 版本提升资产进入代码 review
2. 先解决“版本号和 changelog 不可审阅”的问题

#### Phase 2

再做 publish 自动化：

1. release MR 合并后自动发包
2. 自动打 tag
3. 自动创建 GitLab Release

收益：

1. 去掉人工补 tag
2. 去掉人工汇总 release note

#### Phase 3

最后补齐维护线和外网镜像：

1. `maintenance/*` patch-only 自动化
2. 可选 GitHub Release 镜像
3. 可选 public npm 发布通道

### 10.10 不推荐的做法

1. 在维护者本机执行 `changeset version`、`publish`、`git tag` 三连后再手工推送
2. 在一个黑盒 release job 里既改版本号又直接 publish，却不把 version 结果提交回仓库
3. 允许任何开发者创建正式 release tag
4. 用两个平台分别独立发布同一个版本号
5. 旧版本修复时直接把 `main/develop` 合进维护分支

## 11. 目标态流程图

```mermaid
flowchart TD
    A["开发者提交 MR"] --> B["Verify Lane"]
    B --> C{"门禁通过?"}
    C -- "否" --> D["修复代码 / 补 changeset"]
    D --> A
    C -- "是" --> E["合并到 main 或 maintenance/*"]
    E --> F["Release Prepare Lane"]
    F --> G["生成 version 结果"]
    G --> H["创建或更新 release MR"]
    H --> I{"release MR 审核通过?"}
    I -- "否" --> J["继续补充说明或调整版本"]
    J --> H
    I -- "是" --> K["合并 release MR"]
    K --> L["Release Publish Lane"]
    L --> M["重新执行 release:check"]
    M --> N["发布到目标 registry"]
    N --> O["创建 canonical tag / package tag"]
    O --> P["生成 GitLab Release"]
    P --> Q["可选：同步 GitHub Release"]
```
