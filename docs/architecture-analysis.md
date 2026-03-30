# CVICSE React Components 架构分析（2026-03-18）

## 1. 架构总览

当前仓库为 `pnpm workspace` 单仓多包结构，核心包如下：

1. `@cvicse/react-components`：React 组件库主包（antd 二开组件 + stories + tests）
2. `@cvicse/react-utils`：公共工具包（已完成 `core/react-adapter` 分层）
3. `@cvicse/style-base`：基础样式包（normalize、tokens、fonts、antd bridge）
4. `@cvicse/icons`：图标资源包（antd 图标二次导出 + 业务 SVG 具名导出）

工具链现状：

1. 构建：`tsc`（组件包与工具包）
2. 测试：`vitest`
3. 文档演示：Storybook（已切到 `@storybook/react-vite`）
4. 质量门禁：`eslint + typecheck + test + build`

## 2. 模块关系评估

### 2.1 `@cvicse/react-components`

优点：

1. 组件目录按 `pro-*` 清晰拆分，入口导出明确。
2. 测试覆盖主组件路径，回归验证链路完整。
3. Storybook 已支持分组展示，便于组件验收。

问题：

1. `src/utils` 目录已清空，需持续防止重复工具回流。
2. `pro-drawer`、`pro-steps` 等仍有 antd 废弃 API 告警（不影响当前运行，但有升级风险）。

### 2.2 `@cvicse/react-utils`

优点：

1. 已完成 `core` 与 `react-adapter` 分层。
2. 旧入口兼容（`src/test-id.ts` 转发到 `core`）。
3. 单测覆盖 `test-id`、`format`、`localStorage`、`react-adapter`。

问题：

1. `react-adapter` 的能力已形成，但子入口导出边界还需进一步规范（便于后续按需消费）。
2. 需要继续保持“发布态固定 `dist`、开发态通过 alias 指向源码”的约束一致性。

### 2.3 `@cvicse/style-base`

优点：

1. 已形成 `index + tokens + antd-bridge + fonts` 的基础层次。
2. Storybook 全局已接入，组件演示样式一致。

问题：

1. 包内 `build/lint/test/typecheck` 目前是占位脚本，治理力度偏弱。
2. 字体资源体积较大，Storybook 构建有明显 chunk 体积告警。

### 2.4 `@cvicse/icons`

优点：

1. 已支持 antd 图标与业务 SVG 的统一入口导出。
2. Storybook 与 demo 已切换到具名导入模式，减少 `iconMap` 心智负担。
3. 包入口已补齐 ESM 语义声明（`type/module/exports`），提升构建器解析稳定性。

问题：

1. 目前仍需人工维护导出清单，后续可考虑自动生成导出索引。
2. 图标命名规范需要继续沉淀（前缀、业务域、驼峰一致性）。

## 3. 工程治理评估

### 3.1 优势

1. Monorepo 基础已稳定。
2. Storybook、测试、类型检查链路均可运行。
3. 历史设计与演进资料已经完成归档，可按需回溯。

### 3.2 风险

1. 公共能力包边界已明确，但仍缺少 `config-react` 统一配置层，跨包配置复用不足。
2. 图标资源导出仍为手工清单，规模扩大后维护成本上升。
3. Storybook 构建体积和第三方 `eval` 告警尚未治理。
4. 公共包与主线文档仍需持续同步，避免文档结论滞后于仓库现状。

## 4. 建议的分阶段改进路线

### P0（本周内）

1. 抽离最小 `config-react` 公共配置（先覆盖 Vite + Storybook 基线）。
2. 扩展 ESLint 覆盖 `tsx` 并校验 stories 文件。

### P1（短期）

1. 对 `style-base` 增加最小自动化校验（文件存在性、入口一致性）。
2. 收敛 Storybook 构建体积（字体按需、manualChunks、静态资源策略）。

### P2（中期）

1. 为 `utils` 和 `style-base` 引入 changeset 版本治理约束。
2. 建立组件层设计 token 覆盖率指标，减少硬编码样式。
3. 对 antd 废弃 API 做兼容升级计划（为后续版本升级做准备）。

## 5. 结论

当前架构已经达到“可持续迭代”的基础状态：分包明确、验证链路可用、文档体系成形。  
下一步重点不在“再新增组件”，而在“发布一致性 + 工程治理 + 技术债收口”三件事上。

## 6. 样式架构补充决策（2026-03-18）

1. 组件样式主路径确定为：`createStyles -> useStyles -> 组件局部 class`。
2. className 隔离策略确定为：依赖 `antd-style` 哈希机制，不引入额外手工 className 生成器。
3. 全局样式仅保留 utility/reset；组件专属样式不得继续新增到全局样式文件。
4. TS 策略确定为：优先使用 `createStyles` 的推断类型，必要时局部补显式类型，不做全量样板化强制。
5. 该决策适用于后续所有新增或重构组件。
