# @cvicse/react-components

## 0.3.0

### Minor Changes

- 补充 `SideBar` 折叠态 popup 子菜单的尺寸与间距配置能力：
  - `dimensions` 新增 `popupMinInlineSize`、`popupMaxInlineSize`、`popupMenuIconOffsetInlineStart`、`popupMenuIconGap`、`popupPaddingInlineEnd`。
  - 允许统一控制折叠态弹出菜单的宽度、图标间距、尾部留白和文本省略行为。
  - 同步更新相关测试、Storybook 文档和 API 兼容边界说明。

## 0.2.0

### Minor Changes

- 增强 SideBar 的尺寸配置能力，并修复深色主题下默认折叠按钮的 hover 视觉表现：
  - `SideBar` 新增 `dimensions` 尺寸令牌配置入口，支持按需调整 header、menu item、icon、footer toggle 等局部尺寸。
  - `width` 与 `collapsedWidth` 现在支持 `number | string`，允许直接传入 `rem / % / calc()` 等合法 CSS 长度。
  - 默认折叠按钮在深色侧栏和 antd `text` 按钮场景下，统一由 SideBar 局部语义变量接管 hover / active / focus-visible 视觉，避免回退到全局按钮主题导致对比不足。
  - 同步补充相关 Storybook、测试和 API 兼容边界文档。

## 0.1.4

### Patch Changes

- 0074449: 移除 `dist-cjs` 入口里对 `require.extensions['.svg']` 的注入，避免在 webpack 优化阶段出现 `require.extensions is not supported by webpack` 告警。

  对常规 ESM（`module`/`import`）消费路径无影响。

## 0.1.3

### Patch Changes

- ProCard style/className 透传重构、ProEmpty API 拆分、ProTable 新增 embedded variant：
  - ProCard: `style`/`className` 作用于内层 Card，新增 `wrapperStyle` 控制外层容器。
  - ProEmpty: `styles` 拆为 `rootStyle`/`imageStyle`/`descriptionStyle`，overlay 描述改为绝对定位。
  - ProTable: 新增 `variant` (`'default' | 'embedded'`)，嵌入模式去掉外层容器壳。
  - ProECharts / ProTree: 适配 ProEmpty 新 API。

- Updated dependencies
  - @cvicse/react-style-base@0.1.3

## 0.1.2

### Patch Changes

- Align package releases for the current component, utils, style-base, and config-react changes.
- Updated dependencies
  - @cvicse/react-utils@0.1.1
  - @cvicse/react-style-base@0.1.2

## 0.1.1

### Patch Changes

- 9ef00b3: 统一组件库历史 API 入口，移除冗余协议分支与废弃参数：
  - ProNavigation 移除 legacy actions/user 兼容分支，统一 `actions` + `user` 语义。
  - ProTable 移除 `onColumnVisibilityChange`，统一 `onVisibleColumnKeysChange`。
  - ProSteps 移除 `isHorizontal` 入口，统一 `direction` 控制方向。
  - ProDialog / ProDrawer 可见性统一为 `open`。

  同步更新相关 stories、demo 与测试。

- Updated dependencies [9ef00b3]
  - @cvicse/react-style-base@0.1.1
