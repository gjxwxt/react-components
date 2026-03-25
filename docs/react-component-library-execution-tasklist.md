# React 组件库下一阶段执行任务清单

更新时间：2026-03-25

## 1. 使用说明

本清单用于把 `docs/react-vs-vue-secondary-development-value-analysis.md` 中的结论拆成可执行任务，供后续版本规划、排期和验收使用。

执行原则：

1. 优先做能直接提升推广价值和业务接入价值的事项。
2. 优先做高价值组件和高频组合场景，不按组件数量平均用力。
3. 每个任务完成后，必须同步更新相关文档。

## 2. P0：当前必须启动

### 2.1 标杆组件推广资产补齐

1. `ProTable`
- 补业务级 Storybook / Demo 场景。
- 补“推荐场景 / 边界说明 / 不推荐场景”。
- 补“搜索 + 表格”标准组合说明。

2. `ProForm`
- 补复杂联动、只读态、组件注册表典型案例。
- 补标准 schema 示例和最佳实践。
- 补业务常见配置模板。

3. `DynamicForm`
- 补动态明细录入、行级校验、只读态示例。
- 补典型业务模板。
- 补 ref API 和受控/非受控用法说明。

### 2.2 组合模板文档建设

已完成：

1. `SearchForm + ProTable` 标准模板。
2. `TreeFilter + ProTable` 左树右表模板。
3. `ProForm + ProDialog` 标准模板。
4. 页面级详情 / 编辑模板。
5. `SideBar + ProNavigation + ProPageHeader` 页面级导航模板。
6. 企业级页面模板索引。

待补齐：

1. `DynamicForm + ProCard` 动态明细录入模板。
2. 真实请求版页面容器模板。
3. 更复杂的高级筛选版模板。

### 2.3 试点准备

1. 选 1 个最适合 React 接入的业务试点场景。
2. 明确试点目标：验证组件接入成本、组合能力、边界问题和样式适配成本。
3. 输出试点接入前准备清单。

## 3. P1：近期重点任务

### 3.1 第二梯队组件成熟度拉齐

1. `SearchForm`
- 标准化与 `ProTable / ProForm` 的协同协议。
- 补列表页推荐用法。

2. `BatchUpload`
- 补文件协议模板。
- 补错误态、重试态和完成态案例。
- 补接入文档。

3. `ProECharts`
- 补典型业务图表模板。
- 补性能边界与接入建议。

4. `SideBar`
- 补复杂导航信息架构示例。
- 补主题变量、选中态、折叠态最佳实践。

5. `ProNavigation`
- 补和 `SideBar / HeaderTags / ProPageHeader` 联动案例。
- 补页面级导航模板说明。

6. `TreeFilter`
- 补“左树右表”组合示例。
- 补树筛选与表格联动的推荐用法。

### 3.2 质量治理任务

1. 继续治理菜单链路 warning inventory。
2. 推进样式治理第二波，优先处理 `DynamicForm / ProPageHeader / TreeFilter`。
3. 补关键组件 a11y 基线验证。
4. 补语义化逃生舱类名规范相关测试。
5. 页面模板 Storybook 统一纳入回归抽查范围。

## 4. P2：中期任务

### 4.1 推广与反馈闭环

1. 建立试点接入反馈记录模板。
2. 建立常见问题、接入坑位和升级说明。
3. 建立版本兼容公告机制。

### 4.2 资产经营机制

1. 建立组件成熟度分层维护机制。
2. 建立推广度量指标维护机制。
3. 建立跨组件组合文档经营机制。

### 4.3 跨库协同

1. Vue 新增高价值能力时，React 评估是否同步吸收。
2. React 新增基础设施能力时，Vue 评估是否可借鉴。
3. 建立跨库差异登记机制，避免长期漂移。

## 5. 任务优先级建议

### 5.1 第一批建议先做

1. `ProTable` 推广资料补齐。
2. `ProForm` 最佳实践补齐。
3. `DynamicForm` 业务模板补齐。
4. 试点场景选择。
5. 页面模板 Storybook 演示收集业务反馈。

### 5.2 第二批建议跟进

1. `BatchUpload / ProECharts / DynamicForm` 组合案例。
2. warning、a11y、样式治理。
3. 接入手册与 FAQ。

## 6. 验收规则

每项任务完成后，至少检查以下内容：

1. 代码是否完成。
2. 测试或 Storybook 是否补齐。
3. 主线分析文档是否需要更新。
4. 资产总表、路线图、兼容边界文档是否需要同步。
5. 是否形成了可推广的说明材料，而不只是实现代码。

## 7. 关联文档

1. `docs/react-vs-vue-secondary-development-value-analysis.md`
2. `docs/react-component-library-productization-roadmap.md`
3. `docs/enterprise-page-template-index.md`
4. `docs/组件资产总表.md`
5. `docs/l3-benchmark-matrix.md`
