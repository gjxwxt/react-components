# Release Strategy（Changeset 基线）

更新时间：2026-03-18

## 1. 目标

1. 保证多包版本变更可追溯、可审计、可回滚。
2. 发布动作统一走 Changeset，禁止手工改版本号直发。
3. 预发布与稳定发布分离，降低业务接入风险。

## 2. 发布通道

1. 预发布通道：`next`（或版本号带 `-rc.x`）。
2. 稳定通道：`latest`（仅在联调验收通过后发布）。

## 3. Changeset 规范

1. 每个影响包行为/API 的 PR 必须包含 changeset 文件。
2. changeset 内容必须包含：
- 变更摘要（做了什么）
- 兼容性影响（是否 break）
- 升级说明（业务方如何改）
3. 文档改动且不影响包行为时可不写 changeset。
4. 多包联动时，所有受影响包必须同时声明。

## 4. 发布流程（本地/CI 一致）

1. 创建变更记录：`pnpm changeset`
2. 版本提升与 changelog 生成：`pnpm changeset:version`
3. 质量门禁：`pnpm check`
4. 构建产物：`pnpm build`
5. 执行发布：`pnpm changeset:publish`

> 一键发布入口：`pnpm release`（内含 check + build + publish）

## 5. 合并门禁建议

1. 未附 changeset（且非文档/纯测试变更）不可合并。
2. 未通过 `lint/typecheck/test/build` 不可发布。
3. 重大变更需在任务清单与相关文档中同步风险说明；若涉及历史背景，再补充到 `docs/history/`。
