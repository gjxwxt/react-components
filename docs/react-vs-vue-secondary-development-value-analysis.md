# React 与 Vue 组件库二开价值梳理

更新时间：2026-03-29

## 1. 文档目的

本文档回答四个基础问题：

1. 公司内已有 Vue 组件库的价值到底沉淀在哪里。
2. React 组件库当前开发到什么阶段，应该如何判断而不是凭感觉判断。
3. React 组件库的“二开价值”哪些已经承接，哪些还没有承接。
4. 后续开发应该继续补什么，哪些东西不能只看组件数量。

本文档是 React 组件库后续规划、优先级判断、业务试点和文档同步的基础底稿。

## 2. 结论先行

### 2.1 对 Vue 组件库的判断

Vue 组件库已经不是“一个封装了 Element Plus 的组件集合”，而是一个已经过内部业务验证的业务组件资产库。它的核心价值不在基础控件替换，而在以下三层沉淀：

1. 场景层沉淀：把列表页、弹层表单、动态明细、树筛选、导航、上传、图表等中后台高频场景抽象成标准组件。
2. 规范层沉淀：把目录结构、导出方式、测试钩子、Storybook、样式组织、类型和测试习惯固化成团队共识。
3. 经验层沉淀：哪些能力值得做二开、哪些边界最容易踩坑、哪些组件最值得长期经营，已经有真实工程经验支撑。

### 2.2 对 React 组件库的判断

React 组件库当前阶段不是“迁移起步期”，也不是“成熟推广期”，而是：

**基础建设完成 + 首轮高价值组件交付完成 + 正在进入产品化和业务试点准备期。**

更具体地说：

1. 它已经完成 monorepo、公共包拆分、Storybook、测试、CI、API 兼容检查、changeset 发布、非功能观测等工程底盘建设。
2. 它已经完成主入口组件覆盖，并对 `ProTable / ProForm / DynamicForm` 做了首轮产品化增强。
3. 它还没有经过真实业务持续接入验证，所以还不能判断为“成熟推广期”。
4. 它当前的主要矛盾已经不是“有没有组件”，而是“有没有被业务验证过的标杆能力、组合模板和推广资料”。

### 2.3 对“React 二开价值”的判断

React 组件库的价值基础明确来自 Vue 组件库，但当前不是简单复刻关系，而是“以 Vue 的业务经验为基础，在 React 侧做了更强的工程治理和基础设施升级”。

因此，React 后续开发的目标不应是继续按数量补组件，而应是：

1. 吸收 Vue 已被验证的高价值业务能力。
2. 让 React 侧的复杂组件进入标杆化经营。
3. 尽快通过试点项目获得真实反馈，完成从“设计正确”到“业务可信”的跨越。

## 3. 事实基线

### 3.1 Vue 组件库事实基线

基于 `F:\F-code\infor\components` 当前代码现状，可确认以下事实：

1. Vue 库是单包发布库，包名为 `@cvicse/components`，当前版本 `1.0.11`。
2. README 明确定位为 “Vue 3 + TypeScript + Element Plus + Vite 的业务组件库”。
3. `components/components.ts` 当前主入口导出 21 个业务组件：
   - `ProTable / ProForm / DynamicForm / TreeFilter / SvgIcon / ProECharts / BatchUpload / ProCard / ProEllipsis / ProDialog / ProBreadCrumb / HeaderTags / ProDrawer / ProDescription / ProSteps / SideBar / ProPageHeader / ProAlert / ProButton / ProNavigation / ProSelect`
4. `components/` 目录当前存在 23 个组件目录，除主组件外还包含 `Grid` 和 `SearchForm`。
5. 每个组件目录基本都具备：
   - 组件实现
   - `index.ts` 导出
   - 同目录单测
   - Storybook story
6. `ARCHITECTURE_GUIDE.md` 已经把目录职责、生成路径、命名规则、导出方式、测试规范、样式规范写成“项目宪法”。
7. `docs/TESTING.md` 明确了测试栈、mock 策略、覆盖率阈值和真实依赖测试原则。
8. `package.json` 显示它具备：
   - `build` / `build:dev` / `build-storybook`
   - `type-check`
   - `lint`
   - `vitest`
   - `release-it`
   - `husky` + `lint-staged`
