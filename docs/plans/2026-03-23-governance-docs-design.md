# 治理文档补齐设计

日期：2026-03-23

## 1. 背景

组件库已经完成首轮基础建设与高价值组件产品化增强，但历史任务清单中的部分治理事项仍停留在旧背景文档中，尚未转化为当前 React 组件库主线文档的一部分。

## 2. 目标

1. 将历史治理事项映射为当前主线治理文档。
2. 不新增大量平行文档，优先复用现有文档体系。
3. 为后续第二轮组件成熟度拉齐与非功能治理提供统一底稿。

## 3. 设计决策

### 3.1 文档落点

1. 提案（Why / What / Impact）收敛到 `docs/react-component-library-productization-roadmap.md`
2. 范围与回滚策略收敛到 `docs/release-strategy.md` 与 `docs/quality-gates.md`
3. 组件资产总表独立为 `docs/组件资产总表.md`
4. 自动化门禁与白名单治理收敛到 `docs/quality-gates.md` 与 `docs/api-compatibility-boundaries.md`

### 3.2 设计原则

1. 主线只保留当前 React 组件库治理语义
2. 历史迁移资料继续保留在 `docs/history/`
3. README 只作为入口，不重复展开治理细节

## 4. 实施范围

1. 重写 `README.md`
2. 重写主线治理文档：
   - `docs/react-component-library-productization-roadmap.md`
   - `docs/quality-gates.md`
   - `docs/api-compatibility-boundaries.md`
   - `docs/release-strategy.md`
3. 新增 `docs/组件资产总表.md`

## 5. 后续阶段

1. 第二轮组件成熟度拉齐
2. 非功能治理从观测推进到处理
3. 在复杂组件中补充高价值注释
