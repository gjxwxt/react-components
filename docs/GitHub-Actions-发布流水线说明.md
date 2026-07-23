# GitHub Actions 发布流水线说明

更新时间：2026-07-21

## 1. 总览

下图是当前仓库外网 GitHub Actions 发布链路的可视化说明：

![React Components 发布流水线](./assets/github-actions-release-pipeline.png)

这张图对应当前两条核心 workflow：

1. `Verify`
2. `Release GitHub Packages`

目标是把下面这条规则讲清楚：

1. PR 只做校验
2. `main` 上的最终结果还要再校验一次
3. 只有 `main` 校验成功后才进入 release
4. 如果还有待消费的 changeset，先自动创建 release PR
5. release PR 合并后，下一轮 `main` release 才会真正发包、打 tag、创建 GitHub Release，并按条件同步模板仓库

## 2. 对应的 Workflow

| Workflow                | 文件                                            | 触发时机                                                   | 主要职责                                      |
| ----------------------- | ----------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| Verify                  | `.github/workflows/verify.yml`                  | `pull_request -> main/develop`、`push -> main`             | 合并门禁与主线校验                            |
| Release GitHub Packages | `.github/workflows/release-github-packages.yml` | `Verify` 完成后的 `workflow_run`、手工 `workflow_dispatch` | 创建 release PR、发包、打 tag、同步模板仓库   |
| Sync Template Preview   | `.github/workflows/sync-template-preview.yml`   | 手工 `workflow_dispatch`                                   | 不走正式 release，直接同步指定 ref 的模板仓库 |
| Deploy Storybook Pages  | `.github/workflows/release-github-packages.yml` | `Release` 真正完成包发布（`release_ready=true`）时下游触发 | 部署 Storybook 静态站点到 GitHub Pages        |

## 3. 主链路说明

### 3.1 开发 PR

开发分支提交代码后，向 `main` 或 `develop` 发起 PR。

这时会触发 `Verify`，主要执行：

1. `pnpm bootstrap:public`
2. `pnpm lint`
3. `pnpm typecheck`
4. `pnpm test`
5. `pnpm api:check`
6. `pnpm build`
7. 模板导出 dry-run
8. `pnpm storybook:build`
9. `pnpm changeset:check`
10. consumer smoke

这一轮的定位是“合并门禁”，不做正式发布。

### 3.2 合入 Main

PR 合并到 `main` 之后，会再次触发 `Verify`。

这一轮不是重复劳动，而是专门验证“真正落到 `main` 上的最终结果”。只有这轮成功，后面的 release workflow 才有资格进入正式执行。

### 3.3 Release GitHub Packages

`Release GitHub Packages` 只会在下面两种情况下真正执行 release job：

1. `Verify` 成功，且该次 Verify 来自 `push main`
2. 手工触发 `workflow_dispatch`

进入 release job 后，分两种情况：

#### 情况 A：当前 commit 还有 changeset

只创建或更新 release PR，不直接发包。

典型产物：

1. 分支：`changeset-release/main`
2. 提交：`chore(release): version packages`
3. 自动生成版本号与 changelog 变更

#### 情况 B：当前 commit 没有待消费 changeset

进入正式发布链路：

1. `pnpm release:check:github`
2. `pnpm release:publish:github`
3. 创建 Git tag
4. 创建 GitHub Release
5. 如果模板源码或模板依赖发生变化，再进入模板同步 job

### 3.4 Template Sync

模板同步不是每次 release 都会跑，它需要同时满足：

1. release job 已经执行完成
2. 当前提交里存在模板源码、模板导出脚本或模板依赖版本变化
3. 配置了 `TEMPLATE_REPO_SYNC_SSH_KEY`

满足条件后，workflow 会：

1. 导出 `apps/template-react`
2. 把 workspace 依赖改写成真实的 GitHub Packages 依赖版本
3. 推送到独立模板仓库 `gjxwxt/template-react-starter`

### 3.5 Storybook Pages 部署

`Deploy Storybook Pages` 作为 `Release GitHub Packages` workflow 内的下游 job 存在，其触发条件为 `release_ready == 'true'`（即只有当有待发布的 changeset 并成功完成了正式 Release 包发布时才会执行）。在仅创建/更新 release PR 或仅修改模板源码（未发版）时均不会触发部署。

它的执行逻辑为：

1. 先检查主仓是否已启用 GitHub Pages
2. 如果仓库已启用 Pages，则构建主仓 Storybook 静态资源，并注入 Pages 专属 `STORYBOOK_BASE_PATH`
3. 如果仓库尚未启用 Pages，但配置了 `GITHUB_PAGES_TOKEN` 或具备仓库写权限的 `GITHUB_PACKAGES_TOKEN`，workflow 会尝试自动启用后再部署
4. 如果仓库尚未启用 Pages，且也没有可用于启用的 token，job 会给出 warning 并跳过部署，不会把整个 release 打红

### 3.6 独立模板仓库 Pages 部署

独立模板仓库由 `sync-template-repo` 更新后，会自动触发其内部由主仓导出的 `.github/workflows/deploy-pages.yml`。

它的执行逻辑为：

