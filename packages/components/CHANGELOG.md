# @cvicse/react-components

## 0.4.1

### Patch Changes

- ec74113: Add GitHub Pages build deployment support, font-display swap, and vitest coverage configurations.
- Updated dependencies [ec74113]
  - @cvicse/react-style-base@0.2.1
  - @cvicse/react-utils@0.1.2

## 0.4.0

### Minor Changes

- 为 `SearchForm` 增加 `dependencies` 联动能力，支持 `optionsMap`、`hidden`、`disabled` 与 `resetOnSourceChange`，并补齐 `ref.setValues` 的依赖清空行为。同时治理 `ProTable` 列设置测试超时问题，补充列设置挂载点说明，以及 SearchForm / ProTable 的联动 Storybook 示例。

## 0.3.3

### Patch Changes

- 5af0b76: 完善组件库对外展示层，补充根 README、包级 README 与发布说明，明确 GitHub Packages / Nexus 双通道分发方式，降低业务团队与外部协作者的接入理解成本。

## 0.3.2

### Patch Changes

- 83c6eb9: 修复 `SideBar` 在命中子菜单页面时父级菜单不会自动展开的问题，并统一跳过 disabled submenu 分支，避免选中态和展开态不一致。

  兼容性影响：
  - 无破坏性 API 变更。
  - 属于默认行为修复，现有使用方无需改代码。

  升级说明：
  - 升级后，带子菜单的侧边栏在进入子页面时会自动展开对应父级。
  - 如果业务之前依赖“子页面激活但父菜单不展开”的旧表现，需要按新的默认交互重新验收。

## 0.3.1

### Patch Changes

- 修复 `SideBar` 在进入子菜单页面时父级菜单不会自动展开的问题。

  这次修复会让受控高亮路径与默认展开状态保持一致，减少业务接入时额外手工同步 `openKeys` 的成本。

## 0.3.0

### Minor Changes

- dc5882f: Add scoped size token support for atomic wrappers including ProButton, ProSelect, ProAlert, ProCard, and ProEmpty.
- 90aeeab: Add scoped ProDialog size tokens for modal position, close button geometry, default width, and body max height.
- 3ea82bd: Add ProForm size tokens and adaptive-rem preset values for component-owned layout
  spacing, helper text size, readonly display height, footer button gap, and fixed
  label/footer offset variables. Numeric `labelWidth` values keep px semantics, and
  string CSS lengths such as `14rem` pass through unchanged.
- 44b26a7: Complete the current rem / size-token migration batch for `ProTable` and the
  shared four-layer size model.

  ### `@cvicse/react-components`
  - add scoped rem/token control coverage for `SearchForm`, `ProForm`, and
    `ProTable.search` native antd controls under stable `cvicse-*` wrapper /
    popup classes
  - move `ProTable` owned geometry to scoped size variables, including root/search
    split layout, toolbar spacing, selection alert, column setting panel, empty
    state, and fullscreen container
  - add regression stories and focused tests that prove both:
    - semantic-role overrides can move related components together
    - component alias overrides still affect only one component

  ### `@cvicse/react-style-base`
  - add the first stable semantic role size families:
    - `action-*`
    - `field-*`
    - `surface-*`
    - `list-*`
  - make component alias tokens reference semantic role defaults where ownership is
    stable, while keeping existing alias hooks public and backward-compatible
  - extend the built-in `adaptive-rem` preset coverage for picker panel, choice /
    switch geometry, and `ProTable` size tokens

  Compatibility:
  - explicit numeric props still keep `number -> px` semantics
  - string CSS lengths still pass through unchanged
  - direct host usage of native antd remains host-owned and is not globally resized
    by the component library preset

- fe5875b: Add `ProConfigProvider.sizePreset` and `sizePresets` so hosts can inject built-in
  or custom component size token presets through the existing global CSS variable
  path. The built-in `adaptive-rem` preset matches
  `@cvicse/react-style-base/presets/adaptive-rem.css`, and user `cssVariables`
  continue to override preset values.
- e312f07: ## 🎨 Design System
  - **`@cvicse/react-style-base`**: Added `SearchForm` dimension tokens to `tokens.css` (defaults in px) and configured `adaptive-rem.css` mappings for rem-based responsive scaling.
  - **`@cvicse/react-components`**: `SearchForm` dimension props (`fieldMinWidth`, `fieldMaxWidth`, `labelWidth`) now support string CSS length values in addition to numbers. Removed default hardcoded pixel values; component now delegates to CSS variable fallbacks by default, ensuring layout aligns with global responsive presets.

- 317d4c6: Move `SideBar` default size values into shared CSS tokens and style fallbacks so
  rem/adaptive hosts can override the component through `--cvicse-sidebar-*`
  variables without losing existing `number -> px` prop semantics.

  Also scope collapsed submenu popups and collapsed leaf-item tooltips to the same
  SideBar variable layer so rem/adaptive hosts can keep popup text and spacing in
  sync with the inline menu.

  Collapsed submenu popup item geometry now overrides antd's default px height and
  line-height, and collapsed icon/title slots are normalized so hidden title text
  and antd icon defaults do not change item height under zoom.

  Collapsed top-level menu items now also consume SideBar item size tokens for
  margin, width, height, and line-height. The collapsed icon target offset is
  computed from the final collapsed width token instead of the animated item width,
  so expand/collapse keeps the existing one-way icon animation.

  SideBar radius values are also exposed as size tokens. Defaults stay px-based,
  while rem/adaptive hosts can override container, menu-item, popup, popup-item,
  and footer-toggle radius variables together with the rest of the size preset.

  Compatibility:
  - existing numeric `width`, `collapsedWidth`, and `dimensions` props still resolve
    to `px`
  - explicit props and local CSS variables still override default size tokens
  - collapsed submenu hover popups are no longer blocked by controlled inline
    `openKeys`

  Upgrade:
  - no host change is required for current px-based usage
  - rem/adaptive hosts can start overriding `--cvicse-sidebar-*` tokens instead of
    passing per-instance default dimension overrides

### Patch Changes

- Updated dependencies [dc5882f]
- Updated dependencies [90aeeab]
- Updated dependencies [3ea82bd]
- Updated dependencies [44b26a7]
- Updated dependencies [e312f07]
- Updated dependencies [317d4c6]
  - @cvicse/react-style-base@0.2.0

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