9. 构建产物同时输出 `dist / es / lib`，即 IIFE、ESM、CJS 三类分发格式。
10. 组件对外提供 `./css` 导出，说明其消费方式已面向真实业务接入设计。

### 3.2 React 组件库事实基线

基于 `F:\F-code\infor\cvicse-react-components` 当前代码现状，可确认以下事实：

1. React 库是 `pnpm workspace` monorepo。
2. 当前存在核心包：
   - `@cvicse/components`
   - `@cvicse/utils`
   - `@cvicse/style-base`
   - `@cvicse/icons`
   - `@cvicse/config-react`
3. 存在独立演示应用 `apps/demo-react`，而不是只靠 Storybook 做演示。
4. `docs/组件资产总表.md` 标明当前主入口已导出 26 个组件/能力。
5. `packages/components/src` 中当前可见的核心目录包括：
   - `pro-table / pro-form / dynamic-form / search-form / tree-filter / side-bar / pro-navigation / batch-upload / pro-echarts / pro-config-provider / locale / svg-icon` 等
6. `packages/components/package.json` 显示当前具备：
   - `build`
   - `lint`
   - `typecheck`
   - `test`
   - `storybook`
   - `api:check`
   - `api:baseline`
7. 根包 `package.json` 显示当前仓库具备：
   - `gate:static`
   - `release`
   - `ci`
   - `observe:nonfunctional`
   - `observe:nonfunctional:check`
8. `docs/quality-gates.md` 与 `docs/release-strategy.md` 已经把 DoD、代码评审口径、changeset 发布流程、风险分级和回滚策略写清楚。
9. `docs/react-component-library-productization-roadmap.md` 已经明确把当前阶段定义为“基础建设与首轮高价值组件交付完成，下一阶段进入产品化与试点准备”。
10. `git log` 最近提交显示近期工作重点是：
   - i18n 增强
   - 导航和 SideBar 主题能力治理
   - 页面模板 demo 补充
   - SearchForm 企业级布局改造

## 4. Vue 组件库的二开价值，到底值在哪里

### 4.1 不是替换基础控件，而是承接业务场景

Vue 组件库真正有价值的地方，不是把 `el-button` 包成了 `ProButton`，而是把中后台高频页面能力做成了可复用资产。

其中最核心的是：

1. `ProTable`
   - 不只是表格，而是列表页数据中枢。
   - 价值在于搜索、分页、列设置、选择上下文、批量操作、表格结构和业务页协作方式统一。
2. `ProForm`
   - 不只是表单，而是配置化表单和联动能力中枢。
   - 价值在于字段 schema、校验、联动、按钮区、默认行为统一。
3. `DynamicForm`
   - 不只是可增删行表单，而是动态录入类页面的标准化能力。
4. `SearchForm`
   - 价值在于把中后台搜索区从页面拼装逻辑变成标准搭配件。
5. `BatchUpload`
   - 价值在于把上传流程、校验、进度、异常和完成回调下沉。
6. `ProTree + ProTable`
   - 价值在于左树右表这类典型企业级页面范式的复用。
7. `SideBar / ProNavigation / HeaderTags / ProPageHeader`
   - 价值在于导航和页面框架语义统一，而不是单个导航控件封装。

### 4.2 值得复用的，不只是组件，还有规范

Vue 库为 React 二开提供的高价值基础，不只是组件清单，还包括以下“可复制的工程资产”：

1. 组件目录标准
2. 对外导出约定
3. `dataTestid` / `withTestId` 可测性约定
4. Storybook 覆盖方式
5. 组件同目录单测方式
6. `ARCHITECTURE_GUIDE.md` 中沉淀的命名、分层、样式和目录职责
7. 测试文档中沉淀的真实依赖测试原则
8. 版本发布、构建格式和消费方式约定

### 4.3 更重要的是“哪些东西真的值得二开”这份经验