1. 先检查独立模板仓库是否已启用 GitHub Pages
2. 模板仓库安装依赖时使用主仓 release 后发布到 GitHub Packages 的真实版本号依赖，不再依赖 monorepo 的 `workspace:*`
3. 如果模板仓库自己的 `GITHUB_TOKEN` 无法读取主仓发布的私有包，需要在模板仓库配置 `GITHUB_PACKAGES_TOKEN`（`read:packages`，必要时带 `repo`）作为安装凭证
4. 如果仓库已启用 Pages，则运行 `pnpm build:pages` 构建模板预览产物，并自动复制 `dist/index.html` 为 `dist/404.html` 兼容 SPA 刷新
5. 由于导出的独立模板仓库默认不提交 `pnpm-lock.yaml`，其 Pages workflow 不启用 `setup-node` 的 pnpm cache，避免因为缺少 lockfile 在安装前直接失败
6. 注入 `VITE_PUBLIC_BASE_PATH` 环境变量解决 GitHub Pages 项目站点的子路径加载问题
7. 部署产物至独立模板仓库的 GitHub Pages 站点
8. 如果仓库尚未启用 Pages，且没有配置 `GITHUB_PAGES_TOKEN` 或具备仓库写权限的 `GITHUB_PACKAGES_TOKEN`，job 会给出 warning 并跳过部署，避免同步成功但预览部署把 workflow 打红

### 3.7 手动同步模板预览

`Sync Template Preview` 用来解决“只是想验证 template 独立仓库和它自己的 Pages/安装链路，不想每次都走一次正式 release”的问题。

它的执行逻辑为：

1. 通过 `workflow_dispatch` 指定任意 monorepo ref（分支、tag 或 SHA）
2. 直接导出该 ref 下的 `apps/template-react`
3. 使用和正式 release 相同的导出逻辑改写 workspace 依赖
4. 推送到独立模板仓库指定分支
5. 由模板仓库自己的 `push main` workflow 自动继续执行 Pages 部署

适用场景：

1. 只改了模板页面、模板导出脚本或模板仓库 workflow，想快速验证独立模板仓库链路
2. 不想为了测一次模板仓库 Pages 就额外发一个正式版本
3. 想验证 `Settings -> Pages`、`.npmrc.example`、模板仓库安装权限是否已经配齐

补充说明：

1. 这条链路不会发布新的组件库 npm 包
2. 如果模板代码依赖的是“当前分支里尚未正式发布的新组件能力”，独立模板仓库仍然装不到，因为它消费的是已发布包版本
3. 这种情况下应该先正式 release 组件包，再走模板同步
4. 本地也可以直接执行 `pnpm template:sync:github`，它会导出当前工作区并同步到默认模板仓库；如果只想先看差异不真正推送，可以运行 `node scripts/template/manual-sync-template-repo.mjs --target github --dry-run`

## 4. 为什么 Actions 列表里会出现多条记录

这是当前设计的正常结果，不是重复跑错了。

常见情况如下：

### 4.1 普通功能提交

例如：

1. `fix(ci): ...`
2. `feat(template): ...`

如果它们出现在 PR 上，看到的是一条 `Verify` 记录。作用是判断该 PR 能不能合。

### 4.2 合并到 Main 后的记录

例如：

1. `Merge pull request #10 from ...`

这条通常也是 `Verify`，但它验证的是 `main` 上的最终合并结果。

### 4.3 灰色的 `Release GitHub Packages`

这种通常表示 workflow 被触发了，但 job 被条件挡住了。

最典型的原因是：

1. 它来自 PR 上的 `Verify`
2. 不是 `push main`
3. 因此不允许进入正式 release

所以看到一条很快结束的灰色 run 是正常的。

### 4.4 绿色的 `Release GitHub Packages`

这表示 release job 真的执行了。

但“真的执行”不等于“已经发包”。它可能只是做了下面其中一种事：

1. 创建 release PR
2. 进入正式发包
3. 创建 tag 与 GitHub Release
4. 同步模板仓库

具体是哪一种，要结合当次日志里 `changesets`、`release_plan`、`release_gate` 这几个 step 看。

### 4.5 `chore(release): version packages`

这是自动生成的 release PR 提交，不是人工业务提交。

它的作用是：

1. 固化版本变更
2. 让版本提升本身也走一次 PR 审阅和 Verify
3. 等这条 release PR 合并后，再进入真正的稳定发布

## 5. 一条完整稳定发布链路

从开发到最终发布，顺序应该理解成：

1. 开发分支提交代码
2. 发起 PR
3. PR 跑 `Verify`
4. PR 合并到 `main`
5. `main` 跑 `Verify`
6. `Release GitHub Packages` 被触发
7. 如果有 changeset，则自动创建 release PR
8. release PR 再跑 `Verify`
9. release PR 合并到 `main`
10. 下一轮 `main` release 正式发包、打 tag、创建 GitHub Release，并按条件同步模板仓库

## 6. 读 Actions 列表时的快速判断方法

如果后面再看 GitHub Actions 列表，可以按下面的方法快速识别当前进度：

1. 看到普通提交名 + `Verify`：说明还在 PR 校验阶段
2. 看到 `Merge pull request #...` + `Verify`：说明已经到 `main` 校验阶段
3. 看到灰色 `Release GitHub Packages`：说明 release workflow 被触发，但未满足正式执行条件
4. 看到绿色 `Release GitHub Packages`：说明 release 逻辑已经开始实际运行
5. 看到 `chore(release): version packages`：说明当前是自动生成的 release PR 阶段

## 7. 当前规则总结

当前仓库外网 GitHub 发布链路的核心规则可以压缩成一句话：

1. `PR -> Verify -> merge main -> Verify(push main) -> Release -> release PR / publish -> template sync`

也就是说：

1. PR 不发包
2. PR 不打 tag
3. PR 不同步模板仓库
4. 只有 `main` 上的校验成功后，才开始进入 release 语义
