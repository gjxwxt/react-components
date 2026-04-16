# Release Strategy（Changeset 基线）

更新时间：2026-04-05

## 1. 目标

1. 保证多包版本变更可追溯、可审计、可回滚。
2. 发布动作统一走 Changeset，禁止手工改版本号直发。
3. 预发布与稳定发布分离，降低业务接入风险。

## 2. 发布通道

1. 预发布通道：`next` 或版本号带 `-rc.x`
2. 稳定通道：`latest`

## 3. Changeset 规范

1. 每个影响包行为或 API 的 PR 必须包含 changeset 文件。
2. changeset 内容必须包含：
   - 变更摘要
   - 兼容性影响
   - 升级说明
3. 文档改动且不影响包行为时可不写 changeset。
4. 多包联动时，所有受影响包必须同时声明。

## 3.1 内网发布约束

1. 仓库根 `.npmrc` 默认将安装源收口到 `http://192.168.55.3:8081/repository/npm-zjj-group/`。
2. 各发布包的 `publishConfig.registry` 固定指向 `http://192.168.55.3:8081/repository/npm-zjj/`。
3. CI 可通过 `NPM_INSTALL_REGISTRY_URL` / `NPM_PUBLISH_REGISTRY_URL` 覆盖默认安装源与发布源；`NPM_REGISTRY_URL` 仅保留为发布源兼容别名。
4. 发布凭据通过环境变量 `NPM_TOKEN` 注入，禁止把 token 写入仓库。
5. GitLab `release` job 必须在受保护分支下手动触发，并由具备内网仓库权限的账号执行。
6. 本地或 CI 执行 `pnpm release:publish` 时，若当前 registry 指向常见公网 registry / 镜像源，命令必须失败。

## 4. 发布流程（本地 / CI 一致）

1. 质量门禁（lint、ts、单元测试校验）：`pnpm gate:static`
2. API 兼容检查（build生成.d.ts文件，对比上个版本，检查是否与上个版本不兼容）：`pnpm api:check`
3. 创建变更记录（记录变更，包括patch还是minor还是major以及变更的具体描述）：`pnpm changeset`
4. 版本提升与 changelog 生成（根据变更记录生成，修改子包version、生成各包Changelog）：`pnpm changeset:version`
5. 构建产物：`pnpm build`
6. 执行发布（会先校验 registry，再发包）：`pnpm release:publish`

一键发布入口：`pnpm release`

## 5. 范围说明

### 5.1 默认纳入发布治理的变更

1. 组件对外 API、导出、类型或行为变化
2. 组件样式协议、主题能力或显式暴露 class 的变化
3. 公共包能力变化，例如 `utils / style-base / icons`
4. 会影响 Demo、Storybook、构建产物或接入路径的工程变更

### 5.2 可降级处理的变更

1. 纯文档修订
2. 纯测试修订
3. 不影响对外行为的内部重构

## 6. 风险分级与回滚策略

### 6.1 低风险

场景：纯修复、纯文档、局部样式微调、测试补齐

要求：

1. 通过静态门禁
2. 必要时补充 changeset
3. 无需单独回滚预案

### 6.2 中风险

场景：组件行为增强、受控/非受控逻辑调整、样式架构收敛、Storybook / Demo 接入变化

要求：

1. 提供影响范围说明
2. 提供验证路径
3. 若上线后异常，优先回退到上一版本包或关闭新能力入口

### 6.3 高风险

场景：公共协议调整、批量 API 变更、表单核心语义调整、跨多个组件的样式或交互改造

要求：

1. 提供简版提案（Why / What / Impact / Risk / Verify）
2. 提供回滚策略
3. 必须经过完整验收后才可进入稳定通道

## 7. 回滚策略模板

高风险改动至少给出以下内容：

1. 影响范围：影响哪些组件、哪些业务接入路径
2. 回滚动作：回退包版本、关闭功能开关或撤销导出
3. 数据影响：是否涉及持久化配置、缓存或用户设置
4. 验收动作：回滚后如何确认恢复正常

## 8. 合并门禁建议

1. 未附 changeset（且非文档/纯测试变更）不可合并。
2. 未通过 `gate:static / api:check / build` 不可发布。
3. 重大变更需在主线文档中同步风险说明；背景说明直接并入对应主线文档，不再单独维护历史目录。
