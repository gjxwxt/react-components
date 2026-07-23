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

## `workspace:*` 的使用边界

### 为什么源码里统一写 `workspace:*`

1. 它只服务于 monorepo 开发态，表示“这里必须解析到当前仓库里的同名包源码”。
2. 这样可以避免本地开发时错误安装到旧版 registry 包，保证联调、类型检查和 Storybook 始终基于同一份源码。
3. 对维护者来说，`workspace:*` 是仓库内的协作协议，不是发给业务方的最终依赖协议。

### 发布给业务方时会发生什么

1. `workspace:*` 不应该暴露到业务方安装产物里。
2. 发包、打包或模板导出时，内部依赖必须改写成真实版本号。
3. 也就是说，业务项目最终看到的是：

```json
{
  "@cvicse/react-utils": "0.1.3"
}
```

而不是：

```json
{
  "@cvicse/react-utils": "workspace:*"
}
```

4. 当前仓库已经按这个原则执行：
   - 组件库正式发包由 Changesets / 发布脚本改写内部依赖版本
   - `template-react` 导出到独立仓库时，也会把 `workspace:*` 改写成真实版本号

### 真正需要注意的问题

问题不在 `workspace:*` 本身，而在“发布后内部依赖会被锁到具体版本”。

例如：

1. `@cvicse/react-components@1.4.3` 依赖 `@cvicse/react-utils@0.9.2`
2. 你后来只修了 `react-utils`，发出 `0.9.3`
3. 但旧的 `react-components@1.4.3` 依然只会安装 `0.9.2`

这意味着：

1. 如果某个业务方只安装顶层包 `@cvicse/react-components`
2. 而 bug 修复落在它的内部依赖 `react-utils`
3. 那么你通常还需要重新发一个新的 `@cvicse/react-components` patch，让它依赖新的 `react-utils`

## 维护分支下的联动规则

### 判断原则

1. 只要某个“业务直接安装的包”依赖了你修复的内部包，这个业务直接安装的包通常也要重新发 patch。
2. 如果修复只影响一个独立安装的包，且没有上游包把它作为内部依赖锁住，那就只发这个包。
3. 不要假设业务方会手工把一串内部包版本自己拼对；对外发布线要提供一组可直接安装的正确版本组合。

### 典型例子

#### 场景 A：只改 `@cvicse/icons`

如果业务方是直接安装 `@cvicse/icons`，那只发 `icons` patch 即可。

#### 场景 B：改 `@cvicse/react-utils`，但业务方安装的是 `@cvicse/react-components`

此时通常要至少发：

1. `@cvicse/react-utils` 的 patch
2. `@cvicse/react-components` 的 patch

原因是 `react-components` 发布出去后，内部依赖已经是具体版本，不会自动跟随新的 `react-utils`。

#### 场景 C：模板仓库依赖组件库

如果业务方拿的是独立模板仓库，那模板仓库也会锁到某一组组件库真实版本。

所以旧版本模板补 bug 时，需要分清两种情况：

1. **只改模板自身代码**：只维护模板仓库对应版本线，不升级组件库依赖。
2. **模板问题实际来自组件库**：先在组件库对应维护线补丁发版，再把模板仓库依赖升级到这条维护线的新 patch。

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
