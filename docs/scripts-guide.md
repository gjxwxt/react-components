# 脚本命令说明

更新时间：2026-07-22

说明：`package.json` 不能写注释，本文件用于统一维护脚本用途与使用场景。

当前仓库不再维护 `demo-react` 独立演示应用；组件调试统一走 Storybook，发布态接入验证统一走 `smoke:consumer` 或业务模板。

## 1. 根目录脚本（`/package.json`）

### 1.1 日常开发

| 命令                      | 用途                    | 备注                                               |
| ------------------------- | ----------------------- | -------------------------------------------------- |
| `pnpm bootstrap:public`   | 外网安装依赖            | 用环境变量覆盖 install registry，不改仓库 `.npmrc` |
| `pnpm bootstrap:internal` | 内网安装依赖            | 显式走 Nexus install/publish registry              |
| `pnpm dev`                | 启动 Storybook 开发环境 | 等价于 `pnpm storybook`                            |
| `pnpm storybook`          | 启动组件库 Storybook    | 实际转发到 `@cvicse/react-components`              |
| `pnpm gen:component`      | 生成组件模板            | 转发到组件包脚本                                   |

### 1.2 构建与清理

| 命令                   | 用途                         | 备注                 |
| ---------------------- | ---------------------------- | -------------------- |
| `pnpm build`           | 全仓构建                     | 递归执行各包 `build` |
| `pnpm storybook:build` | 构建 Storybook 静态站点      | 用于文档部署         |
| `pnpm clean`           | 清理 `dist/storybook-static` | 递归执行             |

### 1.3 质量门禁

| 命令                    | 用途              | 备注                                                                                        |
| ----------------------- | ----------------- | ------------------------------------------------------------------------------------------- |
| `pnpm lint`             | 全仓 lint         | 递归执行                                                                                    |
| `pnpm typecheck`        | 全仓类型检查      | 递归执行                                                                                    |
| `pnpm test`             | 全仓测试          | 递归执行                                                                                    |
| `pnpm test:ci:coverage` | CI 覆盖率产物入口 | `react-utils` 产出单份报告，`react-components` 产出分批 coverage 子目录并合并根 `lcov.info` |
| `pnpm gate:static`      | 静态门禁总入口    | `lint + typecheck + test`                                                                   |
| `pnpm check`            | 门禁别名          | 当前指向 `gate:static`                                                                      |
| `pnpm ci`               | CI 入口           | `gate:static + build`                                                                       |

### 1.4 发布与版本

| 命令                          | 用途                            | 备注                                                                     |
| ----------------------------- | ------------------------------- | ------------------------------------------------------------------------ |
| `pnpm changeset`              | 生成 changeset                  | 记录版本变更意图                                                         |
| `pnpm changeset:version`      | 版本提升 + changelog 生成       | 发布前执行                                                               |
| `pnpm changeset:publish`      | 直接执行 Changesets 发包        | 仅建议在已确认 registry 后使用                                           |
| `pnpm pack:all`               | 一次打出 5 个发布包 tarball     | 输出到仓库根 `.pack-artifacts/`                                          |
| `pnpm release:publish`        | 受保护发包入口                  | 会阻止发到常见公网 registry / 镜像源                                     |
| `pnpm release:publish:github` | GitHub Packages 发包入口        | 源码包名不改，发布时按外网 scope 重写，并将 `workspace:*` 改写为真实版本 |
| `pnpm release:check:github`   | 外网发布前检查                  | 当前为 `gate:static:packages + api:check + build:packages`               |
| `pnpm template:export`        | 导出模板独立仓库 staging        | 默认输出到仓库根 `.template-export/`，默认 target 为 `github`            |
| `pnpm template:export:github` | 按 GitHub Packages 语义导出模板 | 会把 workspace 依赖改写为外网 scope + 真实版本                           |
| `pnpm template:export:gitlab` | 按 GitLab / Nexus 语义导出模板  | 会把 workspace 依赖改写为 `@cvicse/*` 真实版本，并生成内网安装说明       |
| `pnpm publish:internal`       | 内网发布别名                    | 当前等价于 `pnpm release:publish`                                        |
| `pnpm release`                | 一键发布流程                    | 当前为 `check + version + publish`                                       |
| `pnpm release:github`         | 外网一键发布流程                | 当前为 `check:github + publish:github`                                   |

### 1.5 API 兼容与集成验证

| 命令                                                    | 用途          | 备注                                 |
| ------------------------------------------------------- | ------------- | ------------------------------------ |
| `pnpm api:baseline`                                     | 生成 API 基线 | 转发到 `@cvicse/react-components`    |
| `pnpm api:check`                                        | API 兼容检查  | 用于门禁与回归                       |
| `pnpm --filter @cvicse/react-components smoke:consumer` | 消费链路冒烟  | 构建后验证 `dist-cjs` 消费与产物语法 |