Vue 库已经替团队回答过很多高成本问题：

1. 哪些组件只是薄封装就够了，例如 `ProAlert / ProButton / ProBreadCrumb`。
2. 哪些组件必须长期经营，例如 `ProTable / ProForm / DynamicForm`。
3. 哪些页面模式值得沉淀为标准组合，而不是只沉淀单组件。
4. 哪些交互边界最容易在业务接入中暴露问题。

这部分经验，才是 React 二开最贵的输入资产。

## 5. React 当前承接到了什么程度

### 5.1 已承接：组件覆盖与基础设施

React 当前已经不是空架子，至少完成了三件关键事情。

第一，主入口资产已形成规模。

1. 主入口已导出 26 个组件/能力。
2. Vue 主入口高价值组件在 React 侧基本都有对应承接。
3. 额外新增了 `ProConfigProvider` 和 `charts` 子路径导出，说明 React 侧已经开始补基础设施。

第二，工程治理明显强于 Vue 现状。

1. monorepo 分包清晰。
2. `utils / style-base / icons / config-react` 已被明确拆分。
3. 已有 API 兼容检查。
4. 已有非功能观测与阈值检查。
5. 已引入 changeset 发布治理。
6. 已有 demo 应用，能承接组合场景和真实页面模板。

第三，高价值组件已经开始从“迁移”转向“产品化增强”。

根据现有文档与代码，当前已进入标杆经营的核心组件是：

1. `ProTable`
2. `ProForm`
3. `DynamicForm`

这说明 React 已经过了“做出对应组件”的阶段，开始进入“做出可推广的复杂组件”的阶段。

### 5.2 已承接：Vue 的哪些价值被成功转译到了 React

当前可以判断为已被有效承接的价值包括：

1. 高价值组件清单被完整识别。
2. 复杂组件优先级被完整识别。
3. 测试、Storybook、文档、组件资产总表、路线图之间已经建立了主线关系。
4. Vue 的“场景组件”思路被延续，而不是退回到纯原子层。
5. React 侧额外建立了更现代的治理能力：
   - 公共包拆分
   - API 稳定性检查
   - 非功能观测
   - 组件成熟度分层

### 5.4 2026-03-29 原子组件治理补充

在推广前的逐组件审查中，React 侧已对一批原子/轻量组件完成一轮收底治理，这部分工作对后续高阶组件稳定性有直接价值：

1. `ReadyBadge`
   - 已确认无真实业务价值，属于模板残留型占位组件。
   - React 侧已下线该组件，避免继续扩大无意义导出面。
2. `ProButton`
   - 保持薄封装定位，但统一了 `data-testid` / `dataTestid` 兼容策略。
   - 补充了更清晰的实现注释，确保其作为全库按钮入口时更易维护。
3. `Grid`
   - 在原有自适应栅格基础上新增 `rowGap / columnGap`，提升了作为高阶布局底座的可用性。
   - 这类增强属于 Vue 薄封装经验在 React 侧的合理升级，而不是无意义加厚。
4. `ProCard`
   - 补齐了空 `actions` 时的边界处理和稳定根节点测试钩子。
   - 使其更适合作为 `DynamicForm / ProTable / 页面模板` 的内容容器。
5. `ProEllipsis`
   - 补充了 `className / style` 容器透传，并将溢出检测扩展到 `focus` 场景。
   - 相比 Vue 侧“薄封装即可”的经验，React 侧补上了更明确的可访问性和接入控制。
6. `ProAlert`
   - 继续保持薄封装定位，但增强了测试钩子一致性，避免高阶组件组合时出现测试定位不稳定的问题。
7. `ProBreadCrumb`
   - 将 `path` 从“仅作 key”升级为真正参与渲染的链接语义，并支持中间项点击回调。
   - 这是对 Vue 侧“面包屑薄封装”经验的有价值继承和细化。
8. `SvgIcon`
   - 补充了 `className`、更合理的 `span` 宿主以及 `ariaLabel` 能力。
   - 使其既能作为装饰图标使用，也能在业务场景里承担有语义的图标角色。

