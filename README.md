# @cvicse React Components

`@cvicse` React 组件库 Monorepo，面向企业级中后台场景，强调“原子优先、组合复用、可发布治理”。

## 1. 快速开始

```bash
pnpm install
pnpm storybook
```

常用命令：

1. `pnpm demo:dev`：启动 demo（Vite）
2. `pnpm gate:static`：`lint + typecheck + test`
3. `pnpm release:check`：发版前全链路检查
4. `pnpm release`：`check + version + publish`（会阻止误发公网 registry）
5. CI 基础镜像维护：`docker/ci/README.md`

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
