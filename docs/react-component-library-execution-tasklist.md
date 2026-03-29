# React 组件库下一阶段执行清单

更新时间：2026-03-27

## 1. 文档定位

本清单只从 React 组件库自身建设出发，不把“业务试点是否启动”作为前置条件。

目标是把当前组件库从：

**基础建设完成 + 首轮高价值组件交付完成**

推进到：

**标杆组件稳定、组合模板成熟、治理链路完整、可随时承接业务接入**

本文档用于指导后续排期、验收和文档同步，避免继续按“补几个组件”推进。

## 2. 当前阶段与总目标

### 2.1 当前阶段

当前阶段判断为：

**L2.5 - 基础建设完成后的产品化准备阶段**

依据见：

1. `docs/react-vs-vue-secondary-development-value-analysis.md`
2. `docs/react-component-library-productization-roadmap.md`
3. `docs/组件资产总表.md`

### 2.2 下一阶段总目标

下一阶段不追求“组件数量增长”，重点追求四件事：

1. 把 `ProTable / ProForm / DynamicForm` 经营成真正的标杆组件。
2. 把已经进入“推广可用”的稳定增强梯队继续收成可复制的接入资产。
3. 把页面级组合模板沉淀成正式资产。
4. 把质量治理、文档治理和成熟度分层做实。

## 3. 里程碑划分

### 3.1 M1：标杆组件加固

目标：让高价值复杂组件从“已实现”进入“稳定可推广”。

范围：

1. `ProTable`
2. `ProForm`
3. `DynamicForm`

### 3.2 M2：稳定增强梯队资产化

目标：让高频组合组件从“稳定增强”进入“模板可复用、文档可落地、接入可推广”。

范围：

1. `SearchForm`
2. `ProTree / TreeFilter` 收口
3. `BatchUpload`
4. `SideBar`
5. `ProNavigation`
6. `ProECharts`

### 3.3 M3：模板资产化

目标：不再只维护单组件，而是正式经营页面级组合模板。

范围：

1. `SearchForm + ProTable`
2. `ProTree + ProTable`
3. `ProForm + ProDialog`
4. `ProForm + ProDrawer`
5. `DynamicForm + ProCard`
6. `SideBar + ProNavigation + ProPageHeader`

### 3.4 M4：治理与长期经营

目标：把质量、文档、成熟度和变更同步机制固化下来。

范围：

1. warning 治理
2. a11y 基线
3. 样式治理第二波
4. API/文档/资产总表同步
5. 组件成熟度分层

## 4. P0：立即启动

### 4.1 标杆组件专项

#### 4.1.1 `ProTable`

必须完成：

1. 梳理并固化查询协议，包括搜索入参、分页、排序、筛选和刷新行为约定。
2. 梳理并固化列配置协议，包括列显隐、顺序、持久化和默认行为。
3. 强化与 `SearchForm`、`ProTree` 的组合边界，不再只维护单组件 story。
4. 补齐高风险场景测试：
   - 列显隐与持久化
   - 搜索条件变化后的分页重置
   - 批量选择上下文
   - 刷新与空态
5. 补齐业务级 demo 与边界说明。

完成标准：

1. 有单组件文档。
2. 有组合模板示例。
3. 有高风险回归测试。
4. 有“推荐场景 / 不推荐场景 / 边界说明”。

#### 4.1.2 `ProForm`

必须完成：

1. 固化 schema 设计约定，包括字段结构、默认值、校验、布局和按钮区协议。
2. 补齐复杂联动范式，包括字段依赖、显隐切换、只读态和 render 扩展。
3. 梳理 `componentRegistry` 使用规范，明确哪些扩展方式是主路径。
4. 补齐异步 options、复杂默认值和回填场景示例。
5. 补齐最佳实践文档与业务模板。

完成标准：

1. 有标准 schema 示例。
2. 有复杂联动 story。
3. 有只读态与详情态说明。
4. 有字段扩展协议说明。

#### 4.1.3 `DynamicForm`

必须完成：

1. 补齐动态明细录入类模板，包括增删行、只读态、校验和受控模式。
2. 梳理 ref API、受控/非受控 API 和依赖联动边界。
3. 补齐复杂布局、分组录入和典型业务模板。
4. 明确哪些能力属于当前范围，哪些能力先不做，例如拖拽排序、超复杂表格编辑。
5. 补齐复杂场景测试。

完成标准：

1. 有业务模板示例。
2. 有 ref API 文档。
3. 有受控/非受控使用说明。
4. 有复杂录入测试样例。

### 4.2 页面模板专项

必须完成：

