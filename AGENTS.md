# AGENTS.md

## 任务入口

- 开始项目任务先读本文件；中等及以上复杂度任务再读 `tasks/index.md`，按任务类型加载最少必要文档。
- 涉及组件 API、组件行为、Storybook、发布、质量门禁时，必须读 `docs/rules.md`；具体专项规则按 `tasks/index.md` 路由。
- 涉及代码、脚本、CI 配置的注释编写或注释风格统一时，读 `docs/注释风格规范.md`。
- 涉及历史纠错或踩坑时读 `tasks/lessons.md`；涉及长期架构事实或领域约束时读 `tasks/knowledge.md`。
- 涉及 public API、组件行为、测试/Storybook/docs 同步、发布/CI/构建脚本、架构/规则/流程/长期记忆时，按中等及以上任务处理，需要先有计划或明确 Spec 再实现。
- 临时文件放 `work/`；用户可交付成品放 `outputs/`。没有输出文件时，最终回复写明“无输出文件”。

## 项目结构

- 本仓库是 `pnpm` workspace：`packages/*` 和 `apps/*`。
- `packages/components`：主组件库，React 16 + antd 5；源码在 `src`，测试在 `src/**/__tests__`，Storybook 在 `stories`，API 基线在 `etc/api`。
- `packages/utils`：共享工具，组件内公共逻辑优先沉淀到这里。
- `packages/style-base`：基础 CSS、tokens、fonts、normalize；全局基础样式只放这里或明确的全局入口。
- `packages/icons`：图标包，业务图标统一从这里具名导入。
- `packages/config-react`：Vite / Storybook alias 与共享配置。
- `apps/demo-react`：Vite 集成演示与少量 Playwright QA。
- `docs` 是规则、规范、发布和兼容说明的权威位置；`tasks` 只放任务路由、短期状态、经验和长期知识索引。

## 运行命令

- 运行任何 `pnpm` 命令前，先检查根 `package.json` 的 `packageManager`；本仓库当前锁定为 `pnpm@10.32.1`。
- 如果全局 `pnpm --version` 与仓库声明版本不一致，优先使用 `corepack pnpm <command>`，不要先入为主把它判成代码问题；当前机器已验证 `corepack pnpm --version` 可落到 `10.32.1`。
- 只有在 `corepack pnpm` 不可用、或 `corepack pnpm --version` 仍无法落到仓库声明版本时，才把它视为环境阻塞。
- 如果出现 `ERR_PNPM_IGNORED_BUILDS`、验证命令触发意外 `pnpm install`、或被 `approve-builds` 门禁拦截，先记为环境阻塞，不要把它当作代码失败结论。
- 遇到上述阻塞时：
  - 先在回复中明确记录 `packageManager` 期望版本、当前全局 `pnpm --version`、`corepack pnpm --version`、以及具体报错。
  - 优先尝试 `corepack pnpm <command>`；如果仍被环境门禁阻断，再改用仓库内直接二进制做最小验证，例如 `./node_modules/.bin/tsc`、`./node_modules/.bin/eslint`、`./node_modules/.bin/vitest`。
  - 不要擅自运行 `pnpm approve-builds`、升级全局 `pnpm`、或改锁文件；除非用户明确要求处理本机环境。
- 安装依赖：`pnpm install`
- Storybook 开发：`pnpm storybook` 或 `pnpm dev`
- Demo 开发：`pnpm demo:dev`
- Demo 构建：`pnpm demo:build`
- 构建发布包：`pnpm build:packages`
- 构建全 workspace：`pnpm build`
- 构建 Storybook：`pnpm storybook:build`
- 生成组件骨架：`pnpm gen:component <ComponentName>`；生成后必须替换占位分类、示例和逻辑。

## 测试命令

- 优先运行与变更范围匹配的最小验证，再按风险追加全量门禁。
- 根静态门禁：`pnpm gate:static`
- 发布包静态门禁：`pnpm gate:static:packages`
- CI 等价入口：`pnpm ci`
- 主组件库单包验证：`pnpm --filter @cvicse/react-components lint`、`pnpm --filter @cvicse/react-components typecheck`、`pnpm --filter @cvicse/react-components test`
- 共享包验证：对受影响包运行 `pnpm --filter <package-name> lint`、`typecheck`、`test`。
- API 兼容检查：`pnpm api:check`；只有确认要更新公共 API 基线时才运行 `pnpm api:baseline`。
- 发版前检查：`pnpm release:check`。`release`、`release:publish`、`publish:internal` 只在用户明确要求发布时运行。
- Dynamic Form 演示链路变更时，补跑 `pnpm --filter @cvicse/demo-react qa:dynamic-form`。

## 代码风格

