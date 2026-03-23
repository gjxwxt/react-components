# API 兼容边界与例外说明（Vue -> React）

更新时间：2026-03-20

## 1. 目标与范围

本文件用于定义迁移阶段的“兼容边界”，明确：

1. 哪些能力保证兼容；
2. 哪些能力不承诺 1:1 兼容；
3. 出现差异时业务侧如何迁移与兜底。

适用范围：`@cvicse/components` 当前已迁移与进行中组件。

## 2. 兼容等级定义

1. `A（强兼容）`：核心功能与主要交互保持等价，业务可直接替换。
2. `B（语义兼容）`：能力等价，但 API 形态或命名存在差异。
3. `C（部分兼容）`：仅覆盖高频场景，低频能力需替代方案或后续补齐。

## 3. 全局兼容约定

1. 可见性控制语义保留（例如 `dialogVisible`、`drawerVisible`）。
2. 测试标识兼容保留：`dataTestid` 在 React 侧映射为 `data-testid`。
3. 迁移优先保证“功能等价”，不承诺 props 命名 100% 同名。
4. 复合组件遵循“原子优先”，新增功能优先沉淀原子层后复用。

## 4. 已确认边界（按能力类型）

### 4.1 交互与状态

1. `A`：基础开关、按钮点击、弹层开合、列表展示、导航切换。
2. `B`：部分组件事件命名会转为 React 风格（`onXxx`）。
3. `C`：复杂联动场景（嵌套弹层、多容器滚动协同）需按组件逐项验收。

### 4.2 表单与受控模式

1. `A`：基础查询/重置流程可用。
2. `B`：受控/非受控行为遵循 React 表单语义，和 Vue `v-model` 时机存在差异。
3. `C`：依赖“动态修改初始值并期待 reset 回到旧值”的用法不保证兼容，建议业务侧显式维护初始快照。

### 4.3 样式与主题

1. `A`：组件样式已迁移到组件内 `style/index.ts`（`createStyles`）。
2. `B`：不再承诺历史全局 class 的隐式覆盖顺序。
3. `C`：全局样式兜底仅保留 utility/reset 类，业务定制需通过 token 或组件 className 插槽扩展。

### 4.4 测试与可观测性

1. `A`：组件级测试目录统一为 `src/**/__tests__`。
2. `B`：部分第三方依赖在测试环境存在噪声 warning，不影响断言结果。
3. `C`：未覆盖的场景级回归（跨组件复杂流程）需在 batch 验收中补齐。

## 5. 组件级例外（当前阶段）

1. `SearchForm`
- 受控/非受控混用时，`reset` 的返回值以当前 `Form` 状态为准。
- 业务若动态变更 `initialValues`，需自行决定“重置回初始快照”还是“重置回最新值”。

2. `ProDrawer`（含嵌套场景）
- 内外层抽屉共存时，滚动锁定策略受容器挂载位置影响。
- 建议：内层抽屉固定挂载在外层内容容器，避免透传到 `body` 导致整页滚动。

3. `ProSelect`
- 透传 Antd Select 能力，但 className 合并策略已统一到组件样式架构。
- 不再依赖旧的全局 class 命名约定实现样式覆盖。

## 6. 不兼容处理策略

出现不兼容时按以下顺序处理：

1. 优先判断是否为“历史非规范用法”（先收敛业务用法）。
2. 若为高频合理诉求，先补原子层能力，再扩展复合组件。
3. 若暂无法兼容，必须记录：
- 差异描述
- 影响范围
- 临时替代方案
- 计划补齐时间点

## 7. 接入方迁移建议

1. 替换前先对照组件映射手册与本边界文档。
2. 重点回归三类场景：弹层链路、表单重置链路、样式覆盖链路。
3. PR 必须附迁移清单与验证结果（测试/Storybook/demo）。

## 8. 关联文档

1. `docs/history/vue-to-react-component-mapping-manual.md`
2. `docs/history/business-replacement-guide.md`
3. `docs/quality-gates.md`
4. `docs/development-guidelines.md`

## 9. API 自动兼容检查（新增）

### 9.1 契约边界（纳入门禁）

1. 对外导出契约：`packages/components/src/index.ts` 与子路径导出项。
2. 类型契约：组件 `Props` 与回调签名（参数/返回类型）变更。
3. 文档例外契约：已登记的兼容例外项。

说明：默认值语义、CSS Token 与样式语义变更目前仍以评审与回归为主，后续逐步纳入自动化规则。

### 9.2 实现方式

1. 使用 `@microsoft/api-extractor` 生成并比对 API 报告基线。
2. 基线文件位置：`packages/components/etc/api/components.api.md`（纳入 Git）。
3. 白名单治理文件：`packages/components/etc/api-compat-whitelist.json`。

### 9.3 命令与 CI

1. 生成/更新基线：`pnpm api:baseline`
2. 兼容检查：`pnpm api:check`
3. CI 门禁：`.github/workflows/ci.yml` 已接入 `API Compatibility Check` 步骤。

### 9.4 白名单治理约束

1. 每条白名单必须包含：`id / reason / owner / pr / milestone / expiresAt`。
2. 白名单过期（`expiresAt` 早于当前时间）时校验失败。
3. 仅允许临时过渡使用，进入下一 major 前必须清理或转正式兼容策略。
