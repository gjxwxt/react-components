# Monorepo 公共包引入规范（定稿）

更新时间：2026-03-18

## 目标

1. 统一公共能力来源，避免组件包内重复实现。
2. 统一使用包名导入，避免跨目录相对路径耦合。
3. 保证 Storybook、测试、类型检查在 workspace 下行为一致。

## 当前公共包边界

- `@cvicse/react-utils`：通用工具与 `data-testid` 相关能力。
- `@cvicse/react-style-base`：基础样式层（normalize/tokens/antd bridge）。
- `@cvicse/icons`：图标资源与导出。
- `@cvicse/config-react`：React 构建配置复用层（Vite/Storybook alias 基线）。

## 必须遵守

1. 组件代码中的公共工具只能从 `@cvicse/react-utils` 导入。
2. 组件基础样式只能从 `@cvicse/react-style-base` 导入。
3. 图标能力统一从 `@cvicse/icons` 导入，优先具名导入。
4. Vite/Storybook 的 workspace alias 统一通过 `@cvicse/config-react` 维护，避免各处重复配置。
5. 禁止在 `packages/components/src/utils` 新增与公共包重复的实现。
6. 新增公共能力时，先在公共包补测试，再在组件包消费（TDD）。

## 原子组件优先策略（新增）

1. 复合组件（如 `ProNavigation`、`HeaderTags`、`ProCard`）的交互控件必须优先复用原子组件层。
2. 若原子层能力不足，先在原子层扩展，再进入复合组件开发，避免复合层绕开抽象。
3. 代码评审将把“复合组件直接使用原生控件”视为架构违规项，需在提交前整改。
4. 存量治理按“高频交互优先”执行：导航操作按钮 -> 更多操作触发器 -> 卡片动作触发器 -> 其他按钮/表单控件。

## 构建与解析约束

1. `tsconfig.base.json` 维护 `@cvicse/*` 路径映射（开发态）。
2. Storybook 通过统一 alias 解析 workspace 包源码，避免构建器差异导致行为不一致。
3. 新增公共包时，必须同时补齐：

- workspace 依赖声明
- TS path 映射
- Vite/Storybook 配置复用接入

4. 包发布入口要求：

- 发布态入口固定指向 `dist`
- `main/types/exports/files` 语义一致

## 图标包专项说明

1. 推荐使用：

```tsx
import { UmpAddIcon, HomeOutlined } from '@cvicse/icons';
```

2. 不再将 `iconMap` 作为组件库默认公共 API。
3. 动态映射场景（配置驱动）在业务层维护映射，不回流到组件库公共 API。

## 治理检查清单

1. 组件源码中不再出现 `../utils/*` 等跨包相对路径引用。
2. `pnpm --filter @cvicse/icons build` 通过。
3. `pnpm --filter @cvicse/react-components typecheck` 通过。
4. `pnpm --filter @cvicse/react-components test` 通过。
5. `pnpm --filter @cvicse/react-components build-storybook` 通过。
6. `packages/components/.storybook` 已接入 `@cvicse/config-react`；后续新增业务模板或验证壳层时也应复用这套配置。
