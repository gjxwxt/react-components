# React 组件库产品化路线图

更新时间：2026-03-25

## 1. 当前提案（Why / What / Impact）

### Why

1. 当前组件库已经完成基础建设与首轮高价值组件交付，下一阶段的主要矛盾不再是“有没有组件”，而是“组件是否足够稳定、可信、易接入、可推广”。
2. Vue 组件库已经在公司内部推广，说明真正有价值的不是组件数量，而是被业务验证过的二开场景能力与团队协作经验。
3. React 组件库已经具备更完整的工程治理底盘，但尚缺真实业务接入，需要把“能力建设”推进到“推广准备”和“试点落地”。
4. 后续工作不应再按零散组件开发推进，而应围绕标杆组件、标准场景模板、试点接入和文档治理协同推进。

### What

1. 以 `ProTable / ProForm / DynamicForm` 为核心标杆，完成 Vue 高价值二开能力在 React 的持续吸收与产品化增强。
2. 以 `SearchForm / BatchUpload / ProECharts / SideBar / ProNavigation` 为第二梯队，完成成熟度拉齐与推广案例沉淀，并将树形页面主线收口到 `ProTree`。
3. 从单组件文档推进到组合场景文档，沉淀“搜索表格、弹层表单、动态明细、导航页、详情页”等企业级模板。
4. 建立业务试点、文档同步、能力分层和反馈闭环机制，让 React 组件库从“可交付”走向“可推广”。

### Impact

1. 对研发：后续开发、评审和增强有明确优先级，不再只盯单点组件实现。
2. 对业务：接入时看到的不只是 API，而是可直接复用的场景方案、边界说明和升级路径。
3. 对团队：Vue 已有推广经验可以结构化反哺 React，React 新增的企业级治理能力也能反向沉淀为跨库方法论。

## 2. 阶段目标

1. `P0`：建立 React 与 Vue 二开价值对齐主线文档，并与资产总表、L3 矩阵、路线图保持同步。
2. `P1`：完成 3 个标杆组件和 6 个第二梯队组件的成熟度拉齐，形成可推广的场景模板。
3. `P2`：推动 1 到 2 个业务试点接入，建立真实反馈闭环。
4. `P3`：形成企业级组件库的长期经营机制，包括成熟度分层、推广度量、版本升级与文档同步机制。

## 3. 工作模型

### 3.1 基线层

1. 保证核心业务能力、主要交互语义、接入方式和兼容边界稳定。
2. 保证 lint、typecheck、test、API 兼容检查、构建和发布门禁可重复执行。
3. 保证组件资产、路线图、兼容边界和主线分析文档持续同步。

### 3.2 增强层

1. 用标杆组件沉淀配置化、联动、只读态、批量动作、列配置、动态明细等高价值模式。
2. 用组合模板沉淀企业级页面方案，而不是只沉淀单组件。
3. 持续推进 a11y、包体积、warning 治理、Demo 质量与推广资料完善。

## 4. 当前能力分层

### 4.1 标杆梯队

1. `ProForm`
2. `DynamicForm`
3. `ProTable`

### 4.2 稳定增强梯队

1. `SearchForm`
2. `ProDrawer`
3. `ProSelect`
4. `BatchUpload`
5. `ProECharts`
6. `SideBar`
7. `ProNavigation`
8. `ProTree`（树形页面主线）

### 4.3 基础稳定梯队

1. `ProButton`
2. `ProCard`
3. `ProDialog`
4. `ProAlert`
5. `ProEllipsis`
6. `ProBreadCrumb`
7. `ProSteps`
8. `HeaderTags`
9. `ProPageHeader`
10. `ProDescription`
11. `Grid`
12. `SvgIcon`

### 4.4 基础设施能力

1. `ProConfigProvider`
2. `ReadyBadge`
3. `charts` 子路径导出
4. `@cvicse/utils / @cvicse/style-base / @cvicse/icons` 公共包体系

## 5. 近期执行重点

1. 发布并维护 `docs/react-vs-vue-secondary-development-value-analysis.md`，作为后续对齐与规划底稿。
2. 补齐 `ProTable / ProForm / DynamicForm` 的业务级 demo、推广说明和边界示例。
3. 建立组件组合模板，优先沉淀：
   - `SearchForm + ProTable`
   - `ProForm + ProDialog / ProDrawer`
   - `DynamicForm + ProCard`
   - `SideBar + ProNavigation + ProPageHeader`
4. 选择并推动至少 1 个业务试点方向，尽快拿到真实反馈。
5. 继续推进 warning inventory、a11y 基线和样式治理第二波。

## 6. 度量指标

1. L3 标杆组件占比
2. 第二梯队组件的推广案例覆盖度
3. 高价值组件测试通过率与回归稳定性
4. Storybook / Demo 对关键场景模板的覆盖度
5. API 兼容检查通过率
6. 非功能基线趋势：包体积、warning 数量、a11y 基线
7. 业务试点接入数与接入反馈闭环完成度

## 7. 关联文档

1. `docs/react-vs-vue-secondary-development-value-analysis.md`
2. `docs/组件资产总表.md`
3. `docs/l3-benchmark-matrix.md`
4. `docs/quality-gates.md`
5. `docs/api-compatibility-boundaries.md`
6. `docs/release-strategy.md`
