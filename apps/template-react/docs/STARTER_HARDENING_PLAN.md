# Starter Hardening Plan

## 目标

这份计划服务于 `template-react` 的下一轮收口，目标不是继续堆能力，而是把模板整理成一份**内网项目组愿意长期拿来起项目**的 starter。

本轮的最高优先级是：

1. 内网项目组接手成本低
2. 默认行为安全、清晰、不误导
3. 外网预览能力存在，但不反向绑架 starter 主设计

一句话口径：

- `template-react` 首先是一份企业项目基线
- GitHub Pages、独立模板仓库、外网预览只是交付辅助能力
- 任何外网能力都不能破坏内网 starter 的默认体验

## 当前判断

当前模板已经达到 `V1 可试点` 水平，核心方向不需要推翻：

- 本地路由仍然是真源
- 服务端菜单只影响壳层表现，不运行时注册未知页面
- 不预设根级 `store/`
- `mock / real API` 共用同一套消费模型

但仍有四类问题需要收口：

1. 交付给项目组的内容偏重，平台维护资产和 starter 资产没有完全分层
2. 请求层和按钮权限的默认策略更偏 demo，不够像长期企业基线
3. 壳层组件职责偏集中，后续二开会越来越难改
4. 构建策略目前优先服务外网预览稳定性，还没有回到“内网项目长期增页”的视角

## 本轮强约束

### 1. 内网优先

任何改动都以“项目组拿到仓库后第一周怎么接”为主，不以外网预览效果优先。

### 2. 默认策略不能依赖“后续再配”

如果一个能力是可选的，就不能把模板默认行为设计成“没配也会误导人以为接好了”。

### 3. 不在这一轮做平台化过度设计

这一轮不做：

- CLI 生成器
- 运行时动态注册未知页面
- 全局状态中心化重构
- 为了拆分而拆分的复杂构建 profile

## 决策口径

### 1. 按钮权限默认值

按钮权限是**可选增强能力**，不是模板的强制前提。

因此默认策略定为：

- `off`：默认值，关闭按钮级权限判定，业务项目只做页面级权限时直接可用
- `permissive`：迁移期或 demo 期可选，缺少 `permissionCodes` 时默认放行
- `strict`：明确要做按钮级权限闭环的项目再显式开启

默认值**不是** `strict`。否则大量没有按钮权限设计的项目会一上来就遇到按钮消失的问题。

### 2. 请求错误呈现方式

`401` 继续保持全局登录失效处理。

`403 / 404 / 5xx` 默认不再直接整页跳转，而是优先让页面自己决定如何展示错误。

推荐策略：

- 默认：`inline`
- 显式需要整页异常态的请求：`page`
- 跟随全局默认的请求：`inherit`

这比简单的 `redirectOnError: boolean` 更清晰，也更适合区分以下场景：

- 列表查询失败
- 弹窗提交失败
- 整页详情加载失败
- 壳层上下文加载失败

### 3. 外网预览和内网 starter 的构建策略分开考虑

当前 Pages 预览已经证明：为了稳定部署，必要时可以保守地收敛 chunk。

但这不代表 starter 的长期构建策略应该永久围绕 Pages 设计。

因此本轮约束是：

- 先完成路由懒加载
- 先观察懒加载后的真实产物体积
- 再决定是否继续做更细的 vendor 拆分

不要在这一轮一边保 Pages 稳定、一边激进重拆 chunk。

## 执行顺序

### Phase 1: 交付瘦身

这是第一优先级，先让项目组拿到的仓库更像 starter。

#### 范围

- 调整导出脚本，区分“项目组 starter 资产”和“平台维护资产”
- 收敛导出后的文档目录，只保留项目组真正需要读的内容
- 重新整理模板 README 和 docs 索引

#### 目标状态

项目组拿到独立模板仓库后：

- 能在 10 分钟内找到启动方式、目录规则、路由权限接法
- 不会先看到平台同步、发布流水线、AI 规则这些平台维护内容

#### 建议处理

- 保留：
  - `README.md`
  - `docs/PRODUCT.md`
  - `docs/ARCHITECTURE.md`
  - `docs/PROJECT_STRUCTURE.md`
  - `docs/ROUTING_AND_PERMISSIONS.md`
- 平台侧文档不导出：
  - `TEMPLATE_REPO_SYNC.md`
  - `AI_WORKFLOW.md`
  - `RELEASE_PLAN.md`
