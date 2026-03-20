# DynamicForm Demo QA 沉淀

本文件用于固化 `DynamicForm` demo 页面（`/dynamic-form-lab`）的回归评测流程。

## 目标

- 以黑盒方式验证核心交互是否可用。
- 每次评测自动生成截图 + JSON + Markdown 报告。
- 报告只记录问题，不修改业务代码。

## 评测范围

- 动态增行（`ref 新增默认行`）
- 高级样例填充（`ref 填充高复杂样例`）
- 行级联动（高级配置字段显示）
- 提交按钮可见性与提交后摘要可见
- 只读回放区可见
- 页面中文乱码检查
- 控制台告警/报错收集

## 执行方式

1. 启动 demo

```bash
pnpm --filter @cvicse/demo-react dev
```

2. 执行 QA

```bash
pnpm --filter @cvicse/demo-react qa:dynamic-form
```

3. 可选：指定目标地址（例如预发环境）

```bash
QA_BASE_URL=http://localhost:5174 pnpm --filter @cvicse/demo-react qa:dynamic-form
```

## 产物位置

输出目录：`/.gstack/qa-reports`

- `dynamic-form-qa-<timestamp>.md`：评测摘要
- `dynamic-form-qa-<timestamp>.json`：原始结构化数据
- `screenshots/dynamic-form-*.png`：证据截图

## 说明

- 脚本文件：`apps/demo-react/qa/dynamic-form.spec.cjs`
- 配置文件：`apps/demo-react/qa/playwright.config.cjs`
- 当前策略为 report-only，不在脚本中做自动修复。