这轮治理的意义不在于“给原子组件堆功能”，而在于先把高阶组件依赖的基础件变得更稳定、更可测、更清晰，再进入复杂组件审查阶段。

### 5.5 2026-03-29 轻中度组合组件治理补充

在原子组件收底后，React 侧继续对一批轻中度组合组件进行了“推广前协议收紧”，重点不是增加复杂交互，而是让它们更适合作为高阶组件和页面模板的稳定拼装件：

1. `ProDescription`
   - 新增对 `a.b.c` 形式嵌套字段路径的读取支持。
   - 这类能力在 Vue 侧往往通过模板或 slot 兜底，React 侧补上后，业务方可以少写很多无意义 render。
2. `ProSteps`
   - 重新收拢了 `items / steps / direction / isHorizontal` 的协议关系。
   - `isHorizontal` 保留为库层紧凑布局能力，而 `direction` 恢复为可显式控制的基础协议，避免 story、类型和真实使用脱节。
3. `ProPageHeader`
   - 增强了测试钩子和 extra 区域定位能力，并统一为中文可读的返回按钮标识。
   - 价值在于其后续会频繁出现在 `SideBar / ProNavigation / 页面模板` 的组合中，必须保证测试和可用性稳定。
4. `ProDrawer`
   - 保持“嵌套抽屉自动扩展父容器”的 React 侧特色能力，同时补上更清晰的中文注释和测试钩子协议。
   - 这属于 React 侧相对 Vue 侧更有工程治理价值的一类二开。
5. `ProDialog`
   - 收紧了 `onClose / onCancel` 的默认回退关系，减少业务方在简单确认弹窗里重复传递关闭逻辑。
   - 同时补充了测试钩子覆盖，保证在复杂页面里嵌套使用时仍然容易验证。

这轮调整说明一个关键判断：Vue 侧“哪些组件只要薄封装就够了”的经验是重要的，但 React 侧仍然需要补上更严格的协议、测试和可访问性治理，才能真正支撑推广。

### 5.6 2026-03-29 推广前静态与细节问题收口补充

在继续审查过程中，React 侧还针对几处“不是主流程功能缺失，但会影响推广可信度”的细节问题做了补强。这类问题如果放到业务接入后再修，代价会明显更高：

1. `ProDrawer`
   - 修正了嵌套抽屉自动扩容时的父抽屉定位方式，不再依赖 DOM 父子关系猜测，而是通过 React 上下文显式关联父子抽屉。
   - 同时补齐了单位混算问题：父抽屉为像素尺寸、`autoWidth` 为百分比时会按父尺寸换算；父抽屉为百分比、增量为像素时会保留为 `calc(...)` 语义，而不是错误拼成新的百分比值。
   - 抽屉样式恢复也改为与设置逻辑对称的内联样式快照恢复，降低嵌套开关后的残留风险。
   - 这说明 React 侧一些“看起来只是体验增强”的能力，实际上已经开始进入需要严肃维护边界正确性的阶段。
2. `ProDialog`
   - 去掉了默认占位标题 `title`，改为遵循“未传标题就不渲染占位语义”的更合理协议。
   - 这类改动不显眼，但对推广非常重要，因为它能减少业务方对组件默认行为的不信任感。
3. `ProSteps`
   - 收掉了实现中的 `any` 类型兜底，改为更明确的组件类型约束。
   - 这类治理体现的是 React 侧相较 Vue 侧更应强调的类型安全价值，否则组件越推广，类型债越容易扩散到消费端。
4. `ProTree` story
   - 同步清理了过期的 `virtual` 示例写法，让 story 与真实组件协议重新对齐。
   - 这说明推广前审查不应只看组件实现，stories 这种“使用说明层”同样要一起收口。
5. `HeaderTags`
   - 将原先“props 复制进 state 再用 effect 同步”的半受控实现，收敛成了真正的“受控优先、非受控兜底”模式。
   - 同时修正了关闭当前页签后的回退策略，不再总是跳回第一个页签，而是优先回退到相邻页签，交互更接近浏览器标签栏心智。
   - 下拉命令的回调顺序、命令命名和 i18n 依赖也一起收紧，减少了推广后在导航场景里的状态分叉风险。
