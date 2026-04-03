# 脚本命令说明

更新时间：2026-03-23

说明：`package.json` 不能写注释，本文件用于统一维护脚本用途与使用场景。

## 1. 根目录脚本（`/package.json`）

### 1.1 日常开发

| 命令                 | 用途                     | 备注                                  |
| -------------------- | ------------------------ | ------------------------------------- |
| `pnpm dev`           | 启动 Storybook 开发环境  | 等价于 `pnpm storybook`               |
| `pnpm storybook`     | 启动组件库 Storybook     | 实际转发到 `@cvicse/react-components` |
| `pnpm demo:dev`      | 启动 demo-react 开发环境 | 会先构建 icons 与 components          |
| `pnpm gen:component` | 生成组件模板             | 转发到组件包脚本                      |

### 1.2 构建与清理

| 命令                   | 用途                         | 备注                 |
| ---------------------- | ---------------------------- | -------------------- |
| `pnpm build`           | 全仓构建                     | 递归执行各包 `build` |
| `pnpm demo:build`      | 构建 demo-react              | 包含依赖包预构建     |
| `pnpm storybook:build` | 构建 Storybook 静态站点      | 用于文档部署         |
| `pnpm clean`           | 清理 `dist/storybook-static` | 递归执行             |

### 1.3 质量门禁

| 命令               | 用途           | 备注                      |
| ------------------ | -------------- | ------------------------- |
| `pnpm lint`        | 全仓 lint      | 递归执行                  |
| `pnpm typecheck`   | 全仓类型检查   | 递归执行                  |
| `pnpm test`        | 全仓测试       | 递归执行                  |
| `pnpm gate:static` | 静态门禁总入口 | `lint + typecheck + test` |
| `pnpm check`       | 门禁别名       | 当前指向 `gate:static`    |
| `pnpm ci`          | CI 入口        | `gate:static + build`     |

### 1.4 发布与版本

| 命令                     | 用途                      | 备注                                 |
| ------------------------ | ------------------------- | ------------------------------------ |
| `pnpm changeset`         | 生成 changeset            | 记录版本变更意图                     |
| `pnpm changeset:version` | 版本提升 + changelog 生成 | 发布前执行                           |
| `pnpm changeset:publish` | 直接执行 Changesets 发包  | 仅建议在已确认 registry 后使用       |
| `pnpm release:publish`   | 受保护发包入口            | 会阻止发到常见公网 registry / 镜像源 |
| `pnpm release`           | 一键发布流程              | 当前为 `check + version + publish`   |

### 1.5 API 兼容与非功能治理

| 命令                               | 用途               | 备注                              |
| ---------------------------------- | ------------------ | --------------------------------- |
| `pnpm api:baseline`                | 生成 API 基线      | 转发到 `@cvicse/react-components` |
| `pnpm api:check`                   | API 兼容检查       | 用于门禁与回归                    |
| `pnpm observe:nonfunctional`       | 生成非功能基线报告 | 输出到 `docs/reports`             |
| `pnpm observe:nonfunctional:check` | 非功能阈值检查     | 先刷新报告，再按阈值判定          |

## 2. 组件包脚本（`/packages/components/package.json`）

### 2.1 开发与构建

| 命令                                                     | 用途                | 备注                |
| -------------------------------------------------------- | ------------------- | ------------------- |
| `pnpm --filter @cvicse/react-components build`           | 构建组件包          | 先构建 utils 再 tsc |
| `pnpm --filter @cvicse/react-components storybook`       | 启动 Storybook      | 组件维度调试        |
| `pnpm --filter @cvicse/react-components start`           | Storybook 启动别名  | 等价于 `storybook`  |
| `pnpm --filter @cvicse/react-components build-storybook` | 组件 Storybook 打包 | 文档部署用          |

### 2.2 质量检查

| 命令                                               | 用途                    | 备注           |
| -------------------------------------------------- | ----------------------- | -------------- |
| `pnpm --filter @cvicse/react-components lint`      | 组件源码与 stories lint |                |
| `pnpm --filter @cvicse/react-components typecheck` | 组件包类型检查          |                |
| `pnpm --filter @cvicse/react-components test`      | 组件包测试              | vitest + jsdom |

### 2.3 API 兼容检查

| 命令                                                   | 用途               | 备注                             |
| ------------------------------------------------------ | ------------------ | -------------------------------- |
| `pnpm --filter @cvicse/react-components api:extractor` | 运行 API Extractor | 生成/检查 api 报告               |
| `pnpm --filter @cvicse/react-components api:baseline`  | 生成 API 基线      | 含 whitelist 检查                |
| `pnpm --filter @cvicse/react-components api:check`     | API 兼容检查       | 含 build + extractor + whitelist |

## 3. 推荐使用顺序

1. 日常开发前：`pnpm demo:dev` 或 `pnpm storybook`
2. 提交前最小检查：`pnpm gate:static`
3. 发布前检查：`pnpm api:check` + `pnpm observe:nonfunctional:check`
4. 发布：`pnpm release`
