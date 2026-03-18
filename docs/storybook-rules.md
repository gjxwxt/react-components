# Storybook 编写规则（React 组件库）

本文档用于约束 Storybook 示例编写，避免出现“结构不一致、代码不可读、预览拥挤”等问题。

## 1. 目录与分组规则

1. 使用三段式标题：`大类/组件名-中文名`。
2. 同一组件的多个页面示例，使用相同 `title`，通过不同 story 名称区分页面。
3. 不新增“基础”中间文件夹层级，示例页直接作为可点击页面。
4. 例如：`通用/ProButton-按钮` 下直接包含 `Docs / 基础按钮 / 圆角按钮 / 危险按钮 / 其他按钮`。

## 2. Docs 代码展示规则

1. 禁止只展示 `render: () => <Demo />` 壳代码。
2. 只要示例依赖关键数据结构（如 `steps/data/columns/formNode`），Docs 代码必须显式展示其完整结构。
3. 简单布尔开关（如 `horizontal`, `simple`）可内联，不强制拆常量。
4. 复杂组合示例必须展示中间变量和状态流，保证读者可直接复制理解。

## 3. 弹层组件预览规则

适用于 `ProDialog`、`ProDrawer` 等弹层组件。

1. 默认挂载到右侧内容预览区域（不覆盖左侧导航）。
2. 推荐使用 `layout: 'fullscreen'` 提升预览空间。
3. 触发按钮外层增加留白，推荐 `padding: 24px`，避免预览拥挤。
4. 示例必须采用“点击触发”而非默认常开。

## 4. 示例完整性规则

1. 每个组件至少提供：
   - 1 个基础可运行示例
   - 1 个业务变体示例
2. `ProSteps` 这类组件建议覆盖：
   - 基础用法
   - 带描述
   - 带图标
   - 水平/垂直布局
   - 简洁风格
   - 组合场景（如与 Form 组合）

## 5. 图标资源示例规则

1. 图标示例默认使用 `@cvicse/icons` 具名导出，不再主推 `iconMap`。
2. 资源故事页至少展示两类用法：
   - 自有 SVG：`import { UmpAddIcon } from '@cvicse/icons'`
   - antd 图标：`import { HomeOutlined } from '@cvicse/icons'`
3. 动态映射场景由业务层维护映射表，不回流到组件库公共 API。
4. Storybook 里新增图标时，优先更新 `stories/resources/catalog.ts` 的配置驱动数据。

## 6. 提交前自检

1. `pnpm --filter @cvicse/components build-storybook` 必须通过。
2. 在 Docs 页面检查：
   - 示例是否可交互
   - 代码块是否可读可复用
   - 弹层是否在右侧预览区正确展示