6. `ProSteps / ProEllipsis`
   - `ProSteps` 补上了开发态迁移提示：`steps` 废弃、`items` 优先级以及 `isHorizontal` 对 `direction` 的覆盖关系，都能在开发阶段被明确感知。
   - `ProEllipsis` 则把单行与多行截断样式彻底分流，去掉了原生 `title` 干扰，并修正了 falsey `title`、`lineClamp` 下限和换行策略等细节问题。
   - 这类工作说明一些看似“轻组件”的封装，真正的二开价值往往不在加功能，而在把默认行为和跨场景一致性收紧。
7. `ProConfigProvider / SideBar / ProNavigation`
   - `ProConfigProvider` 补齐了 locale 深度覆盖的类型约束，并稳定了 context value，说明 React 侧已经开始把“全局配置底座”当成长期资产治理，而不是简单 Provider 套壳。
   - `SideBar` 和 `ProNavigation` 则补上了对禁用项和失效选中态的兜底逻辑，避免导航数据变化后仍残留不可用选中状态。
   - 这类治理对应的是 Vue 侧较少显式暴露、但在 React 受控/非受控混用场景里非常容易放大的稳定性问题。
8. `BatchUpload`
   - 收紧了提交流程的一致性：用户取消后，即使业务侧 Promise 晚到 resolve，也不会再把旧批次结果回写到当前文件列表。
   - 同时补齐了 locale 切换后的汇总文案同步，确保导入中心这类业务页面在运行时切换语言时，错误摘要能与当前语言包保持一致。
   - 这说明上传类组件的二开价值，不只是把上传按钮和列表封装起来，而是把“异步批处理状态机”的边界收紧，让业务方更敢在真实导入流程里直接复用。
9. `DynamicForm`
   - 将依赖联动的默认语义重新收紧到与 `ProForm` 一致：只有显式声明 `resetOnSourceChange: true` 时，source 变化才会清空 target，避免仅配置 `optionsMap` 就发生隐式清空。
   - 同时修正了删行、受控值覆盖、命令式 `setValues/resetFields` 这类结构性同步场景下的依赖缓存策略，不再把剩余行误判成“source 改变”而错误清空字段值。
   - 这类问题很能说明 React 侧动态表单的二开价值不只是“可增删行”，而是要把多行依赖、受控协议和命令式 API 的状态一致性一起兜住。
10. `ProForm`
   - 收紧了命令式 `ref.setValues` 与依赖联动的冲突边界：当调用方在同一轮显式设置 source 和 target 时，组件不再因为 `resetOnSourceChange` 把刚传入的 target 再清掉。
   - 这类调整的价值在于让页面回填、模板套用、服务端详情回显等命令式赋值场景更可预期，而不会和组件内部联动规则互相打架。
   - 这也说明 React 侧表单类组件的成熟度不只看 schema 能不能渲染，更要看命令式 API、依赖联动和受控语义是否能稳定协作。
11. `ProECharts`
   - 补齐了显式 `data-testid` 在空态和非空态下的一致性，避免业务测试在“有数据”和“暂无数据”两种渲染路径之间切换时丢失定位锚点。
   - 这类细节看起来很轻，但对推广期组件非常重要，因为图表类组件往往处在异步数据驱动的空/满态切换路径上，测试契约不稳定会直接放大接入成本。
12. `ProTree / TreeFilter`
   - `ProTree` 的节点操作区不再复用 `searchText` 拼接可访问性文案，而是拆出独立的 `actionText` 语义，避免“搜索”和“节点操作”混成一个词义。
   - 同时补了稳定的 action 区域测试锚点；`TreeFilter` 在资产文档中也重新明确为“历史别名 + 推荐使用 `ProTreeSelect`”的兼容定位。
   - 这类工作说明树形组件的成熟度不仅取决于搜索和虚拟滚动，还取决于语义、命名和文档是否能给业务方稳定心智。
