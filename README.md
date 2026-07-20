# @cvicse React Components

`@cvicse` React 组件库 Monorepo，面向企业级中后台场景，强调“原子优先、组合复用、可发布治理”。

## 1. 快速开始

```bash
pnpm bootstrap:public
pnpm storybook
```

如果当前在内网 Nexus 环境，改用：

```bash
pnpm bootstrap:internal
pnpm storybook
```

常用命令：

1. `pnpm bootstrap:public`：外网安装依赖，不改仓库 `.npmrc`
2. `pnpm bootstrap:internal`：内网安装依赖，显式带上 Nexus 环境变量
3. `pnpm storybook`：启动组件调试环境
4. `pnpm --filter @cvicse/react-components smoke:consumer`：验证发布态消费链路
5. `pnpm gate:static`：`lint + typecheck + test`
6. `pnpm release:check`：发版前全链路检查
7. `pnpm release`：`check + version + publish`（内网受控发布）
8. CI 基础镜像维护：`docker/ci/README.md`

## 1.1 GitHub Actions 外网协作

仓库当前保留两条外网 GitHub Actions：

1. [verify.yml](/Users/imac/Documents/code/react-components/.github/workflows/verify.yml)
   - 用于 `pull_request` 和 `push main`
   - 验证 `lint / typecheck / test / api:check / build / storybook / smoke`
2. [release-github-packages.yml](/Users/imac/Documents/code/react-components/.github/workflows/release-github-packages.yml)
   - 用于 `main` 分支或手工触发
   - 通过 Changesets 自动创建版本 PR，并在合并后发布到 GitHub Packages
   - 自定义 tag / release 规则：`react-components -> vX.Y.Z`，其他发布包 -> `{pkg}-vX.Y.Z`

因此外网仓库的职责只保留为：

1. 镜像代码
2. 跑 verify
3. 维护 GitHub Packages 发布线

外网正式发布不走 npmjs.org，而走 GitHub Packages。原因：

1. `@cvicse` 在公网 npm 已不可用，无法原样发到 npmjs.org
2. GitHub Packages 支持私有 npm 包和仓库级协作
3. 可以先在外网把 release / tag / package 流程跑通，再平移到本地 GitLab 和内网

注意：

1. GitHub Packages 只支持 scoped npm 包，scope 需要映射到 GitHub 用户或组织命名空间
2. 当前仓库默认按 GitHub owner 生成外网发布包名，例如 owner 为 `gjxwxt` 时，外网发布结果会是 `@gjxwxt/react-components`
3. 如果未来要改成其它 GitHub 组织 scope，需要同时配置 `GITHUB_PACKAGES_SCOPE`、`GITHUB_PACKAGES_REPOSITORY_URL`，并提供有 `write:packages` 权限的 `GITHUB_PACKAGES_TOKEN`

## 2. 业务接入最佳实践

1. 明确安装并引入基础样式：
   - 依赖：`@cvicse/react-components`、`@cvicse/react-style-base`
   - 入口：`import '@cvicse/react-style-base/index.css'`
2. 在应用根节点统一包裹 `ProConfigProvider`，不要把全局配置散落到页面里。
3. 重能力优先子路径引入：
   - `@cvicse/react-components/charts`
   - `@cvicse/react-components/pro-echarts`
4. 复合组件开发优先复用组件库原子层，避免在业务里重复封装基础控件。
5. 推荐 bundler 项目接入（Vite、Webpack）；若是 Node 直跑 / SSR 直载 / 严格 CJS，请单独做解析链路验证。

内网发布、试点接入与回写细节见：

1. `docs/内网发布与接入指南.md`
2. `docs/React16-Umi-antd5-试点接入专项任务清单.md`
3. `docs/试点问题回写机制.md`
4. `docs/GitLab-CI-Nexus-发布流程图与操作手册.md`

## 3. 文档地图（精简版）

### 3.1 全局规则

1. `docs/rules.md`：项目级 AI 规则与执行约束（全局入口）

### 3.2 试点与接入主线

1. `docs/内网发布与接入指南.md`
2. `docs/React16-Umi-antd5-试点接入专项任务清单.md`
3. `docs/试点问题回写机制.md`
4. `docs/template/试点问题回写台账模板.md`
5. `docs/组件库负责人30-60-90天路线图.md`
6. `docs/业务方接入视角组件库评估与迭代方向.md`

### 3.3 决策类文档

1. `docs/组件资产总表.md`
2. `docs/图标资源架构与决策.md`
3. `docs/组件库样式架构决策.md`
4. `docs/组件库维护指南.md`

### 3.4 工程规范与流程

1. `docs/development-guidelines.md`
2. `docs/storybook-rules.md`
3. `docs/scripts-guide.md`
4. `docs/quality-gates.md`
5. `docs/release-strategy.md`
6. `docs/api-compatibility-boundaries.md`

### 3.5 页面模板

1. `docs/enterprise-page-template-index.md`
2. `docs/template/search-form-pro-table-template.md`
3. `docs/template/tree-filter-pro-table-template.md`
4. `docs/template/pro-form-pro-dialog-template.md`
5. `docs/template/page-detail-edit-template.md`
6. `docs/template/navigation-layout-template.md`
7. `docs/template/试点问题回写台账模板.md`

## 4. 文档维护约定

1. `docs/rules.md` 是项目级全局规则入口，新增规范前先更新该文档。
2. 同类内容优先更新现有文档，不新增平行“总览 / 清单 / 架构说明”。
3. 决策结论优先沉淀在“决策类文档”，操作细节放在“工程规范与流程”。