1. 补齐 `DynamicForm + ProCard` 模板文档与 story。
2. 复核并统一现有模板文档口径：
   - `SearchForm + ProTable`
   - `ProTree + ProTable`
   - `ProForm + ProDialog`
   - 页面级详情 / 编辑模板
   - 页面级导航模板
3. 为每个模板补统一结构：
   - 适用场景
   - 组成组件
   - 推荐交互
   - 扩展点
   - 不推荐场景

完成标准：

1. 模板能在 Storybook 或 demo 中直接演示。
2. 模板文档结构统一。
3. 模板和组件主文档互相可追溯。

### 4.3 文档同步专项

必须完成：

1. 将本清单与以下文档保持同步：
   - `docs/react-vs-vue-secondary-development-value-analysis.md`
   - `docs/react-component-library-productization-roadmap.md`
   - `docs/组件资产总表.md`
2. 明确后续规则：组件能力变化时，优先更新资产总表和主线分析文档。
3. 为标杆组件增加“组件定位与边界”文档入口。

## 5. P1：近期重点

### 5.1 第二梯队组件拉齐

#### 5.1.1 `SearchForm`

任务：

1. 与 `ProTable` 的协同协议标准化。
2. 与 `ProForm` 的字段心智对齐，减少两套 schema 认知。
3. 补高级筛选、折叠区、展开区的推荐布局。
4. 补列表页推荐模板。

#### 5.1.2 `TreeFilter`

任务：

1. 直接明确树形场景主线能力为 `ProTree`，不再继续把 `TreeFilter` 作为长期主力组件经营。
2. 将左树右表模板正式切到 `ProTree + ProTable`。
3. 将 `TreeFilter` 收口为轻量下拉筛选能力，并与 `ProTreeSelect` 命名/职责对齐。
4. 梳理哪些现有 story、模板、文档需要从 `TreeFilter` 迁移到 `ProTree`。

#### 5.1.3 `BatchUpload`

任务：

1. 补文件协议模板。
2. 补失败、重试、完成态说明。
3. 补异常链路和接入建议。

#### 5.1.4 `SideBar`

任务：

1. 补复杂导航信息架构示例。
2. 梳理主题变量、折叠态、选中态和菜单层级规范。
3. 继续清理 warning inventory。

#### 5.1.5 `ProNavigation`

任务：

1. 补与 `SideBar / HeaderTags / ProPageHeader` 的组合模板。
2. 补顶部导航推荐交互与状态协议。
3. 统一页面级导航文档口径。

#### 5.1.6 `ProECharts`

任务：

1. 补典型业务图表模板。
2. 补性能边界、空态、加载态与 resize 约定。
3. 补按需引入建议，与 `charts` 子路径导出形成闭环。

### 5.2 样式与质量治理

必须完成：

1. 推进样式治理第二波，优先处理：
   - `DynamicForm`
   - `ProPageHeader`
   - `ProTree` 主线样式
2. 继续做 React16 + antd 菜单链路 warning inventory 定性。
3. 补关键模板与高风险组件 a11y 基线。
4. 补语义化逃生舱类名规范对应测试。
5. 将页面模板纳入固定回归抽查范围。

## 6. P2：中期建设

### 6.1 新高价值能力预研

优先预研：

1. `ProTree`
2. 表格周边协议化能力进一步下沉
3. 表单字段生态扩展能力

原则：

1. 不为了补数量立项。
2. 只有能提升页面级复用价值的能力才进入主线。
3. 新能力进入前，先写清楚与现有标杆组件的关系。

### 6.2 成熟度经营机制

必须完成：

1. 建立统一成熟度分层：
   - 基础稳定
   - 稳定增强
   - 标杆组件
   - 模板资产
2. 建立状态变更规则，组件升级或降级时同步更新资产总表。
3. 建立“适用场景 / 不推荐场景 / 边界说明”统一模板。

### 6.3 跨库协同机制

必须完成：

1. Vue 侧新增高价值场景时，React 评估是否吸收。
2. React 侧新增治理能力时，评估是否能沉淀成跨库方法论。
3. 建立差异登记，避免 Vue/React 长期漂移但无人跟踪。

## 7. 优先级排序

### 7.1 第一批先做

1. `ProTable` 协议与测试补齐
2. `ProForm` schema 与联动范式补齐
3. `DynamicForm` 业务模板与 API 边界补齐
4. `DynamicForm + ProCard` 模板资产补齐
5. 模板文档统一口径

### 7.2 第二批跟进

1. `SearchForm / TreeFilter` 组合能力拉齐
   说明：树形页面组合主线按 `ProTree + ProTable` 推进。
2. `SideBar / ProNavigation` 页面导航模板拉齐
3. `BatchUpload / ProECharts` 推广资料补齐
4. 样式治理第二波与 warning inventory

### 7.3 第三批推进