13. `ProDialog`
   - 修正了 `maxHeight` 对字符串值的错误数值化处理，像 `50vh`、`calc(...)` 这类合法高度表达式现在会被原样保留，不再被错误回退成默认像素值。
   - 这类问题虽然不大，但它直接影响弹窗类组件在页面模板中的布局可控性，尤其是详情弹层、长表单弹层这类依赖视口高度表达式的场景。
14. `SearchForm`
   - 对齐了组件库统一的测试协议：显式传入 `data-testid` 时现在会稳定覆盖 `dataTestid`，不再和库内其余组件出现优先级反转。
   - 这类修正虽然只影响测试锚点，但推广阶段非常有价值，因为它能减少业务方在跨组件编写测试时的心智分叉。
15. `ProTable`
   - 补齐了显式 `data-testid` 透传能力，并与 `dataTestid` 的优先级规则保持一致。
   - 这说明 React 侧对高价值主线组件的治理已经开始覆盖“功能之外的契约一致性”，不再只看主流程是否可用。
16. `BatchUpload / TreeFilter / SideBar`
   - 进一步对齐了显式 `data-testid` 的透传与优先级规则，让上传、历史兼容树筛选和导航容器这些不同层级的组件都遵循同一套测试约定。
   - 这类统一工作会直接降低推广期业务测试接入的摩擦，也让组件库在“轻组件”和“主线组件”之间保持一致的工程契约。
17. `ProPageHeader`
   - 为页头根容器补齐了 `className / style` 透传能力，减少业务页面为了做间距、吸顶或局部主题覆盖而再额外包一层容器的需要。
   - 这类增强不重，但很符合页面模板型组件的定位：它的价值不只是“能显示标题”，而是要足够顺滑地嵌入真实页面骨架。
18. `Grid / ProAlert / ProDescription / ProDialog / ProDrawer / ProPageHeader / ProSteps / ProSelect`
   - 统一把运行时已经支持的显式 `data-testid` 能力补回到公开 props 类型里，让 IDE 提示、文档契约和真实行为重新对齐。
   - 这类工作几乎不改变运行时，但对推广前很重要，因为组件库一旦进入多团队使用阶段，“类型里写没写清楚”本身就是组件可信度的一部分。
19. `BatchUpload / ProECharts` README
   - 同步修正了接入文档里对 `data-testid` 的过期描述，不再误导业务方以为这两个组件只能接受 `dataTestid`。
   - 这类修正说明推广前除了代码和类型，README 这种“接入第一触点”也必须跟真实实现保持一致，否则会平白放大协作成本。
20. Storybook 示例层
   - 继续把 `ProSelect / ProDrawer / ProTable / Grid / ProECharts` 等 stories 的示例名和演示文案本地化，减少英文导出名直接暴露给团队造成的阅读割裂。
   - 这类工作虽然不触碰组件运行时，但对推广阶段很重要，因为业务方往往先通过 Storybook 建立第一层心智，示例层是否统一会直接影响组件库的专业感。
21. 规范文档口径
   - 同步修正了 `development-guidelines.md` 与 `storybook-rules.md` 中关于测试标识的过期表述，不再继续坚持“组件接口不暴露 `'data-testid'`”这一已与现状脱节的规则。
   - 规范层现在和实现层重新对齐：主推 `dataTestid`，允许兼容显式 `'data-testid'`，且显式值优先。
22. 资产总表与路线图状态
   - 同步清理了 `组件资产总表` 与产品化路线图里仍停留在历史阶段的描述，例如 `ReadyBadge` 残留、第二轮成熟度拉齐仍被写成“目标”而不是“已完成收口”。
   - 这类同步的价值在于让后续推广判断基于真实现状，而不是基于已经过期的阶段口径。
23. 管理摘要与执行清单
   - 进一步把管理摘要和执行清单中的“第二梯队拉齐”表述更新为更贴近现状的“稳定增强梯队资产化”，强调后续重点已经从单纯补组件切到模板、文档和推广资料经营。
   - 这类口径调整能帮助团队在推广前把资源投向更正确的方向，而不是继续按旧阶段目标重复投入。
