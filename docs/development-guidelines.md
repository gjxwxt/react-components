# CVICSE React Components 开发规范（v2）

更新时间：2026-04-05

## 1. 适用范围

本规范适用于以下 workspace 包：

1. `@cvicse/react-components`
2. `@cvicse/react-utils`
3. `@cvicse/react-style-base`
4. `@cvicse/icons`
5. `@cvicse/config-react`

## 2. 核心原则

1. 公共能力优先沉淀到公共包，组件内不重复实现。
2. 所有行为变更必须可测试、可回归、可追溯。
3. 先兼容底层能力，再做二开增强，不破坏既有配置语义。
4. 遵循“原子优先”分层：原子组件 -> 复合组件 -> 页面场景。

## 3. 原子优先分层规则（必须遵守）

1. 复合组件禁止直接使用 HTML 原生交互标签：`<button>`、`<input>`、`<select>`、`<textarea>`。
2. 复合组件优先复用组件库原子层（例如：`ProButton`）。
3. 如复合组件需求超出现有原子层能力，必须先补原子组件能力，再开发复合组件。
4. 严禁在复合组件中新增“绕过原子层”的临时实现。
5. 存量代码允许分批治理，但新增代码必须满足本规则。

## 4. 包依赖与导入规范

1. 公共工具统一从 `@cvicse/react-utils` 导入。
2. 基础样式统一从 `@cvicse/react-style-base` 导入。
3. 图标统一从 `@cvicse/icons` 具名导入。
4. 禁止跨包深层相对路径（如 `../../../../utils/src/...`）。
5. Vite/Storybook alias 统一由 `@cvicse/config-react` 提供。

## 5. 目录与文件规范

1. 组件源码：`packages/components/src/pro-*`
2. 组件测试：`packages/components/src/**/__tests__/*.test.tsx`
3. Storybook：`packages/components/stories/**/*`
4. 统一导出入口：`packages/components/src/index.ts`
5. 测试全局初始化：`packages/components/src/__tests__/setup.ts`（由各测试文件显式引入，后续统一到全局配置）

## 6. 测试与质量门禁

1. 功能或行为变更默认采用 TDD（先测后改）。
2. 合并前至少通过：

- `pnpm --filter @cvicse/react-components typecheck`
- `pnpm --filter @cvicse/react-components test`
- `pnpm --filter @cvicse/react-components smoke:consumer`

3. warning 若暂不处理，需在变更说明中标注原因与后续计划。
4. 对第三方库在测试环境中的已知噪声 warning，可在 `setup.ts` 做定向过滤，禁止全量屏蔽 console。
5. 核心交互逻辑的分支覆盖率目标不低于 80%（当前按组件级用例与评审口径执行，后续再收敛到自动化阈值）。

## 6.1 组件 API 设计规范（新增）

1. 根节点透传统一：组件应支持 `className`、`style`、`dataTestid`。
2. 事件命名统一采用 `onChange`、`onConfirm`、`onCancel` 等通用语义，禁止同义造词。
3. 基于 antd 二开时，默认通过 `...restProps` 透传底层 antd 原生能力，不做无理由截断。
4. 受控/非受控边界需明确：能支持非受控时，优先同时提供 `value + onChange` 与 `defaultValue`。
5. 新增/调整 API 时，需同步更新 Storybook 示例与类型注释（JSDoc）。

## 7. Storybook 与接入示例约束

1. stories 必须可独立运行，不依赖未声明的全局变量。
2. 弹层类示例使用触发式展示，保证预览容器有合理 padding。
3. 接入示例中的交互按钮优先使用组件库原子按钮，不使用原生按钮拼装交互。

## 7.1 测试标识字段约定（新增）

1. 组件入参统一主推 `dataTestid`。
2. 若存在迁移兼容诉求，可额外兼容显式 `'data-testid'`，但文档与示例仍以 `dataTestid` 为主轨。
3. 显式传入 `'data-testid'` 时，优先级应高于 `dataTestid` 派生值。
4. 组件最终渲染到 DOM 的测试属性统一为标准 `data-testid`。

## 8. 文档同步要求

以下变更必须同步更新文档：

1. 架构边界变化：更新 `docs/组件库样式架构决策.md` 与 `docs/monorepo-shared-packages-guidelines.md`。
2. 试点接入策略变化：更新 `docs/React16-Umi-antd5-试点接入专项任务清单.md` 与 `docs/内网发布与接入指南.md`。
3. 分层规则变化：更新本文件与 `README.md` 的“原子优先硬规则”。
4. 质量门禁变化：更新 `docs/quality-gates.md`，必要时同步 `docs/scripts-guide.md`。
5. 兼容边界变化：更新 `docs/api-compatibility-boundaries.md` 并同步业务接入指南。
6. 产品化推进或回写机制变化：更新 `docs/组件库负责人30-60-90天路线图.md`、`docs/业务方接入视角组件库评估与迭代方向.md` 与 `docs/试点问题回写机制.md`。