1. `ProTree` 预研与边界定义
2. 成熟度分层机制落地
3. 跨库协同机制落地

## 8. 并行执行拆分建议

### 8.1 当前 git 工作区判断

当前工作区存在两类未提交改动：

1. 规划文档线
2. `ProTree / TreeFilter / 左树右表模板` 功能线

因此当前不建议直接提交统一 commit，原因是：

1. 文档规划和树组件演进不是同一类改动。
2. 树线仍在演进中，提前绑定 commit 会增加后续拆分成本。
3. 当前更适合先按工作包收口，再分别提交功能与文档。

建议：

1. 先完成树线方向确认与收口。
2. 再按“树线功能提交”和“规划/文档提交”拆分。

### 8.2 第一批可并行工作包

#### 工作包 A：`ProTable`

范围：

1. 查询协议固化
2. 列配置协议固化
3. 与 `SearchForm` 的组合边界
4. 高风险回归测试
5. `ProTable` 文档与 story

产出物：

1. 代码
2. 测试
3. Storybook
4. 组件边界文档

#### 工作包 B：`ProForm`

范围：

1. schema 协议固化
2. `componentRegistry` 规范固化
3. 复杂联动范式
4. 异步 options / 回填
5. 只读态 / 详情态
6. 最佳实践文档

产出物：

1. 代码
2. 测试
3. Storybook
4. 最佳实践文档

#### 工作包 C：`DynamicForm`

范围：

1. API 边界固化
2. 动态明细录入模板
3. 复杂布局 / 分组录入
4. 依赖联动与复杂校验
5. 回归测试

产出物：

1. 代码
2. 测试
3. Storybook
4. 模板文档

#### 工作包 D：`ProTree` 树线收口

范围：

1. 明确 `ProTree` 为树形页面主线组件
2. 将左树右表模板正式切到 `ProTree + ProTable`
3. 将 `TreeFilter` 收缩为轻量树下拉筛选能力
4. 更新树线相关 story、模板和文档口径

产出物：

1. 代码
2. Storybook
3. 模板文档
4. 资产说明

说明：

1. 该工作包应单独推进，不和其它组件混做。
2. 该工作包完成前，不继续扩写旧 `TreeFilter + ProTable` 主线资料。

#### 工作包 E：低冲突推广资产补齐

范围：

1. `SearchForm`
2. `BatchUpload`
3. `SideBar`
4. `ProNavigation`
5. `ProECharts`

产出物：

1. Storybook
2. 模板文档
3. 推荐场景 / 边界说明

说明：

1. 该工作包主要补文档、模板和示例。
2. 原则上不阻塞标杆组件主线。

### 8.3 推荐并行方式

如果使用多子 agent / 多人并行，推荐这样拆：

1. 一个执行单元负责 `ProTable`
2. 一个执行单元负责 `ProForm`
3. 一个执行单元负责 `DynamicForm`
4. 主线执行单元负责 `ProTree` 树线收口
5. 一个执行单元负责 `SearchForm / BatchUpload / SideBar / ProNavigation / ProECharts` 的模板与文档沉淀

### 8.4 串行依赖关系

以下内容必须串行：

1. `ProTable` 组合模板晚于查询协议和列协议
2. `ProForm` 联动、异步 options、只读态晚于 schema 协议
3. `DynamicForm` 模板与复杂布局晚于 API 边界
4. `ProTree + ProTable` 模板晚于树线方向正式收口
5. 最终文档统一与资产总表更新晚于各工作包完成

### 8.5 建议执行顺序

1. 先并行启动：
   - `ProTable` 协议任务
   - `ProForm` 协议任务
   - `DynamicForm` API 边界任务
   - `ProTree` 树线收口
2. 再并行启动：
   - `ProTable` 组合模板与测试
   - `ProForm` 联动/异步 options/只读态
   - `DynamicForm` 模板/布局/联动
   - 第二梯队组件模板和文档沉淀
3. 最后统一完成：
   - 回归测试
   - 文档口径统一
   - 资产总表与路线图同步

## 9. 验收规则

每项任务完成后，至少检查以下内容：

1. 组件能力是否真正落地，而不是只补了描述。
2. Storybook 或 demo 是否覆盖到对应场景。
3. 测试是否覆盖关键风险点。
4. 相关文档是否同步更新。
5. 资产总表中的状态是否需要调整。
6. 是否形成了可复用的模板、规范或协议，而不是一次性实现。

## 10. 关联文档

1. `docs/react-vs-vue-secondary-development-value-analysis.md`
2. `docs/react-component-library-productization-roadmap.md`
3. `docs/组件资产总表.md`
4. `docs/enterprise-page-template-index.md`
5. `docs/l3-benchmark-matrix.md`
6. `docs/quality-gates.md`