## 2. 组件包脚本（`/packages/components/package.json`）

### 2.1 开发与构建

| 命令                                                     | 用途                | 备注                |
| -------------------------------------------------------- | ------------------- | ------------------- |
| `pnpm --filter @cvicse/react-components build`           | 构建组件包          | 先构建 utils 再 tsc |
| `pnpm --filter @cvicse/react-components storybook`       | 启动 Storybook      | 组件维度调试        |
| `pnpm --filter @cvicse/react-components start`           | Storybook 启动别名  | 等价于 `storybook`  |
| `pnpm --filter @cvicse/react-components build-storybook` | 组件 Storybook 打包 | 文档部署用          |

### 2.2 质量检查

| 命令                                                     | 用途                    | 备注                                                                                                        |
| -------------------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| `pnpm --filter @cvicse/react-components lint`            | 组件源码与 stories lint |                                                                                                             |
| `pnpm --filter @cvicse/react-components typecheck`       | 组件包类型检查          |                                                                                                             |
| `pnpm --filter @cvicse/react-components test`            | 组件包单测              | vitest + jsdom，仅跑 `src`                                                                                  |
| `pnpm --filter @cvicse/react-components test:coverage`   | 组件包覆盖率测试        | 输出 `coverage/<slice>/junit.xml`、`coverage/<slice>/cobertura-coverage.xml`，并合并根 `coverage/lcov.info` |
| `pnpm --filter @cvicse/react-components smoke:artifacts` | 发布产物语法冒烟        | 检查 `dist/dist-cjs` 产物不回退到过新语法                                                                   |
| `pnpm --filter @cvicse/react-components smoke:consumer`  | 消费链路冒烟            | 构建后验证 `dist-cjs` 消费与产物语法                                                                        |

### 2.3 API 兼容检查

| 命令                                                   | 用途               | 备注                             |
| ------------------------------------------------------ | ------------------ | -------------------------------- |
| `pnpm --filter @cvicse/react-components api:extractor` | 运行 API Extractor | 生成/检查 api 报告               |
| `pnpm --filter @cvicse/react-components api:baseline`  | 生成 API 基线      | 含 whitelist 检查                |
| `pnpm --filter @cvicse/react-components api:check`     | API 兼容检查       | 含 build + extractor + whitelist |

### 2.4 组件脚手架

| 命令                                                          | 用途         | 备注                                                                                                        |
| ------------------------------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------- |
| `pnpm --filter @cvicse/react-components gen:component <Name>` | 生成组件模板 | 默认生成 `component/style/test/story/index` 五件套，支持 `--kind atomic`、`--kind composite` 和 `--dry-run` |

补充约定：

1. 组件名按传入值保留，不自动追加 `Pro` 前缀。
2. `--kind atomic` 生成无跨组件依赖的基础壳层模板；`--kind composite` 生成带 `header / extra / body` 扩展位的组合模板。
3. 生成的 Story 默认使用 `待分类/组件名` 作为占位标题，提交前需改成真实分类。

## 3. 推荐使用顺序

1. 外网开发前：`pnpm bootstrap:public`
2. 内网开发前：`pnpm bootstrap:internal`
3. 日常开发：`pnpm storybook`
4. 提交前最小检查：`pnpm gate:static`
5. 试点接入前回归：`pnpm --filter @cvicse/react-components smoke:consumer`
6. 发布前检查：`pnpm api:check` + `pnpm --filter @cvicse/react-components smoke:consumer`
7. 外网 GitHub Packages 发布：`pnpm release:github`
8. 内网发布：`pnpm release`

## 4. GitHub Actions

### 4.1 `verify.yml`

路径：`.github/workflows/verify.yml`

职责：

1. 外网 `pull_request` 和 `push main` 基础门禁
2. 覆盖 `lint / typecheck / test / api:check / build / storybook / smoke`
3. 普通 PR 保留 `changeset:check`
4. 外网基础门禁入口，不负责正式发包
5. 额外执行模板导出 dry-run，保证 `apps/template-react` 可以整理成独立仓库形态
6. `push main` 成功后的 Verify run 同时作为外网 release 链路的唯一上游入口

### 4.3 GitLab release 闭环脚本

当前 GitLab `release` job 依赖以下脚本：

1. `node ./scripts/write-ci-npmrc.mjs <install|publish> <output-path> [public|internal]`
   - 为当前 job 生成临时 npmrc
   - 凭据只写到 job 工作目录，不再写 runner 用户 `~/.npmrc`
