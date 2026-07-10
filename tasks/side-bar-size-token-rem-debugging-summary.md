# SideBar 尺寸 Token 与 rem 缩放排查小结

本文记录 SideBar 在 rem 宿主适配中的排查经验，后续迁移 SearchForm、ProForm、ProTable、Table 时按同一思路复用。

## 核心结论

- API 兼容优先：外部传入的 `number` 继续按 `px` 输出，避免破坏已有业务。
- 组件默认视觉继续稳定：默认 token fallback 仍可用 `px`。
- rem 宿主不要靠逐个 prop 调整：组件内部关键尺寸统一消费 CSS 变量，宿主通过全局变量或 preset 覆盖。
- 不是所有 `px` 都要消灭：边框厚度、阴影、hairline、某些图标描边可以保留 `px` 或 unitless；会影响布局比例的宽高、字号、padding、gap、缩进、margin 优先 token 化。圆角属于形状几何，默认可保持 `px`，但要给 rem 宿主开放 token。
- Cmd+ 缩放下是否“相对不变”，关键看相关尺寸是否共用同一个缩放基准。全 `px`、或全 `rem` 且根字号策略一致时比例更稳定；`rem` 布局混入第三方默认 `px` 时最容易漂移。

## 本次问题与修改

### 1. Header 和菜单容器 padding 漏出

现象：业务项目使用自适应 root font-size 后，`side-bar--header` 的 padding、`data-testid="side-bar--menu"` 的 `padding: 8px 0` 在缩放时和 rem 尺寸不一致。

处理：新增并消费 SideBar padding 变量：

- `--cvicse-sidebar-header-padding-block`
- `--cvicse-sidebar-header-padding-inline-start`
- `--cvicse-sidebar-header-padding-inline-end`
- `--cvicse-sidebar-menu-padding-block`

经验：先看 computed style 的来源。如果来自组件自己的固定值，改成组件 scoped token；不要让业务项目全局覆盖 `.ant-*`。

### 2. 子菜单缩进漂移

现象：页面放大/缩小时，子菜单整体相对父菜单左右漂移。

原因：AntD `Menu` 默认 `inlineIndent` 是 `px` 缩进，同时 SideBar 又有自定义 icon/content 偏移，两个体系混在一起。

处理：SideBar 默认传 `inlineIndent={0}`，子菜单缩进统一由 SideBar 的 CSS 变量控制。

经验：遇到子层级偏移，优先排查第三方组件的默认 token / prop，而不是只看自己写的 padding。

### 3. Storybook 和业务项目展示不一致

现象：业务项目调好后，Storybook Basic 样例里的子菜单看起来仍有轻微偏差。

原因：Storybook 和业务项目的 root font-size、全局变量覆盖、背景和示例尺寸不同。组件逻辑一致，不代表两个宿主视觉会完全一致。

处理：Storybook 补齐 adaptive rem 示例变量；业务项目在 `_base.scss` 中集中覆盖 rem 变量。

经验：验收要同时看组件库 Storybook 和真实宿主。Storybook 用来验证默认值和 preset，业务项目用来验证真实 root font-size 策略。

### 4. AntD 默认箭头在极端缩放下断开或交叉

现象：父菜单右侧箭头在放大很多时两条线中间连不上，缩小时两条线交叉。

原因：AntD 默认箭头是两个 CSS 伪元素线段旋转拼出来的，线段长度、厚度、transform 偏移在极端 zoom 下会被像素取整放大，属于实现方式导致的失真。

处理：SideBar 默认替换为 SVG chevron，并隐藏 AntD 箭头的 `::before` / `::after`。

经验：这种问题不是业务项目独有，也不是 rem 能完全修掉；拼线段图标在极端缩放下天然更脆弱，SVG 或图标组件更稳定。

### 5. SVG stroke 不能用 rem 长度

现象：换成 SVG 后，缩小时箭头显得越来越粗，放大时显得越来越细。

原因：SVG viewBox 内的路径坐标和 CSS `rem` 描边长度不是同一个坐标体系，缩放时视觉比例仍会失真。

处理：箭头描边改为 unitless token：

- `--cvicse-sidebar-submenu-arrow-stroke-width: 2`

SVG `stroke-width` 直接消费该值，让描边跟随 viewBox 坐标体系。

经验：SVG 内部几何优先用 viewBox 坐标和 unitless 数值；外部容器大小可以用 `rem` / `px` token。

### 6. 父菜单和子菜单间隙随缩放变化

现象：父菜单与第一个子菜单之间的间隙在放大时变大。

原因：AntD Menu 的 `itemMarginBlock` 默认是 `marginXXS`，也就是 `4px`。我们之前只处理了 inline 方向，没有处理 block 方向。

处理：新增并消费：

- `--cvicse-sidebar-menu-item-margin-block`

业务 rem 宿主覆盖为 `0.4rem`。

经验：间隙类问题不要只查 `gap` 和 `padding`，还要查第三方 token 生成的 `margin-block`。

### 7. 折叠态 item 在极端缩放下漂移