24. `SvgIcon / ProBreadCrumb`
   - 给这两个轻组件补齐了更一致的接入体验：`SvgIcon` 现在也支持显式 `data-testid`，`ProBreadCrumb` 则补了根容器 `className / style` 和显式测试锚点覆盖能力。
   - 这类增强很轻，但很适合推广前收尾，因为它们能减少业务页面再包壳、再二次封装的概率，让基础层更像真正可复用的库组件。

这轮补充再次验证了一个结论：推广前的组件治理，真正该做的不是一味加能力，而是把逻辑 bug、类型安全、默认语义和示例契约一起收紧，让组件在业务侧更可信。

### 5.3 还没有完全承接：业务验证和推广经验

React 当前最关键的短板不是技术实现，而是缺少真实业务反馈。

这会直接导致三个问题：

1. 很多组件虽然“看起来设计正确”，但还没有被业务复杂场景检验。
2. 组合模板是否真能降低业务接入成本，还没有真实证据。
3. 组件边界、默认行为、扩展协议是否真够稳，还需要试点验证。

因此，React 当前不能简单定义成“成熟组件库”，只能定义成“进入产品化和试点准备阶段的组件库”。

## 6. React 组件库当前到底处于什么阶段

### 6.1 阶段判断

建议将 React 当前阶段定义为：

**L2.5 - 基础建设完成后的产品化准备阶段。**

可用下面四段来理解：

1. `L1 概念验证期`
   - 能证明方向可行，但资产和治理都不完整。
2. `L2 基础建设期`
   - 工程底盘、组件结构、测试和文档开始成形。
3. `L2.5 产品化准备期`
   - 组件库已可持续开发，已有高价值组件和治理体系，但还未经过业务规模验证。
4. `L3 推广可用期`
   - 有试点项目、接入模板、真实反馈和可复制推广经验。

React 当前明显已经超过 L2，但还没有达到 L3。

### 6.2 为什么不是更早阶段

因为以下事情已经完成：

1. 不是单包临时仓库，而是成熟的 monorepo 结构。
2. 不是只有组件代码，还有公共包、demo、测试、Storybook、CI、发布和非功能治理。
3. 不是只做了简单控件，而是已经把 `ProTable / ProForm / DynamicForm` 做成主线组件。

### 6.3 为什么也不是更晚阶段

因为以下事情还没有完成：

1. 没有 1 到 2 个真实业务试点作为证据。
2. 没有持续的消费端反馈闭环。
3. 复杂组件虽然已增强，但“推广级场景模板”还在补。
4. 组件库的真正价值还主要靠内部判断，而不是业务口碑证明。

## 7. Vue 对 React 的高价值输入清单

### 7.1 直接可迁移的输入

1. 高价值组件优先级排序
2. 组件命名和分类体系
3. `dataTestid` 与可测性策略
4. 测试文件组织方式
5. Storybook 组件覆盖习惯
6. 样式令牌和主题经验
7. 组件 README / Story / 测试三位一体的维护习惯

### 7.2 需要“转译”后才能吸收的输入

1. Vue `slots` 体系，需要转成 React 的 `children / render props / registry`
2. Vue `v-model` 体系，需要转成 React 的受控/非受控协议
3. Vue `withInstall` 安装方式，在 React 中不再直接成立
4. Vue 的 `Element Plus` 组件思路，需要根据 Ant Design 的能力边界重做封装
5. Vue 的局部历史模式，例如 `index.vue`、局部样式写法，不能原样继承

### 7.3 不应照搬的部分

1. Vue 技术栈特有的安装和注册心智
2. 历史包袱式目录模式
3. 单文件持续堆复杂逻辑的实现方式
4. 只看单组件、忽视组合模板的文档方式

## 8. 当前主要风险与迁移难点

### 8.1 最大风险不是“做不出来”，而是“没有被证伪过”

如果没有业务试点，React 组件库会长期停留在：

1. 工程层面看起来很完整
2. 文档层面看起来很合理
3. 但业务层面还没有真正可信

