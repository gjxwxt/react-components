# React16 + Umi3/4 + antd5 试点接入专项任务清单

更新时间：2026-04-05

## 1. 文档定位

本文档用于指导当前组件库对接一个真实的 `React 16 + Umi 3/4 + antd 5` 内部业务项目时，组件库仓库侧需要主动完成的专项工作。

这不是：

1. 业务项目升级清单。
2. antd4 兼容改造清单。
3. 泛化的组件库 roadmap。

这是：

**为了让试点项目更顺利接入当前组件库，组件库代码侧需要先做的事情。**

## 2. 已确认前提

当前专项基于以下前提：

1. 试点项目会先升级到 `antd 5`。
2. 试点项目运行在 `React 16`。
3. 试点项目框架为 `Umi 3` 或 `Umi 4`。
4. 当前组件库不做 `antd4` 兼容分支。

因此本专项的目标不是“双版本兼容”，而是：

**让当前组件库更稳地被一个偏传统、偏存量的 React16 + Umi 项目消费。**

## 3. 当前判断

从组件库现状看：

1. 当前主轨依赖已经对齐 `antd@5.29.2`、`react@16.14.0`。
2. 组件测试与构建已通过，说明主线功能可用。
3. 真正风险主要集中在：
   - 发布产物对老消费链路是否足够友好
   - 样式与 Provider 接入链路是否足够清晰
   - 浏览器环境依赖是否足够稳健
   - 真实 Umi 项目消费时是否存在隐性构建/运行时问题

## 4. P0：必须先做

### 4.1 建立真实消费链路 smoke lane

目标：

用最小成本验证当前组件库在 `React16 + Umi3/4 + antd5` 下的真实消费链路，而不是只在 Storybook / Vitest 中自证可用。

任务：

1. 选择 smoke 方案：
   - 优先评估最小 Umi fixture
   - 若引入成本过高，则先用轻量消费冒烟脚本覆盖主风险
2. 覆盖最小接入面：
   - `@cvicse/react-style-base`
   - `ProConfigProvider`
   - `SearchForm + ProTable`
   - `ProForm + ProDialog`
   - `ProDrawer`
3. 验证以下行为：
   - 主入口导入
   - 子路径导入
   - 样式可加载
   - 构建不报错
   - 页面可渲染

完成标准：

1. 有一条可重复执行的 smoke lane。
2. 能在仓库内稳定复现真实消费问题。

当前进展：

1. 已落地第一版消费产物冒烟测试：`packages/components/smoke/consumer-dist.smoke.test.tsx`
2. 已提供执行命令：`pnpm --filter @cvicse/react-components smoke:consumer`
3. 当前覆盖的是 built `dist-cjs` 消费视角，后续再决定是否继续上升到最小 Umi fixture

### 4.2 收紧发布产物目标，降低老 Umi 消费风险

目标：

避免组件库发布产物对较老 bundler / Umi 项目提出过高语法要求。

任务：

1. 盘点当前 `dist / dist-cjs` 中残留的现代语法。
2. 明确是否将编译目标下调到更保守级别。
3. 补一条产物兼容检查，避免后续无意把现代语法重新带回发布包。

重点关注：

1. 可选链
2. 空值合并
3. 过新的模块解析假设
4. SVG / 资源导入的消费路径

完成标准：

1. 发布产物目标有明确策略。
2. 有自动检查，避免回退。

当前进展：

1. 已将基础编译目标从 `ES2020` 下调到 `ES2018`
2. 已补产物语法检查：`packages/components/smoke/artifact-syntax.smoke.test.ts`
3. 已提供独立命令：`pnpm --filter @cvicse/react-components smoke:artifacts`
4. `smoke:consumer` 已扩展为“构建 + 消费冒烟 + 产物语法检查”的组合链路

### 4.3 补接入预检与失败前置提示

目标：

让业务项目在“接不进去”的时候更早暴露问题，而不是运行到一半再发现。

任务：

1. 增加开发态兼容性预检能力，至少检查：
   - React 版本
   - ReactDOM 版本
   - antd 版本
   - 是否引入 `@cvicse/react-style-base`
   - 是否推荐包裹 `ProConfigProvider`
2. 明确预检输出方式：
   - warning
   - 文档
   - helper

完成标准：

1. 常见接入错误可被提前发现。
2. 预检提示不影响正式产物正常使用。

当前进展：

1. 已新增预检模块：`packages/components/src/pro-config-provider/preflight.ts`
2. 已接入 `ProConfigProvider`：
   - 开发态检查 `React / ReactDOM / antd` 主版本
   - 开发态检测是否引入 `@cvicse/react-style-base/index.css`
3. 已接入 `useLocale`：
   - 在缺少 `ProConfigProvider` 时给出一次性提示
4. 预检 warning 已默认在 `production` 与测试进程中静默，避免影响正式产物与测试输出
5. 已补测试：`packages/components/src/pro-config-provider/__tests__/preflight.test.tsx`

### 4.4 浏览器环境依赖兜底

目标：

让组件在更传统的 Umi 消费环境中对 `window / document / localStorage / ResizeObserver` 等依赖更稳健。

任务：

1. 盘点当前运行时依赖：
   - `localStorage`
   - `ResizeObserver`
   - `requestAnimationFrame`
   - `document.body`
   - `fullscreen`
2. 补统一判断和 fallback，不再让组件各自散落处理。
3. 优先覆盖以下组件：
   - `ProTable`
   - `SearchForm`
   - `ProDialog`
   - `ProDrawer`
   - `HeaderTags`
   - `ProNavigation`

完成标准：