- 平台过程文件不导出：
  - `progress.md`
  - `session-handoff.md`
  - `feature_list.json`
- AI 入口只保留一份对项目组真正有帮助的版本，避免 `AGENT.md` / `AGENTS.md` 双入口并存

### Phase 2: 运行时策略收口

这是第二优先级，目标是把模板默认行为改成“长期企业项目默认值”。

#### 范围

- 请求错误呈现方式配置化
- 按钮权限策略配置化
- 页面级权限和按钮级权限语义拆开

#### 目标状态

- 项目只做页面权限时，模板默认可用，不额外出坑
- 项目做按钮权限时，可以显式切换到严格模式
- 普通列表页、表单弹窗不再因为一次接口失败被打到整页异常页

#### 推荐配置

- `api.errorPresentationDefault = 'inline'`
- 请求级可覆盖为：`'inherit' | 'inline' | 'page'`
- `permissions.mode = 'off' | 'permissive' | 'strict'`
- 默认 `permissions.mode = 'off'`

### Phase 3: 壳层和路由可维护性优化

这是第三优先级，目标不是拆得更“高级”，而是让二开更稳。

#### 范围

- 将 `AppShell` 拆成有限几个语义清楚的 hook / 子模块
- 将页面路由改成 `React.lazy` 按页懒加载

#### 强约束

不要把壳层拆成大量零碎 hook。

建议最多拆成 3 块：

- `useShellContextSync`
- `useShellTabs`
- `useShellSidebarModel`

#### 目标状态

- `AppShell` 主文件只保留壳层组装逻辑
- 页面继续由本地路由真源统一注册
- 新增页面不会继续扩大首屏同步加载范围

### Phase 4: 构建与性能复核

这是第四优先级，必须在前三阶段完成后再做。

#### 范围

- 复核懒加载后的首屏与产物体积
- 评估是否需要继续拆 `vendor`
- 评估是否要区分 `preview` 和 `starter` 两套构建策略

#### 本轮不预设结论

这一阶段允许最终结论是：

- 保持当前单 `vendor`
- 或只做有限的 `react/ui/cvicse` 三段拆分

但前提必须是：

- 已完成懒加载
- 已确认不会重新引入 Pages 运行时循环依赖问题

## 推荐改动文件

### Phase 1

- `scripts/template/export-template-repo.mjs`
- `apps/template-react/README.md`
- `apps/template-react/docs/README.md`

### Phase 2

- `apps/template-react/src/app/config/template-config.ts`
- `apps/template-react/src/api/core.ts`
- `apps/template-react/src/api/client.ts`
- `apps/template-react/src/app/permissions.ts`

### Phase 3

- `apps/template-react/src/layouts/app-shell.tsx`
- `apps/template-react/src/layouts/hooks/*`
- `apps/template-react/src/app/router/routes.tsx`
- `apps/template-react/src/app/router/app-router.tsx`

### Phase 4

- `apps/template-react/vite.config.ts`
- `scripts/template/export-template-repo.mjs`

## 验收标准

### 交付侧

- 导出的独立模板仓库中不再包含平台维护文档和过程文件
- 项目组只看 README 和核心 docs 就能完成启动和首轮接入

### 运行时

- 默认模式下，页面权限可直接用，按钮权限不会误伤未接入项目
- 列表页和弹窗接口失败默认以内联方式处理
- 明确需要整页异常态的请求可以显式走页面跳转

### 可维护性

- `AppShell` 文件长度和职责明显下降
- 页面使用懒加载，新增页面不再默认进入首屏同步包

### 构建稳定性

- 外网 Pages 预览继续可用
- 内网 starter 构建不因为外网需求被迫保留明显不合理的默认策略

## 不要这样做

- 不要把按钮权限默认值改成 `strict`
- 不要在没有完成懒加载前就激进重拆 vendor chunk
- 不要继续把平台维护文档全量导出给项目组
- 不要把 `AppShell` 拆成大量工具化碎片

## 适合其他 Agent 的执行方式

如果后续由其他 agent 执行，建议一次只做一个 phase，不要把四个 phase 混在一轮里并行推进。

推荐顺序：

1. 先做 `Phase 1`
2. 再做 `Phase 2`
3. 再做 `Phase 3`
4. 最后做 `Phase 4`

每个 phase 做完后，都要单独给出：

- 变更文件
- 验证命令
- 未验证风险
- 是否影响独立模板仓库导出
