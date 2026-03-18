# CVICSE React Components 开发规范（v1）

## 1. 适用范围

本规范适用于以下 workspace 包：

1. `@cvicse/components`
2. `@cvicse/utils`
3. `@cvicse/style-base`
4. `@cvicse/icons`

## 2. 基础原则

1. 公共能力优先沉淀到公共包，组件内不重复实现。
2. 一切改动默认要求可测试、可回归、可追溯。
3. 先兼容 antd 原生能力，再做二开增强，不破坏原有配置语义。

## 3. 包依赖与引入规范

1. 组件中的公共工具统一从 `@cvicse/utils` 引入。
2. 全局基础样式统一从 `@cvicse/style-base` 引入。
3. 图标统一从 `@cvicse/icons` 具名引入。
4. 禁止跨包使用深层相对路径（如 `../../../../utils/src/...`）。
5. 禁止在 `components` 内新增与 `utils` 重复的工具函数。

## 4. 目录与文件规范

### 4.1 组件包

1. 组件目录：`packages/components/src/pro-*/`
2. 组件测试：`packages/components/tests/pro-*/`
3. Storybook 示例：`packages/components/stories/**/*`
4. 组件入口统一由 `packages/components/src/index.ts` 导出

### 4.2 工具包

1. `core`：纯函数、无框架耦合
2. `react-adapter`：React 场景适配函数
3. 兼容层入口保留，但禁止在兼容层新增复杂逻辑

## 5. Storybook 规范

1. framework 固定为 `@storybook/react-vite`。
2. `.storybook/main.ts` 中维护 workspace alias，确保包名引入可解析。
3. stories 必须可独立运行，不依赖未声明的全局变量。
4. 弹层类组件示例应使用触发式展示（按钮触发），并保持预览区有合理 padding。
5. 图标资源 stories 统一通过 `@cvicse/icons` 具名导入，不再使用组件库内部 `iconMap` 作为公共示例。

## 6. 测试与质量门禁

1. 新增功能或行为变更必须先补测试（TDD）。
2. 合并前最小通过标准：
   - `pnpm --filter @cvicse/utils test`
   - `pnpm --filter @cvicse/components typecheck`
   - `pnpm --filter @cvicse/components test`
   - `pnpm --filter @cvicse/components build-storybook`
3. 测试输出中若出现 warning，需评估是否为可接受历史告警，并在 PR 描述说明。

## 7. 文档规范

1. 架构层变更必须同步更新：
   - `docs/architecture-analysis.md`
   - `docs/monorepo-shared-packages-guidelines.md`
2. 涉及迁移策略、兼容规则时，必须同步更新：
   - `docs/feature-parity-rules.md`
   - `docs/storybook-rules.md`

## 8. 发布与版本规范

1. 对外发布包应统一以 `dist` 作为发布产物入口。
2. `package.json` 的 `main/types/exports/files` 必须一致。
3. 若存在开发态与发布态入口差异，必须在文档明确说明。

## 9. 禁止事项

1. 禁止直接修改 `node_modules` 下任何文件。
2. 禁止使用破坏性 git 命令清理历史（除非明确授权）。
3. 禁止在未验证 Storybook 构建通过的情况下提交 stories 结构变更。

## 10. 样式可消费性规范（新增）

1. 组件行为样式（影响功能可见性的样式）不得仅依赖 Storybook 或 demo 工程的全局样式文件。
2. 若某个 props 会触发关键视觉行为（如 `dashed`、`danger`、`loading` 等），组件本体必须保证在业务项目中“开箱可用”。
3. 优先级建议：
   - 优先通过组件自身逻辑（内联 style 或组件内可控 class 方案）保证基础行为。
   - 全局样式仅用于主题增强，不作为功能生效的唯一来源。
4. 回归要求：涉及关键视觉行为的修复，必须补充测试，至少验证“无全局样式依赖时仍生效”。

### 10.1 真实问题沉淀（2026-03-17）

- 问题：`ProButton` 在 `dashed=true` 时有 `is-dashed` class，但业务项目未引入组件内部 `global.css` 时，虚线样式不生效。
- 根因：关键行为样式依赖了外部全局样式注入。
- 修复：在 `ProButton` 内部对 `dashed` 直接注入 `borderStyle: 'dashed'`，并保留 class 作为增强。
- 结果：demo 工程与测试均验证通过，业务侧可直接使用。
