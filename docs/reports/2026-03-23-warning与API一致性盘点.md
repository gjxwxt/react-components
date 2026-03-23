# 2026-03-23 Warning 与 API 一致性盘点

## 1. 盘点范围

1. React16 + antd 菜单链路 warning（`ProNavigation` / `SideBar` / `HeaderTags`）
2. 组件库 API 一致性（命名、测试、Storybook、受控/非受控）

## 2. Warning Inventory（含溯源）

### 2.1 复现命令

```bash
pnpm --filter @cvicse/components test -- side-bar pro-navigation header-tags
```

### 2.2 复现告警

测试环境（jsdom）下可复现：

- `Warning: Can't perform a React state update on an unmounted component.`

### 2.3 告警来源区分（本次补充）

我们将告警分为两类：

1. 可过滤的测试噪声：第三方内部异步更新导致（典型是 antd Menu/Dropdown + rc-overflow 链路）。
2. 必须修复的真实问题：我们组件内存在异步 `setState` 且缺 cleanup。

本次溯源依据：

1. warning 栈主链路落在 `Menu / Dropdown / rc-overflow`，无我们组件具体业务逻辑函数名。
2. 对 `ProNavigation` / `SideBar` / `HeaderTags` 源码排查后，未发现 `setTimeout`、订阅、事件监听等异步任务清理缺失点。
3. 菜单相关测试全部通过，行为无功能回归。

结论：

- 当前该 warning 归类为“React16 + antd(v5) 在测试环境的已知噪声”。
- 但不等于永久豁免。若后续出现带有我们组件函数栈的同类 warning，需按真实 bug 流程处理。

### 2.4 已落地治理

在 `packages/components/src/__tests__/setup.ts` 做定向过滤（仅该文案），并保持整次测试进程有效，避免 `afterAll` 还原后异步日志外泄。

## 3. API 一致性盘点

### 3.1 `dataTestid` / `data-testid` 双轨问题（补执行路径）

现状：

1. 组件接口多数定义 `dataTestid`，内部统一转换为 DOM `data-testid`。
2. 部分组件额外暴露 `'data-testid'` 直传，形成双轨。

风险：

1. 接入方不清楚优先使用哪一个。
2. API 文档和类型提示不统一时容易形成新债。

执行方案（可直接落地）：

1. 规范主轨：对外统一推荐 `dataTestid`。
2. 兼容副轨：保留 `'data-testid'` 过渡期支持。
3. 类型驱动收敛：在组件 Props 的 `'data-testid'` 字段添加 `@deprecated` JSDoc，提示迁移到 `dataTestid`。
4. 文档同步：README 与 Storybook 参数表同步注明“`data-testid` 为兼容项”。

当前进度（2026-03-23）：

1. `batch-upload / grid / pro-echarts / pro-select / pro-table / search-form / side-bar / tree-filter` 已完成 `@deprecated` 标注。
2. 运行结果：`pnpm --filter @cvicse/components typecheck` 通过，相关组件测试通过。

### 3.2 Storybook 与测试覆盖

1. `packages/components/src` 下目录组件均已有 `__tests__` 覆盖。
2. `packages/components/stories` 对主组件清单已有对应 stories。
3. 当前短板是“场景深度”，不是“有无覆盖”。

### 3.3 受控/非受控边界

抽样组件（`ProTable` / `ProForm` / `SearchForm` / `BatchUpload`）已具备受控/非受控边界。  
后续继续检查：

1. `onChange` 与 `onXxxChange` 的语义一致性；
2. 默认值与 reset 行为在 demo 场景的体验一致性。

## 4. 下一步执行序

1. 先提交本次 warning 溯源与过滤收敛。
2. 再执行 `data-testid` 弃用标注（`@deprecated`）+ 文档主轨统一。
3. 最后交由 Claude 做全库一致性复评（命名、文档、受控边界）。