## 8.1 版本与 Breaking Change 管理（新增）

1. 删除或重命名对外 Props / 事件 / 导出，属于 Breaking Change。
2. Breaking Change 默认需先经历至少一个版本的 `@deprecated` 过渡，并给出迁移指引。
3. Breaking Change 必须在 `CHANGELOG` 中单独标注，不与普通 feature 混写。
4. PR 描述需显式声明“是否含 Breaking Change”及影响范围。

## 9. 禁止事项

1. 禁止直接修改 `node_modules`。
2. 禁止使用破坏性 git 命令清理历史（除非明确授权）。
3. 禁止在未通过类型检查与测试前提交关键组件结构变更。

## 10. 当前优先治理清单（原子化统一）

1. 复合组件交互按钮统一收敛到 `ProButton`。
2. 复合组件内原生表单控件逐步收敛到原子表单层（后续补齐 `ProInput` / `ProSelect`）。
3. 新增复合组件时必须先校验是否可完全由原子层组合完成。

## 10.1 脚手架约定（N4）

1. 新组件优先通过脚手架生成：`pnpm gen:component <ComponentName>`。
2. 脚手架默认生成 `component/style/test/story/index` 五件套并回写总导出；`--kind atomic|composite` 分别对应基础壳层与组合壳层模板。
3. 组件名按传入值保留，不自动追加 `Pro` 前缀；是否使用业务前缀由组件语义决定。
4. 生成后必须补齐真实业务逻辑与真实 Story 分类，不允许保留占位标题或模板示例直接发布。
5. 脚手架规则与使用说明见：`docs/scripts-guide.md`。

## 11. 样式架构决策（新增）

1. 组件局部样式默认使用 `antd-style` 的 `createStyles`（`useStyles`）管理。
2. 若组件样式完全静态且不依赖 token，允许使用 `CSS Modules`（`.module.scss`）；但 `createStyles` 与 `CSS Modules` 禁止在同一组件内混用。
3. `useStyles` 默认已具备 TS 推断能力，现阶段不引入手写 className 生成器。
4. className 独立性由 `createStyles` 的哈希机制保证，不再通过手工拼接随机类名解决隔离。
5. 仅允许以下内容进入全局样式：

- 纯 utility（例如 `.cvicse-is-dashed`）
- 必须全局生效的 reset/兼容样式

6. 全局 utility 类统一使用 `cvicse-` 前缀，禁止裸写无前缀状态类（如 `.is-*`、`.active-*`）。
7. 组件专属样式禁止继续写入全局文件（如 `styles/global.css`），应收敛到对应组件 `style/index.ts`。
8. 如需跨组件复用样式逻辑，统一收敛到：

- `src/styles/tokens.ts`（token 扩展）
- `src/styles/mixins.ts`（样式函数）
- 禁止在业务组件目录横向导入其他组件的 `style/index.ts`。

9. 若项目引入 SSR，应用入口必须配置 `antd-style` 的 `StyleProvider` 做样式提取；`createStyles` 的组件写法保持不变。

### 11.1 TS 约束建议

1. 组件内使用 `const { styles } = useStyles();`，直接通过属性访问样式键，避免字符串索引。
2. 若样式键较多或存在复用，允许补充显式类型别名，但不是强制项。
3. 评审重点是“键名可静态检查 + 不绕过 createStyles”，而非手写类型样板代码。

### 11.2 antd 样式覆盖边界（新增硬规则）

1. 禁止在 `global.css`、`bridge.css` 等全局样式文件中直接写 `.ant-*` 或 `--ant-*` 覆盖。
2. 允许在组件 `style/index.ts` 内通过 `createStyles` 做局部覆盖，且必须以组件根命名空间限定：

- 推荐形式：`.cvicse-[组件名]-root .ant-*`
- 命名空间前缀统一 `cvicse-`，禁止 `wrapper/container` 等泛化命名。
- 若项目启用 `cssVar: true`，`--ant-*` 变量覆盖同样必须在组件根命名空间内完成，禁止在 `:root` 或 `body` 上直接覆盖。

3. 局部覆盖仅允许在以下任一条件满足时使用：

- token 无对应变量；
- `components` 级 token 无法透传到目标结构；
- antd 内部结构层级限制导致 token 无法满足。
- 使用局部覆盖时，PR 描述必须标注满足哪一条前提，由 reviewer 明确确认后方可合并。