2. `node ./scripts/resolve-release-plan.mjs --output <path>`
   - 在 `pnpm release:version` 之后生成本次发版计划
   - 明确受影响包、版本变化和 tag 名称
3. `node ./scripts/finalize-gitlab-release.mjs --plan-file <path>`
   - 在 `pnpm release:publish` 成功后执行
   - 自动提交 release commit、推送分支与 tag、创建或更新 GitLab Release
4. `node ./scripts/template/export-template-repo.mjs --target gitlab ...`
   - 供 `verify_template_export` 与 `sync_template_repo` 复用
   - 导出内网独立模板仓库 staging，改写 README / `.npmrc.example` / workspace 依赖
5. `node ./scripts/template/sync-template-repo.mjs --source <dir> --repo-url <url> ...`
   - 将导出的模板 staging 推送到独立模板仓库
   - 同时兼容 SSH 与 HTTPS token 两种认证方式

### 4.2 `release-github-packages.yml`

路径：`.github/workflows/release-github-packages.yml`

职责：

1. 基于 Changesets 自动创建版本 PR
2. 只在 `Verify` 针对 `push main` 成功后，或手工触发时进入正式 release 链路
3. 如果当前 `main` commit 仍带未消费 changeset，则只创建或更新 release PR，不做 publish
4. `changesets/action` 不再直接 publish；正式 publish 由仓库脚本执行
5. 当前 push 含真实版本号变更时会正常发布；如果历史 release commit 已经落到 `main`，但当次发包或打 tag 失败，工作流也会按缺失 canonical tag 的版本自动补发
6. 发布完成后，同一 workflow 内的下游 job 才会同步模板仓库，避免和 release 并行
7. 自动创建 GitHub tag / Release
8. 默认按 GitHub owner scope 重写外网包名
9. 如果发布到其它 GitHub 组织 scope，需要额外配置 `PACKAGES_SCOPE`、`PACKAGES_REPOSITORY_URL`、`GITHUB_PACKAGES_TOKEN`
10. tag 规则固定为：

- `react-components` -> `vX.Y.Z`
- 其他发布包 -> `{pkg}-vX.Y.Z`

下游模板同步职责：

1. 当 `main` 上存在模板源码、模板导出脚本或模板依赖版本变更时，release workflow 的第二个 job 才会导出 `apps/template-react`
2. 将模板的 workspace 依赖改写为 GitHub Packages 真实依赖版本
3. 通过 deploy key 推送到独立模板仓库 `gjxwxt/template-react-starter`

依赖配置：

1. Secret：`TEMPLATE_REPO_SYNC_SSH_KEY`
2. Variables：
   - `TEMPLATE_REPO_OWNER`
   - `TEMPLATE_REPO_NAME`
   - `TEMPLATE_REPO_BRANCH`
   - `PACKAGES_SCOPE`

补充阅读：

1. 如果需要结合 GitHub Actions 页面理解整条触发链路，参考 [《GitHub Actions 发布流水线说明》](./GitHub-Actions-发布流水线说明.md)

## 5. GitLab 模板同步

当前 `.gitlab-ci.yml` 已补齐内网模板独立仓库的基础 job，但默认保持手工触发优先。

### 5.1 `verify_template_export`

职责：

1. 在 GitLab `MR / develop / 默认分支` 上执行模板导出 dry-run
2. 提前验证 `apps/template-react` 能否整理成独立仓库形态
3. 提前暴露 README 改写、依赖改写、`.npmrc.example` 生成问题

关键变量：

1. `TEMPLATE_EXPORT_TARGET`：默认 `gitlab`
2. `TEMPLATE_PACKAGES_SCOPE`：默认 `cvicse`
3. `TEMPLATE_REPO_PATH`：默认回退到 `${CI_PROJECT_NAMESPACE}/template-react-starter`
4. `TEMPLATE_REPO_WEB_URL`：可选，用于导出 README 中的仓库链接

### 5.2 `sync_template_repo`

职责：

1. 在默认分支上手工触发模板独立仓库同步
2. 先导出 GitLab 版模板 staging，再推送到目标仓库
3. 作为内网模板仓库联调的第一版底座，不与 `release` 自动强绑定

关键变量：

1. `TEMPLATE_SYNC_ENABLED=true`
2. `TEMPLATE_REPO_URL`
3. `TEMPLATE_REPO_BRANCH`
4. 认证二选一：
   - `TEMPLATE_REPO_SYNC_SSH_KEY`
   - `TEMPLATE_REPO_SYNC_USERNAME` + `TEMPLATE_REPO_SYNC_TOKEN`
