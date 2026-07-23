# @cvicse/react-style-base

## 0.2.1

### Patch Changes

- ec74113: Add GitHub Pages build deployment support, font-display swap, and vitest coverage configurations.

## 0.2.0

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

- e312f07: ## 🎨 Design System
  - **`@cvicse/react-style-base`**: Added `SearchForm` dimension tokens to `tokens.css` (defaults in px) and configured `adaptive-rem.css` mappings for rem-based responsive scaling.
  - **`@cvicse/react-components`**: `SearchForm` dimension props (`fieldMinWidth`, `fieldMaxWidth`, `labelWidth`) now support string CSS length values in addition to numbers. Removed default hardcoded pixel values; component now delegates to CSS variable fallbacks by default, ensuring layout aligns with global responsive presets.

### Patch Changes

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

## 0.1.3

### Patch Changes

- ProCard style/className 透传重构、ProEmpty API 拆分、ProTable 新增 embedded variant：
  - ProCard: `style`/`className` 作用于内层 Card，新增 `wrapperStyle` 控制外层容器。
  - ProEmpty: `styles` 拆为 `rootStyle`/`imageStyle`/`descriptionStyle`，overlay 描述改为绝对定位。
  - ProTable: 新增 `variant` (`'default' | 'embedded'`)，嵌入模式去掉外层容器壳。
  - ProECharts / ProTree: 适配 ProEmpty 新 API。

## 0.1.2

### Patch Changes

- Align package releases for the current component, utils, style-base, and config-react changes.

## 0.1.1

### Patch Changes

- 9ef00b3: 统一组件库历史 API 入口，移除冗余协议分支与废弃参数：
  - ProNavigation 移除 legacy actions/user 兼容分支，统一 `actions` + `user` 语义。
  - ProTable 移除 `onColumnVisibilityChange`，统一 `onVisibleColumnKeysChange`。
  - ProSteps 移除 `isHorizontal` 入口，统一 `direction` 控制方向。
  - ProDialog / ProDrawer 可见性统一为 `open`。

  同步更新相关 stories、demo 与测试。
