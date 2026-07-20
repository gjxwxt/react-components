# API 兼容边界与例外说明

更新时间：2026-04-05

## 1. 目标与范围

本文用于定义组件库当前对外 API 的兼容边界，明确：

1. 哪些能力默认承诺稳定。
2. 哪些能力允许存在差异或仅做阶段性支持。
3. 发生差异时，业务方如何接入、规避与回退。

适用范围：`@cvicse/react-components` 当前对外提供的核心组件。

## 2. 兼容等级定义

1. `A（强兼容）`：核心功能、主路径交互与关键回调保持稳定。
2. `B（语义兼容）`：能力等价，但 API 命名、写法或接入形态允许差异。
3. `C（部分兼容）`：仅覆盖高频场景，低频能力需要替代方案或后续补齐。

## 3. 全局兼容约定

1. 优先保证“功能等价”，不承诺所有 props 命名一一对应。
2. 测试标识统一使用 React 语义：`data-testid`。
3. 复合组件遵循“原子优先”，新增能力优先沉淀到原子层。
4. 样式扩展优先依赖组件局部 class、token 或明确暴露的插槽，不依赖历史全局 class 顺序。

## 4. 按能力类型划分的边界

### 4.1 交互与状态

1. `A`：按钮点击、抽屉/弹窗开合、导航切换、列表展示等主路径交互。
2. `B`：部分事件命名统一转为 React 风格（`onXxx`）。
3. `C`：复杂联动场景如嵌套弹层、多容器滚动协同，需要组件级单独验收。

### 4.2 表单与受控模式

1. `A`：基础查询、提交、重置与校验流程可用。
2. `B`：受控 / 非受控行为遵循 React 语义，与其他框架写法不强求一致。
3. `C`：依赖“动态修改 initialValues 后 reset 回旧值”的用法不做兼容承诺，业务需自行维护初始快照。

### 4.3 样式与主题

1. `A`：组件级样式通过 `style/index.ts` 与 `createStyles` 管理。
2. `B`：允许通过 `className`、局部样式插槽与 token 做扩展。
3. `C`：不再承诺历史全局 class 的隐式覆盖顺序。

### 4.4 测试与观测

1. `A`：组件级测试目录统一为 `src/**/__tests__`。
2. `B`：第三方依赖在测试环境中的 warning 目前仍可能存在，但不影响断言结果。
3. `C`：跨组件、跨页面的复杂联动回归仍以业务模板、接入示例与批次验收为主。

## 5. 当前已登记的组件级例外

### 5.1 SearchForm

1. `reset` 返回值以当前 Form 状态为准。
2. 若业务动态变更 `initialValues`，需自行定义“重置回初始快照”还是“重置回最新值”。

### 5.2 ProDrawer（含嵌套场景）

1. 内外层抽屉共存时，滚动锁定策略受挂载容器影响。
2. 建议内层抽屉挂载在外层内容容器中，避免透传到 `body` 导致整页滚动。

### 5.3 ProSelect

1. 保留 Antd Select 的透传能力。
2. 样式覆盖应通过组件局部 class 或 token，不再依赖历史全局 class 命名约定。

### 5.4 SideBar

1. `width` 与 `collapsedWidth` 当前兼容 `number | string`，其中 `number` 按 `px` 处理，`string` 允许传入 `rem / % / calc()` 等合法 CSS 长度。
2. 新增 `dimensions` 作为尺寸令牌配置入口，用于 header、menu item、icon、折叠态 popup 子菜单、footer toggle 等局部尺寸微调；未传时保持既有默认值。
3. 上述能力属于增强型配置，不改变既有受控 / 非受控模式、默认折叠逻辑与菜单选中逻辑；历史仅传 `number` 的接入方式继续有效。
4. 默认折叠按钮 hover/active 视觉目前由 `SideBar` 局部语义变量覆盖 antd `text` 按钮默认态；业务不应依赖全局 `Button` token 去推断侧栏底部按钮颜色。
5. 折叠态 popup 子菜单当前允许通过 `popupMinInlineSize`、`popupMaxInlineSize`、`popupMenuIconOffsetInlineStart`、`popupMenuIconGap`、`popupPaddingInlineEnd` 调整弹层宽度、图标间距和文本截断行为；未配置时保持默认最小宽度与省略策略。
6. 当 `selectedKey` 或 `defaultSelectedKey` 命中子菜单项时，组件会在初始化同步阶段自动补开祖先 submenu；该同步只在选中链路切换时触发，不会阻止后续手动收起当前父菜单。

## 6. 不兼容处理策略

出现不兼容时按以下顺序处理：

1. 先判断是否属于历史非规范用法。
2. 若为高频合理诉求，优先补齐原子层或公共协议能力。
3. 若短期无法兼容，必须登记：
   - 差异描述
   - 影响范围
   - 临时替代方案
   - 计划补齐时间点

### 6.1 API 收口迁移时间表（2026-04）

| 时间       | 事项                                              | 状态   | 迁移动作                                                          |
| ---------- | ------------------------------------------------- | ------ | ----------------------------------------------------------------- |
| 2026-04-05 | `ProDialog` / `ProDrawer` 可见性协议统一到 `open` | 已完成 | 业务侧统一改为 `open`，不再使用 `dialogVisible` / `drawerVisible` |
| 2026-04-05 | `ProTable` 移除 `onColumnVisibilityChange`        | 已完成 | 改用 `onVisibleColumnKeysChange`                                  |
| 2026-04-05 | `ProSteps` 移除 `isHorizontal`                    | 已完成 | 改用 `direction`                                                  |
| 2026-04-05 | 非历史文档口径统一（模板/接入示例）               | 已完成 | 全量示例统一为新主轨字段，并删除过期历史对照文档                  |

说明：

1. 当前项目尚未进入大规模推广阶段，以上收口项按“直接切主轨”执行，不再长期保留双轨 API。
2. 对业务接入方仍保留 antd 原生参数透传能力，不影响 antd 常规 props 使用。

## 7. API 自动兼容检查

### 7.1 已纳入门禁的契约边界

1. 对外导出契约：`packages/components/src/index.ts` 与子路径导出。
2. 类型契约：组件 `Props` 与回调签名变化。
3. 文档例外契约：已登记的兼容例外项。

说明：默认值语义、CSS token、视觉细节等仍以评审与回归为主，后续逐步纳入自动化。

### 7.2 实现方式

1. 使用 `@microsoft/api-extractor` 生成并比对 API 报告基线。
2. 基线文件位置：`packages/components/etc/api/components.api.md`
3. 白名单治理文件：`packages/components/etc/api-compat-whitelist.json`

### 7.3 命令与 CI

1. 生成或更新基线：`pnpm api:baseline`
2. 执行兼容检查：`pnpm api:check`
3. CI 已接入 API Compatibility Check

### 7.4 白名单治理约束

1. 每条白名单必须包含：`id / reason / owner / pr / milestone / expiresAt`
2. 白名单过期时校验失败
3. 白名单只允许临时使用，进入下一个 major 前必须清理或转正式策略

## 8. 接入建议

1. 接入前先对照组件文档与本边界文档。
2. 重点回归三类场景：弹层链路、表单重置链路、样式覆盖链路。
3. PR 需附测试、Storybook 或接入示例验证结论；涉及兼容变化时补充影响说明。

## 9. 关联文档

1. `docs/quality-gates.md`
2. `docs/development-guidelines.md`
3. `docs/release-strategy.md`
4. `docs/内网发布与接入指南.md`
5. `docs/React16-Umi-antd5-试点接入专项任务清单.md`
