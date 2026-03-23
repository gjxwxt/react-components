# React 组件库产品化路线（超越“迁移可用”）

更新时间：2026-03-18

## 1. 战略目标

1. 短期目标（P0）：快速形成可落地的 React 组件能力，支撑业务交付。
2. 中期目标（P1）：在类型安全、可维护性、可测试性上达到生产级标准。
3. 长期目标（P2）：形成可复用、可扩展、可被信任的组件产品体系。

## 2. 两层工作模型

1. 对齐层（Baseline）
- 对齐核心业务能力与交互语义
- 保障迁移可用与接入可控

2. 超越层（Upgrade）
- 引入 React 最佳实践
- 提供比 Vue 版本更强的 DX、质量与扩展能力

## 3. 评估维度与门槛

1. API 设计
- 受控/非受控模式清晰
- 语义命名一致，可预测

2. 类型系统
- 关键 props 具备明确类型边界
- 避免 `any` 扩散，优先使用可推断类型

3. 质量保障
- 每个组件至少具备渲染/交互/回调/边界测试
- Storybook 至少包含 `Basic + Controlled + EdgeCases`

4. 体验与可访问性
- 键盘可达、焦点管理、必要 aria 属性
- 弹层滚动锁定与容器行为可控

5. 可扩展性
- 样式与主题扩展不依赖全局污染
- 组合式用法优先，减少业务层二次封装成本

## 4. 组件分级标准

1. L1（可用级）
- 能跑通核心业务路径
- 基础单测与 Story 覆盖

2. L2（生产级）
- 受控/非受控行为完善
- 边界用例与异常链路覆盖
- 文档与兼容边界齐全

3. L3（标杆级）
- API 稳定、扩展能力强
- a11y 与性能指标可观测
- 可作为后续组件模板

## 5. 近期执行重点

1. 完成 Batch-3 剩余组件（TreeFilter / Grid）并按 L2 验收。
2. 选 2-3 个组件做 L3 标杆（建议：SearchForm、ProDrawer、ProTable）。
3. 在脚手架模板中持续内置 L2/L3 要求（测试、stories、a11y、受控模式）。

### 当前进展

1. 已完成首轮 L3 标杆：`SearchForm / ProDrawer / ProSelect`。
2. 已沉淀首轮能力对照矩阵：`docs/l3-benchmark-matrix.md`。
3. 已完成 `ProTable` 预研原型与能力拆解：`docs/pro-table-pre-research.md`。

## 6. 度量指标（建议）

1. L2 组件占比
2. 关键组件测试覆盖与回归通过率
3. Storybook 有效故事覆盖率
4. 业务接入满意度与问题回流量

## 7. 关联文档

1. `docs/quality-gates.md`
2. `docs/api-compatibility-boundaries.md`
3. `docs/history/migration-scaffold-mvp.md`
4. `docs/history/parallel-evolution-collaboration-strategy.md`