这是当前最需要跨过去的一步。

### 8.2 高复杂组件仍然是主要风险区

即使当前已经有首轮产品化增强，以下组件仍然应视为长期经营对象，而不是“已完成”：

1. `ProTable`
2. `ProForm`
3. `DynamicForm`
4. `SearchForm`
5. `BatchUpload`
6. `SideBar / ProNavigation / ProTree` 的组合场景

### 8.3 React 侧还面临三类现实难点

1. Ant Design 与 Element Plus 的组件心智并不完全一致，不能靠名称对齐解决问题。
2. React 当前使用的基础版本和一些历史兼容约束，仍会带来 warning 和升级成本。
3. 组合模板、接入文档、边界说明虽然在补，但还没完全达到“业务拿来就用”的成熟度。

## 9. 后续开发建议

### 9.1 第一优先级：用业务试点证明阶段升级

React 从 L2.5 进入 L3，最关键的动作不是再补几个基础组件，而是：

1. 选 1 到 2 个真实业务页面做试点。
2. 让 `SearchForm + ProTable`、`ProForm + ProDialog/ProDrawer`、`DynamicForm + ProCard`、`SideBar + ProNavigation + ProPageHeader` 真正落地。
3. 把接入问题、边界问题和改造成本收集成反馈闭环。

### 9.2 第二优先级：继续经营标杆组件

1. `ProTable`
   - 持续补高风险场景测试、业务级 demo 和查询协议说明。
2. `ProForm`
   - 继续沉淀 schema、联动、只读态、扩展机制的最佳实践。
3. `DynamicForm`
   - 继续沉淀复杂录入、布局和业务模板。

### 9.3 第三优先级：把“页面模板”当产品资产经营

后续不应只维护单组件文档，还要把以下组合当成一等资产：

1. `SearchForm + ProTable`
2. `ProTree + ProTable`
3. `ProForm + ProDialog`
4. `ProForm + ProDrawer`
5. `DynamicForm + ProCard`
6. `SideBar + ProNavigation + ProPageHeader`

### 9.4 第四优先级：持续吸收 Vue 的经验，而不是只做一次性对照

建议建立一个长期协同口径：

1. Vue 侧新出现高价值场景时，React 评估是否吸收。
2. React 侧新沉淀的工程治理能力，Vue 侧评估是否借鉴。
3. 两边的对齐不以“组件名一样”为终点，而以“业务价值一致、接入体验更优”为终点。

## 10. 最终判断

### 10.1 对 Vue 库的最终判断

Vue 组件库是 React 二开的价值地基。它给 React 提供的最重要输入，不是代码拷贝模板，而是：

1. 被业务验证过的组件优先级
2. 被业务验证过的页面场景抽象
3. 被实践证明可行的规范、测试和交付方式
4. 哪些能力值得长期经营的经验判断

### 10.2 对 React 库的最终判断

React 组件库当前已经完成“能不能做”的问题，正在面对“能不能被业务真正采用”的问题。

因此它的当前阶段应明确判断为：

**一个已经具备企业级底盘、完成首轮高价值组件建设、但尚处于业务试点前夜的 React 组件库。**

### 10.3 对后续工作的最终要求

从现在开始，判断 React 组件库发展阶段，不能再只看：

1. 新增了多少组件
2. Storybook 有多少页面
3. 测试有多少条

而要重点看：

1. 是否承接了 Vue 真正有价值的业务场景能力
2. 是否形成了可复制的页面级模板
3. 是否有真实业务试点
4. 是否能把试点反馈持续沉淀回组件库

只有这四点成立，React 组件库才算真正进入“推广可用期”。

## 11. 关联文档

1. `docs/组件资产总表.md`
2. `docs/react-component-library-productization-roadmap.md`
3. `docs/quality-gates.md`
4. `docs/release-strategy.md`
5. `docs/history/vue-to-react-mapping.md`
6. `docs/history/vue-element-plus-secondary-development-analysis.md`
7. `docs/推广前总评与分层结论.md`
