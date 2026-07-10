# Project Lessons

本文件记录用户纠正、复盘结论和可复用踩坑规则。只记录未来仍可能影响 agent 行为的内容。

## Lessons

### 1. `createTestId` 的 `normalizeSegment` 会合并连字符

`@cvicse/react-utils` 的 `createTestId(scope, name)` 内部对 scope 和 name 都做 `normalizeSegment`，其中 `/[^a-z0-9]+/g` 会把 `--` 合并为 `-`。

**影响**：当一个组件把 `createTestId(scope, 'search-form')` 的结果（如 `pro-table--search-form`）传给子组件的 `dataTestid`，子组件内部再套一层 `createTestId`，scope 被规范化为 `pro-table-search-form`（单 `-`）。测试中引用内嵌组件的 testid 时，要注意这个规范化效果。

**触发场景**：ProTable 嵌套 SearchForm，测试中需要定位 SearchForm 内按钮的 testid。

### 2. React 18 批处理下不要用 ref 标志做 effect 跳过

`setCurrent(1)` 后立即设 `skipRef.current = true` 来阻止 effect 中的请求，在 React 18 批处理时序下不可靠——effect 可能在 `skipRef` 被设置之前就已经被调度了。

**推荐方案**：用条件分支——`current === 1` 时直接调用（因为 setCurrent 不触发 effect），`current !== 1` 时只 `setCurrent` 让 effect 负责唯一的请求。这种「要么你发、要么 effect 发」的互斥模式比 ref 标志更可靠。

### 3. `useCallback` 依赖 state 会导致 mount 阶段 effect 多次触发

`runRequest` 的 `useCallback` 依赖了 `current`（state）。effect 同时依赖 `current` 和 `runRequest`。mount 阶段如果 `current` 的初始渲染和 `runRequest` 引用的稳定化不在同一个渲染周期内完成，effect 可能在 mount 阶段被触发多次。测试中不应假设初始 mount 只触发一次 request——用 `atLeast(1)` 或基线比较策略。