1. 关键运行时依赖具备统一兜底策略。
2. 相关组件测试覆盖到对应分支。

当前进展：

1. 已新增统一运行时 helper：`packages/components/src/shared/runtime.ts`
2. 当前已统一收敛以下能力：
   - `localStorage` 读写安全访问
   - `requestAnimationFrame / cancelAnimationFrame` 调度兜底
   - `getComputedStyle` 安全读取
   - `ResizeObserver` 构造器探测
   - `document` 安全访问
   - `fullscreen` 安全切换
3. 当前已完成接入改造的组件：
   - `ProTable`
   - `SearchForm`
   - `ProDrawer`
   - `HeaderTags`
   - `ProNavigation`
4. 已补测试：
   - `packages/components/src/shared/__tests__/runtime.test.ts`
   - `packages/components/src/header-tags/__tests__/header-tags.test.tsx`
   - `packages/components/src/pro-navigation/__tests__/pro-navigation.test.tsx`
5. 已完成验证：
   - `pnpm --filter @cvicse/react-components test`
   - `pnpm --filter @cvicse/react-components smoke:consumer`

## 5. P1：紧跟试点推进

### 5.1 为 `ProTable` 补 storage adapter 策略

目标：

不要把列持久化能力永久绑定死在 `window.localStorage` 上。

任务：

1. 梳理 `columnPersistenceKey` 当前行为。
2. 设计更可扩展的 storage 适配策略。
3. 保持默认用法不变，同时允许更稳的外部接管。

当前进展：

1. 已为 `ProTable` 新增 `columnPersistence` 配置：
   - `key`：可覆盖持久化 key
   - `storage`：可注入自定义 `getItem / setItem` 实现
2. 当前兼容策略：
   - 业务继续只传 `columnPersistenceKey` 时，行为保持不变，默认仍走内置安全 `localStorage`
   - 业务可只接管 `storage`，继续复用原有 `columnPersistenceKey`
   - 业务也可同时接管 `key + storage`
3. 已补测试：
   - 自定义 storage 读取恢复列配置
   - 自定义 storage 写回列配置
   - 原有 `localStorage` 路径保持可用
4. 已完成验证：
   - `pnpm --filter @cvicse/react-components test`
   - `pnpm --filter @cvicse/react-components smoke:consumer`

### 5.2 强化 `ProConfigProvider` 的接入骨架

目标：

让业务项目知道根入口该怎么包，而不是自己猜。

任务：

1. 给出标准接入模板。
2. 明确主题、locale、全局注册、样式入口的推荐顺序。
3. 补最小业务壳子示例。

当前进展：

1. 已在 Storybook 为 `ProConfigProvider` 补“标准接入骨架”示例：
   - 明确 `@cvicse/react-style-base/index.css` 入口
   - 明确 `ProConfigProvider` 作为业务根 Provider 的推荐位置
   - 明确 `locale / themeKey / cssVariables / componentRegistry` 的推荐收口方式
2. 已在 Storybook 为 `ProTable` 补 `columnPersistence` 说明与自定义 storage adapter 示例，方便业务理解列偏好接管路径
3. 已更新 `SearchForm + ProTable` 模板文档：
   - 补充 `columnPersistence.storage` 的推荐接法
   - 明确不要在页面里散写 `window.localStorage`
4. 已完成验证：
   - `pnpm --filter @cvicse/react-components build-storybook`

### 5.3 建立“试点问题 -> 组件资产”回写机制

目标：

避免试点问题只留在业务仓里做一次性 patch。

任务：

1. 统一问题台账字段：
   - 页面
   - 组件
   - 问题类型
   - 是否组件库问题
   - 是否需要沉淀模板 / 文档 / helper
2. 每周同步一次回写结果。

当前进展：

1. 已新增试点回写机制文档：`docs/试点问题回写机制.md`
2. 已新增可直接使用的台账模板：`docs/template/试点问题回写台账模板.md`
3. 当前已明确：
   - 标准字段
   - 问题类型枚举
   - 是否属于组件库问题的分流规则
   - 回写目标映射：组件 / 模板 / 文档 / Storybook / helper
   - 每周同步节奏与产出要求
4. 本项当前已具备落地基础，后续试点推进时直接按台账模板记录并在周会中回写资产即可

### 5.4 场景化接入 recipe

目标：

把高频问题变成官方接法。

优先补：

1. `SearchForm + ProTable`
2. `ProForm + ProDialog`
3. `ProForm + ProDrawer`
4. `ProTree + ProTable`

## 6. 重要补充事项

### 6.1 试点项目不是用来证明“所有组件都能接”

第一批试点只验证主链路：

1. 标准列表页
2. 弹层表单页
3. 如有余力，再扩到抽屉和左树右表

### 6.2 不把 Umi 版本不确定性拖成长期模糊地带

专项启动后应尽快确认：

1. 试点项目到底是 `Umi 3` 还是 `Umi 4`
2. 对应构建链路是什么
3. 是否启用了特殊能力，例如 SSR / MFSU / 自定义 webpack 配置

### 6.3 试点成功标准不是“勉强跑起来”

至少应满足：

1. 能稳定构建
2. 能稳定渲染
3. 首批目标页面可正常交互
4. 接入姿势可复制到第二个页面

## 7. 建议执行顺序

1. 先完成 `P0.1`：建立 smoke lane
2. 再完成 `P0.2`：收紧产物目标
3. 再完成 `P0.3`：补预检
4. 再完成 `P0.4`：统一运行时兜底
5. 之后再进入 `P1`

## 8. 当前下一步

下一步默认从：

**4.2 收紧发布产物目标，降低老 Umi 消费风险**

开始执行。
