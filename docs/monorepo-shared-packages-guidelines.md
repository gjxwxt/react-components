# Monorepo 公共包引入规范

## 目标

1. 统一公共能力来源，避免组件包内重复实现。
2. 统一使用包名导入，避免跨目录相对路径耦合。
3. 保证 Storybook、测试、类型检查在 workspace 下行为一致。

## 适用范围

- `@cvicse/components`
- `@cvicse/utils`
- `@cvicse/style-base`
- `@cvicse/icons`

## 必须遵守

1. 组件代码中的公共工具只能从 `@cvicse/utils` 导入。
2. 组件样式基础层只能从 `@cvicse/style-base` 导入。
3. 图标能力统一从 `@cvicse/icons` 导入，优先使用具名导入。
4. 禁止在 `packages/components/src/utils` 新增与公共包重复的实现。
5. Storybook 使用 `@storybook/react-vite`，并在 `.storybook/main.ts` 维护 workspace alias。
6. 新增公共能力时，先在公共包补测试，再在组件包消费（TDD）。

## 构建与解析约束

1. `tsconfig.base.json` 维护 `@cvicse/*` 的路径映射（开发态）。
2. Storybook 通过 Vite alias 解析 workspace 包源码，避免构建器差异带来的行为不一致。
3. 新增公共包时，必须同时补齐：
   - workspace 依赖声明
   - TS path 映射
   - Storybook alias（如果 stories 直接消费该包）
4. 包发布入口要求：
   - 发布态入口固定指向 `dist`
   - `main/module/types/exports/files` 语义一致
   - ESM 包需要显式声明 `type: module` 或提供双格式导出

## 图标包专项说明（2026-03-17）

1. 推荐使用：

```tsx
import { UmpAddIcon, HomeOutlined } from '@cvicse/icons';
```

2. 不再把 `iconMap` 作为组件库默认 API。
3. 动态场景（配置驱动）如需映射表，在业务层维护映射，不放回组件库公共 API。
4. demo/Storybook 中出现 `@cvicse/icons` 解析问题时，优先检查：
   - 包是否已构建
   - 包入口是否为 ESM 一致声明
   - Vite alias 是否指向 workspace 源码（本地开发态）

## 迁移检查清单

1. 组件源码中不再出现 `../utils/*` 的公共工具相对路径引用。
2. `pnpm --filter @cvicse/icons build` 通过。
3. `pnpm --filter @cvicse/components typecheck` 通过。
4. `pnpm --filter @cvicse/components test` 通过。
5. `pnpm --filter @cvicse/components build-storybook` 通过。
