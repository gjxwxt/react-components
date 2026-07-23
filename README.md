# @cvicse React Components

面向企业级中后台场景的 React 组件库 Monorepo，覆盖组件资产、页面模板、发布治理和接入规范，目标是让业务团队拿到后能直接搭后台、做模板、走发布，而不是从零拼装基础能力。

## 核心特性

1. 组件与模板一体化：不仅提供基础组件，还沉淀企业页面模板、布局骨架和接入文档。
2. 企业级发布治理：内网 Nexus 与外网 GitHub Packages 双通道，版本、tag、release 统一走 Changesets。
3. React 16 + antd 5 基线：适配存量中后台场景，降低业务接入改造成本。
4. 质量门禁可落地：`lint / typecheck / test / api:check / build / storybook / smoke` 已进入流水线。

## 包结构

| 包名                       | 作用             | 典型使用场景                                |
| -------------------------- | ---------------- | ------------------------------------------- |
| `@cvicse/react-components` | 主组件库         | 表单、表格、导航、弹窗、页面组合能力        |
| `@cvicse/react-style-base` | 基础样式与 token | 全局样式入口、尺寸 token、adaptive-rem 预设 |
| `@cvicse/icons`            | 图标包           | 组件内部图标与业务统一图标资源              |
| `@cvicse/react-utils`      | 公共工具         | 跨组件复用的运行时与工具方法                |
| `@cvicse/config-react`     | 共享配置         | Storybook / Vite / alias 配置沉淀           |

## 在线展示与预览

- **组件库 Storybook 展示**：主仓在 `Release GitHub Packages` 成功后由 `Deploy Storybook Pages` 自动部署到 GitHub Pages。
- **模板预览站点**：由独立模板仓库同步代码后自动在独立仓库的 GitHub Pages 上完成部署。

## 快速开始

### 外网开发

```bash
pnpm bootstrap:public
pnpm storybook
```

### 内网开发

```bash
pnpm bootstrap:internal
pnpm storybook
```

### 业务接入最小示例

```tsx
import '@cvicse/react-style-base/index.css';

import { ProConfigProvider, ProTable } from '@cvicse/react-components';

export function DemoPage() {
  return (
    <ProConfigProvider>
      <ProTable columns={[]} dataSource={[]} />
    </ProConfigProvider>
  );
}
```

## 安装与分发说明

当前仓库有两条发布线：

1. 内网正式交付：发布到 Nexus，包名保持 `@cvicse/*`
2. 外网协作镜像：发布到 GitHub Packages，包名映射为 `@<github-owner>/*`

这意味着：

1. 你在 npmjs.org 上看不到 `@cvicse/react-components`，因为当前外网正式发布目标不是 npmjs.org
2. GitHub 上的 Release 页面能看到 `Source code (zip/tar.gz)`，那是 GitHub 自动生成的源码归档，不是 npm 包产物
3. 真正的外网 npm 制品目前在 GitHub Packages，不在 npm 官网 registry
4. 外网消费 GitHub Packages 时，需要额外提供具备 `read:packages` 权限的 token

## 外网 GitHub Actions 职责

### `verify.yml`

1. 触发时机：`pull_request`、`push main`
2. 职责：验证 `lint / typecheck / test / api:check / build / storybook / smoke`

### `release-github-packages.yml`

1. 触发时机：`push main`、`workflow_dispatch`
2. 职责：创建 release PR、发布 GitHub Packages、补齐 tag / GitHub Release
3. tag 规则：
   - `react-components` -> `vX.Y.Z`
   - 其他发布包 -> `{pkg}-vX.Y.Z`

## 常用命令

1. `pnpm bootstrap:public`：外网安装依赖，不改仓库 `.npmrc`
2. `pnpm bootstrap:internal`：内网安装依赖，显式切到 Nexus
3. `pnpm storybook`：启动组件调试环境
4. `pnpm --filter @cvicse/react-components smoke:consumer`：验证发布态消费链路
5. `pnpm gate:static`：执行 `lint + typecheck + test`
6. `pnpm release:check`：发布前全链路检查
7. `pnpm release`：内网受控发布入口
8. `pnpm release:publish:github`：外网 GitHub Packages 发包入口

## 接入建议

1. 统一引入 `@cvicse/react-style-base/index.css`，不要让业务侧自己拼基础样式。
2. 应用根节点统一包裹 `ProConfigProvider`，不要把全局配置散落到页面层。
3. 图表能力优先走子路径导入：
   - `@cvicse/react-components/charts`
   - `@cvicse/react-components/pro-echarts`
4. 复合组件开发优先复用组件库原子层，不要在业务里重新造基础控件。
5. Node 直跑、SSR 直载、严格 CJS 项目接入前，先跑 `smoke:consumer` 验证消费链路。

## 文档入口

1. `docs/内网发布与接入指南.md`：内网发布、接入与配置口径
2. `docs/release-strategy.md`：版本、tag、release、维护分支策略
3. `docs/scripts-guide.md`：脚本职责与执行入口
4. `docs/quality-gates.md`：质量门禁矩阵
5. `docs/enterprise-page-template-index.md`：企业页面模板索引
6. `docs/React16-Umi-antd5-试点接入专项任务清单.md`：业务试点接入主线

## FAQ

### 为什么 GitHub Release 页面只有 source zip / tar.gz？

因为那是 GitHub 自动生成的源码归档，默认每个 release 都会有，不代表 npm 包部署产物。

### 为什么 npm 官网看不到包？

因为当前外网发布目标不是 npmjs.org，而是 GitHub Packages。内网正式源则是 Nexus。

### 仓库现在有“打包部署流水线”吗？

有发布流水线，但没有站点部署流水线。

1. 已有：
   - 代码校验流水线
   - GitHub Packages 发包流水线
   - GitHub tag / release 自动化
   - GitLab + Nexus 内网发布链路
2. 当前没有：
   - 文档站点静态部署
   - 模板站点自动部署
   - 应用级运行环境部署

如果后续要做公开展示站或内部文档门户，需要单独补一条 Storybook / docs 的部署流水线。
