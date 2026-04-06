# Storybook 编写规则（React 组件库）

## 1. 结构规则

1. `title` 使用 `分类/组件名` 两段式。
2. 同一组件的多个示例保持同一个 `title`，通过 story 名区分。
3. Story 必须可独立运行，不依赖页面级全局状态。
4. 脚手架生成的 `待分类/组件名` 仅作占位，提交前必须改成真实分类。

## 2. Docs 可读性规则

1. 复杂示例不要只写 `render: () => <Demo />`。
2. 关键配置（如 `columns`、`fields`、`steps`）需在示例中显式展示。
3. 组合场景应体现完整交互链路（查询、重置、提交、错误反馈等）。

## 3. 弹层预览规则

适用：`ProDialog`、`ProDrawer` 等弹层组件。

1. 使用触发式展示，不使用默认常开。
2. 推荐 `layout: 'fullscreen'`，并给触发区预留可视间距。
3. 预览时保证弹层不遮挡 Storybook 导航区域。

## 4. 测试标识约定（新增）

1. Story 参数与示例代码统一主推 `dataTestid`。
2. 若组件为兼容迁移保留 `'data-testid'` 直传能力，Story 文案需明确它只是兼容路径，不应替代 `dataTestid` 主轨。
3. 显式传入 `'data-testid'` 时，应覆盖 `dataTestid` 派生值。
4. 在 Docs 文案中明确：组件最终输出的 DOM 属性仍是标准 `data-testid`。

## 5. 提交前检查

1. `pnpm --filter @cvicse/react-components build-storybook` 必须通过。
2. 抽查 Docs 页确认：

- 示例可交互；
- 代码块可复制；
- 参数口径与组件 Props 一致（尤其是测试标识字段）。