- TypeScript 严格模式；源码优先改 `.ts` / `.tsx`，不要手改 `dist/`、`dist-cjs/`、`storybook-static/`、`coverage/` 等产物目录。
- 新组件默认结构：`packages/components/src/<component>/<component>.tsx`、`index.ts`、`style/index.ts`、`__tests__/*.test.tsx`，并在 `packages/components/src/index.ts` 导出。
- 复合组件禁止直接新增 `<button>`、`<input>`、`<select>`、`<textarea>`；优先复用原子层，原子层能力不足时先补原子组件。
- 跨包导入使用 workspace 包名：`@cvicse/react-utils`、`@cvicse/react-style-base`、`@cvicse/icons`、`@cvicse/config-react`；禁止跨包深层相对路径。
- 组件根节点应支持 `className`、`style`、`dataTestid`；DOM 输出统一是 `data-testid`，显式 `'data-testid'` 兼容值优先级高于 `dataTestid`。
- 事件命名使用 React 语义：`onChange`、`onConfirm`、`onCancel` 等，避免同义造词。
- 基于 antd 二开时，默认透传合理的底层 props；截断能力必须有明确理由。
- 组件局部样式默认用 `antd-style` 的 `createStyles` / `useStyles`；组件根 class 使用 `cvicse-` 命名空间。
- 禁止在全局样式中覆盖 `.ant-*` 或 `--ant-*`；局部覆盖必须写在组件 `style/index.ts` 并限定在组件根命名空间内。
- 源码中文案走 `locale`：同步更新 `packages/components/src/locale/zh-CN.ts` 和 `en-US.ts`；文案类 props 优先于 locale 默认值。
- Storybook 的 `title` 使用 `分类/组件名`；复杂 `render` 必须补 `parameters.docs.source.code`，保证 Docs 代码面板可用。
- 公共 API、props、事件、默认行为变更时，同步更新测试、Storybook、相关 docs 和必要的 changeset。
- 注释默认使用中文；非显然逻辑、状态流转、权限判断、兼容分支、CI/脚本特殊处理按 `docs/注释风格规范.md` 执行，不补逐行翻译式废话注释。

## CSS Token 同步规则

`--cvicse-*` 尺寸 token 存在四个平行位置，**改任意一处必须同步其余三处**，否则不同接入路径会出现不一致：

| 文件                                                          | 单位                      | 接入方式                                                       |
| ------------------------------------------------------------- | ------------------------- | -------------------------------------------------------------- |
| `packages/style-base/tokens.css`                              | `px`                      | `@import` 默认层，所有场景的基准                               |
| `packages/style-base/presets/adaptive-rem.css`                | `rem`                     | `@import` 覆盖层，纯 CSS rem 接入                              |
| `packages/components/src/pro-config-provider/size-presets.ts` | `rem`                     | `<ProConfigProvider sizePreset="adaptive-rem">` React 组件接入 |
| `packages/components/src/<component>/style/index.ts`          | `px`（CSS 变量 fallback） | 组件自身 fallback，变量不存在时的最终兜底                      |

**换算规则**：adaptive-rem 设计基准为 `1rem = 10px`，所以 `260px = 26rem`、`160px = 16rem`，以此类推。

**操作顺序**：先改 `tokens.css`（确定 px 语义），再同步 `adaptive-rem.css` 和 `size-presets.ts`（等比换算为 rem），最后更新组件 `style/index.ts` 的 fallback 值与 `tokens.css` 保持一致。

## 禁止事项

- 不得删除、回退或格式化用户已有改动；只改任务必要文件。
- 不得直接修改 `node_modules`。
- 不得使用破坏性 git 命令，除非用户明确授权。
- 不得把业务项目特例固化成公共组件默认行为。
- 不得无说明引入 breaking change；删除或重命名对外 props / 事件 / 导出必须给迁移说明，必要时先走 deprecated 过渡。
- 不得绕过质量门禁给出“可合并”“可发布”结论；未运行的检查必须说明原因和风险。
- 不得保留脚手架占位标题、占位 story、占位测试或模板示例直接交付。
- 不为无关任务运行并提交全仓格式化结果。

## 完成标准

- 功能主路径、关键状态和异常分支可验证；行为变化说明差异、影响和替代方案。
- 受影响组件有对应测试；测试不只验证“能渲染”，必须覆盖关键交互或分支。
- 组件 API 或行为变更已同步 Storybook、Demo 或接入示例；复杂 story 的 Docs 代码面板可复制。
- 样式变更符合 token / 局部样式边界；全局样式影响范围已说明。
- 公共导出已登记，`pnpm api:check` 结论明确；API 基线更新必须是有意行为。
- 需要 changeset 的发布包变更已补 changeset；不需要时说明理由。
- 最终回复必须包含：变更文件、运行过的验证命令及结果、未验证项和风险、输出文件路径或“无输出文件”。

## Review 标准

- Review 先列问题，按严重程度排序，绑定文件路径、行号、行为证据和可复现条件；没有问题时明确说未发现阻断项。
- 必查正确性：状态流转、受控/非受控边界、事件触发时机、异常分支、React 16 兼容性。
- 必查兼容性：对外 props / 事件 / 导出、子路径导出、`dataTestid` 语义、antd props 透传和兼容文档。
- 必查样式：是否绕过原子层、是否全局污染、是否全局 `.ant-*` / `--ant-*` 覆盖、弹层容器是否收敛到作用域。
- 必查测试：新增或修改行为是否有测试，Storybook / Demo 是否能复现主链路，自动化未覆盖风险是否写明。
- 必查发布风险：是否需要 changeset，是否影响 `release:check`、API baseline、内网发布或业务接入文档。