4. 覆盖优先级必须遵循：`token -> 局部 .ant-* 覆盖 -> 更强选择器`，禁止跳级。
5. 禁止 `!important` 常态化；如必须使用，必须加注释：

- `/* [antd-compat] 原因 + issue 编号 */`
- 并在 antd 升级时复查并尝试移除。

6. 局部覆盖不得跨组件生效：

- 正例：`.cvicse-pro-table-root .ant-table-thead > tr > th { ... }`
- 反例：`.cvicse-pro-table-root ~ .ant-table { ... }`

7. 弹层类组件（`Select`、`Dropdown`、`Modal` 等）样式覆盖必须先将弹层锚定到组件作用域：

- 优先通过 `getPopupContainer`/`getContainer` 绑定到组件根节点（或受控容器）后，再使用根命名空间做局部覆盖。
- 禁止直接在全局样式中写 `.ant-select-dropdown`、`.ant-dropdown`、`.ant-modal` 等弹层选择器覆盖。

## 12. 菜单设计原则（企业级）

适用组件：`SideBar`（含父菜单/子菜单结构）。
说明：本节属于“已完成设计决策”的组件专项规范，其他复合组件专项规范后续按批次补充。

### 12.1 视觉职责划分

1. 当前路径（active）只能由一个视觉元素承担，默认由“子菜单项”承担。
2. 父菜单负责表达“分组容器 + 展开关系”，不承担当前页面主视觉。
3. 父菜单视觉权重必须低于子菜单 active 权重。

### 12.2 总体交互原则

1. hover 永远轻于 active，禁止出现“hover 比 active 更重”的视觉。
2. 子菜单 active 时，父菜单仅保留轻量可感知状态（展开或轻文字提亮），不叠加主色块/主色条。
3. 子菜单 active + hover 时，仅允许对子菜单 active 背景做轻微微调，不改变 active 语义元素（如左侧主色条）。
4. 父菜单在“子菜单 active 且父菜单关闭”场景下，可轻提亮文字/图标，但背景保持透明或极轻底色。

### 12.3 父菜单状态规范

1. 关闭态：仅收起子项，不等同禁用，不降为 disabled 灰。
2. hover 态：轻量提亮背景与文字，不使用主色高亮。
3. 展开态：显示分组已展开的轻状态（轻背景 + 轻提亮文字）。
4. 子菜单选中态-关闭：保持轻文字提亮，不使用主色背景。
5. 子菜单选中态-展开：沿用展开态，不追加主色强化。

### 12.4 子菜单状态规范

1. 非选中态：中性文字，背景透明。
2. hover 态：轻量背景提亮，力度小于 active。
3. 选中态：主色背景（或主色浅色块）+ 左侧 2-3px 主色条 + 文本增强（可加粗）。
4. 选中态-hover：仅做轻微背景微调，不移除/替换主色条。

### 12.5 SideBar 主题 Token 映射（当前实现）

1. 父菜单默认文本：`menuTextColor`
2. 父菜单 hover：`menuHoverBg` + `menuHoverTextColor`
3. 父菜单展开：`menuParentOpenBg` + `menuParentOpenTextColor`
4. 子菜单选中：`menuSelectedBg` + `menuSelectedTextColor` + `menuSelectedBarColor`
5. 禁用项：`menuDisabledBgColor` + `menuDisabledTextColor`
6. 容器与边界：`sidebarBg` + `sidebarBorderColor`

### 12.6 评审红线

1. 禁止“父菜单与子菜单同时重高亮”，造成“双 active”错觉。
2. 禁止 hover 覆盖 active 主视觉语义。
3. 禁止在 dark 主题使用高饱和 hover 背景压过 active。

## 13. 国际化 (I18n) 开发规范

### 13.1 核心原则

1. **零硬编码**：源码中禁止直接出现中文纯文本词条，必须收敛到 `locale` 模块。
2. **单一来源**：组件内统一通过 `useLocale` 获取驱动文案，不自行维护副本。
3. **Props 优先**：如果组件暴露了文案类 Props（如 `okText`），必须优先使用 Props 值，无值时再回退到 `locale`。

### 13.2 实施步骤

1. **定义词条**：在 `packages/components/src/locale/` 下同步更新 `zh-CN.ts` 和 `en-US.ts`。
2. **具名导入**：词条 Key 建议与组件文件夹名称一致（如 `ProTable`）。
3. **消费方式**：使用具名消费 `const locale = useLocale('ComponentName')`。

### 13.3 兼容性要求

1. 必须确保在不包裹 `ProConfigProvider` 的情况下，组件默认回退到 `zh-CN`。