现象：折叠态下浏览器缩小到 25% 时 icon 往左偏，放大到 175% 时 icon 偏右、item 变高、选中背景变窄。

原因：AntD 折叠态会切到 `ant-menu-inline-collapsed` / vertical 规则，顶层 item 的 `margin / width / height / line-height` 仍可能回落到 AntD px 默认值。

处理：折叠态顶层 item 继续消费 SideBar item token；icon 的目标 offset 用最终 collapsed width、border、item margin、icon size 计算，不能用动画中的 `100%` item 宽度。

经验：折叠态不要只看 icon 自己，还要看它的父 item。icon 和选中背景必须共享同一个几何参照系。

补充：如果 collapsed icon 的目标写成 `calc((100% - iconSize) / 2)`，折叠/展开时 `100%` 会跟随 root width 动画持续变化，和 icon margin 动画叠加后出现“先向右再向左”的回归。目标位置必须是稳定的 collapsed token 公式。

### 8. Popup / Tooltip 是独立渲染树

现象：折叠态父菜单 popup 和叶子菜单 tooltip 初期没有继承到完整尺寸策略。

原因：popup / tooltip 通过 portal 渲染，不能假设一定继承 SideBar 根节点变量；受控 `openKeys=[]` 还会阻塞折叠态 hover popup。

处理：popup className 注入 SideBar 变量，collapsed tooltip 单独加 className；折叠态 Menu 不再传受控 `openKeys`，`onOpenChange` 在折叠态忽略。

经验：凡是弹层都按“独立宿主”验收：宽高、padding、字号、圆角、item 高度都要检查。

### 9. Border radius 可以 token 化，但不是全部强制 rem

现象：SideBar 容器、选中菜单项、popup 面板和 popup item 的圆角仍来自 AntD px token。

判断：`border-radius` 不像 border 厚度那样是 hairline，也不像 shadow 那样是纯效果；它会影响组件形状比例。rem 宿主如果希望整体形态随组件缩放，radius 应该可覆盖为 rem。

处理：新增并消费：

- `--cvicse-sidebar-border-radius`
- `--cvicse-sidebar-menu-item-border-radius`
- `--cvicse-sidebar-popup-border-radius`
- `--cvicse-sidebar-popup-menu-item-border-radius`
- `--cvicse-sidebar-footer-toggle-border-radius`

经验：默认仍用 px 保持现有视觉；rem 宿主在 root / preset 中统一覆盖。不要把 border 宽度、阴影 blur、SVG path 内部描边一并 rem 化。

## 复用排查顺序

1. 先判断问题属于宽高、字号、padding、gap、margin、缩进、icon size，还是边框/阴影/hairline。
2. 在浏览器里看 computed style，确认值来自组件样式、AntD token、inline style、还是业务全局 CSS。
3. 搜 AntD 源码里的 token 名，例如 `itemMarginBlock`、`inlineIndent`、`menuArrowSize`、`itemPaddingInline`。
4. 组件内部把关键尺寸改成 scoped CSS 变量，提供 `px` fallback；宿主 rem 体系只覆盖变量。
5. 显式 props 继续最高优先级；没有传 prop 时才走 token/fallback。
6. portal / popup 场景要额外确认变量能否继承。不能继承时，用 `:root` preset 或 popup className 兜住。
7. SVG 图标分两层处理：外框尺寸用 CSS 变量，内部 stroke 尽量用 unitless viewBox 数值。
8. 同时验 Storybook 和真实业务项目；二者根字号不同，结果不能互相替代。

## 后续组件执行细节

1. 先列清单：宽高、字号、padding、gap、margin、缩进、icon size、radius、popup/tooltip/drawer/modal 几何量。
2. 给每个值分类：
   - 布局比例：必须进入组件 scoped token。
   - 形状几何：radius 可进入 token，默认 px，rem preset 覆盖。
   - 视觉细节：border 厚度、hairline、shadow、SVG 内 stroke 通常保留 px/unitless。
3. 默认值只放 `tokens.css` 或 CSS fallback；只有显式 props / `dimensions` 才内联变量。
4. 先改组件局部样式，不在业务项目全局覆盖 `.ant-*`。
5. popup / portal 单独验收变量继承；必要时用 popup className 注入变量。
6. Storybook 增加默认样例和 adaptive rem 模拟样例；Docs 代码面板要能复制。
7. 测试覆盖三类事：
   - 默认不内联尺寸变量。
   - 显式 `number -> px`，字符串原样透传。
   - CSS 文本确实消费 token，尤其是 collapsed / popup 分支。
8. 构建组件库后再到真实宿主验收，因为业务项目通常引用 `dist`。

## 验证方式

- 单测覆盖 DOM 行为：默认 SVG 箭头、`menuProps.expandIcon` 覆盖、`expandIcon: null` 禁用、`inlineIndent` 默认关闭。
- CSS 文本断言覆盖 token 是否真的被消费，避免只改了 tokens 没改组件样式。
- 运行组件库 `typecheck`、SideBar 相关测试、构建。
- 业务项目通过 webpack alias 引用组件库 `dist` 时，源码修改后必须重新 build 组件库产物，否则业务项目看不到修改。
