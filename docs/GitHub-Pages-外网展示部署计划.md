# GitHub Pages 外网展示部署计划

更新时间：2026-07-22

## 1. 目标

为当前仓库补齐一条稳定、可审计、不会污染业务默认用法的外网展示链路，分成两部分：

1. 主仓部署组件库 Storybook 静态站点
2. 独立模板仓库部署 `template-react` 预览站点

这条链路的定位是：

1. 对外展示
2. 对外验证
3. 对外交付辅助

不是业务正式部署方案，也不是运行时主链路。

## 2. 当前现状

当前仓库已经具备以下基础能力：

1. `Verify` workflow 已承担 PR / `main` 的质量门禁
2. `Release GitHub Packages` workflow 已承担外网 release、tag、GitHub Release、模板同步
3. `apps/template-react` 已通过导出脚本单向同步到独立模板仓库
4. 模板项目目前仍使用 `BrowserRouter`
5. Storybook 与模板项目目前都还没有补齐 GitHub Pages 专用的 `base` / 刷新回退方案

因此，本次实施不是重写发布链路，而是在现有 release / sync 基础上补齐“外网静态展示”这条下游能力。

## 3. 设计原则

### 3.1 发布顺序不能反

外网展示必须遵守下面的顺序：

1. `PR -> Verify`
2. `merge main -> Verify(push main)`
3. `Release GitHub Packages`
4. `Storybook Pages Deploy`
5. `Template Repo Sync`
6. `Template Pages Deploy`

也就是说：

1. PR 阶段不部署
2. `develop` 不部署
3. `feat/*`、`fix/*` 不部署
4. 必须是通过验证后的主线结果，才能进入展示站点

### 3.2 不污染业务默认接入

GitHub Pages 需要子路径部署时的 `base`，但这不应该影响业务方本地开发、内网部署或正常接入。

因此要求：

1. `base` 只在 Pages 构建时通过环境变量注入
2. 默认本地构建仍然保持 `/`
3. 不把 GitHub Pages 子路径硬编码到源码默认配置中

### 3.3 模板仍然保持独立仓库展示

模板站点不直接从 monorepo 部署到 GitHub Pages，而是继续遵守当前架构：

1. 源模板只在 `react-components` 内维护
2. release 后同步到独立模板仓库
3. 由独立模板仓库自己部署 Pages

这样做的原因是：

1. 对业务方暴露的仓库边界更清晰
2. 模板站点与模板消费仓库保持一致
3. 不把 monorepo 工程噪音带到模板交付侧

### 3.4 不改成 HashRouter

GitHub Pages 是静态站点，直接刷新嵌套路由时需要回退处理，但这不构成切成 `HashRouter` 的理由。

本方案明确要求：

1. 模板继续使用 `BrowserRouter`
2. 通过 `404.html -> index.html` 兼容 GitHub Pages 的静态托管特性
3. 不为了展示站点牺牲业务场景更常用的路由形态

## 4. 范围与非目标

### 4.1 本次范围

1. 主仓 Storybook GitHub Pages 部署
2. 独立模板仓库 GitHub Pages 部署
3. Storybook / template 的 Pages 专用 `base` 注入
4. 模板站点的 SPA 刷新回退
5. release 后自动触发部署
6. 相关 README / 文档补齐

### 4.2 本次不做

1. 不引入自定义域名
2. 不改成 `HashRouter`
3. 不做每次提交都自动部署的预览站
4. 不把模板直接部署在 monorepo 的 GitHub Pages 下
5. 不把 GitHub Pages 逻辑混进业务默认构建命令

## 5. 实施拆分

### 5.1 阶段一：主仓 Storybook Pages

目标：把组件库 Storybook 部署到主仓 GitHub Pages。

实施要求：

1. 新增独立 workflow，例如 `.github/workflows/deploy-storybook-pages.yml`
2. 触发方式优先选下面两种之一：
   - `workflow_run` 监听 `Release GitHub Packages` 成功
   - 在 `Release GitHub Packages` workflow 末尾串一个下游 job
3. 只允许在 `main` 的 release 结果上部署
4. 构建命令仍然使用现有 `pnpm storybook:build`
5. Pages 构建时注入 `STORYBOOK_BASE_PATH=/<repo-name>/`
6. 部署产物目录为 Storybook 静态输出目录

实现建议：

1. 在 `packages/components/.storybook/main.ts` 的 `viteFinal` 中读取 `process.env.STORYBOOK_BASE_PATH`
2. 如果有值，则写入 Vite `base`
3. 如果没有值，则保持现状，不影响本地 Storybook

验收标准：

1. Storybook 首页可以正常打开
2. 所有静态资源都从仓库子路径加载，不出现根路径 404
3. 不需要修改业务本地 Storybook 启动方式

### 5.2 阶段二：模板仓库 Pages

目标：把独立模板仓库部署成可访问的模板预览站点。

实施要求：

1. Pages workflow 放在模板独立仓库中，而不是主仓
2. 主仓只负责把这套 workflow 与必要脚本导出到模板仓库
3. 模板仓库在 `push main` 和手工触发时部署
4. 部署地址基于 GitHub Pages 默认项目站点规则

地址规则说明：

1. 默认项目站点地址是 `https://<owner>.github.io/<repo>/`
2. 只有用户站点仓库或后续配置自定义域名时，才会脱离这个子路径规则
3. 因此模板和 Storybook 都必须按“仓库子路径部署”处理资源与路由

推荐做法：

1. 在 `scripts/template/export-template-repo.mjs` 中把模板仓库专用 `.github/workflows/deploy-pages.yml` 一并导出
2. 如果模板仓库还需要额外脚本，例如复制 `404.html`、写入 `base` 说明，也一并导出
3. 模板仓库自己的 README 里补一节 “GitHub Pages 预览站点”

验收标准：

1. 模板仓库同步完成后，模板仓库自身可以独立部署 Pages
2. 模板仓库不依赖主仓 workflow 才能完成展示站部署

### 5.3 阶段三：Pages 专用 base 注入

目标：解决 GitHub Pages 项目站点的子路径资源加载问题，同时不影响业务默认构建。

实施要求：

1. `apps/template-react/vite.config.ts` 增加 `base` 环境变量读取
2. 默认值仍然是 `/`
3. 只在 Pages workflow 中传入 `VITE_PUBLIC_BASE_PATH`

推荐约定：

1. Storybook 使用 `STORYBOOK_BASE_PATH`
2. 模板使用 `VITE_PUBLIC_BASE_PATH`
3. 都通过 workflow 注入，不额外增加业务必须记住的新命令

验收标准：

1. 本地 `pnpm storybook`、模板本地 `pnpm dev` 行为不变
2. Pages 部署后资源地址正确
3. 没有把个人仓库路径写死在源码默认值中

### 5.4 阶段四：模板 SPA 刷新回退

目标：保证模板预览站点在直接访问或刷新 `/login`、`/system/users` 这类路径时仍能回到应用入口。

实施要求：

1. 保留 `BrowserRouter`
2. 在模板 Pages 构建完成后，复制 `dist/index.html` 为 `dist/404.html`
3. 如果后续需要更完整的 GitHub Pages SPA 适配脚本，再单独增强，但当前 v1 先用最稳的静态回退方案

验收标准：

1. 首次打开 `/`
2. 直接访问 `/login`
3. 在二级路由上刷新

以上三种路径都能回到应用，而不是 GitHub Pages 404 原生页。

### 5.5 阶段五：触发顺序收口

目标：确保部署动作只发生在“已经过验证、已经进入 release 语义”的提交上。

实施要求：

1. Storybook Pages 部署不能早于 `Release GitHub Packages`
2. 模板 Pages 部署不能早于模板同步完成
3. 不允许 PR 阶段部署公开站点
4. 不允许 `develop` 分支部署公开站点

推荐链路：

1. 主仓：
   - `Verify`
   - `Release GitHub Packages`
   - `Deploy Storybook Pages`
2. 模板仓库：
   - `push main`
   - `Deploy Template Pages`

这样分层后，模板站点天然绑定“已经同步出的最终模板内容”，不会和主仓中间态耦合。

### 5.6 阶段六：文档与可维护性

目标：让后续维护者和其他 AI 能快速理解这条链路，不用重新猜。

必须补齐：

1. 主仓 README 中补充 Storybook 外网预览入口
2. 模板仓库 README 中补充模板预览入口
3. 发布文档中补充 “release 后会触发哪些静态站点部署”
4. 如果 workflow 增多，更新 `docs/GitHub-Actions-发布流水线说明.md`

## 6. 具体改动清单

下面这份文件清单，是交给执行 AI 的最小落地范围。

### 6.1 主仓

1. `.github/workflows/deploy-storybook-pages.yml`
2. `packages/components/.storybook/main.ts`
3. `docs/GitHub-Actions-发布流水线说明.md`
4. `README.md`
5. 如有必要，补充 `docs/release-strategy.md`

### 6.2 模板源目录

1. `apps/template-react/vite.config.ts`
2. `apps/template-react/package.json`
3. `apps/template-react/README.md`
4. 如果采用脚本式处理，增加 `apps/template-react/scripts/*` 或等价导出脚本逻辑

### 6.3 模板导出链路

1. `scripts/template/export-template-repo.mjs`
2. 模板仓库专用 workflow 模板文件
3. 如有必要，补充 `apps/template-react/docs/TEMPLATE_REPO_SYNC.md`

## 7. 建议执行顺序

执行时不要并行乱改，按下面顺序推进：

1. 先补 Storybook `base` 与主仓 Pages workflow
2. 本地 dry-run Storybook 构建，确认子路径资源没问题
3. 再补模板 `base` 与 `404.html` 回退
4. 本地模拟模板 Pages 构建，确认刷新路径可回退
5. 再扩展模板导出脚本，把模板仓库 workflow 一并导出
6. 最后补 README / 发布说明 / 流水线说明

原因很简单：

1. 先把两个站点各自能构建出来
2. 再去接流水线
3. 最后再补文档

这样排障成本最低。

## 8. 验证方案

### 8.1 主仓 Storybook

至少验证：

1. `pnpm storybook:build`
2. 在构建命令注入 `STORYBOOK_BASE_PATH` 后再次构建
3. 用静态服务打开构建产物，确认资源路径正确

### 8.2 模板

至少验证：

1. `pnpm --filter @cvicse/template-react build`
2. 在构建命令注入 `VITE_PUBLIC_BASE_PATH` 后再次构建
3. 构建后确认 `dist/404.html` 已生成
4. 用静态服务验证 `/`、`/login`、二级路由刷新

### 8.3 workflow

至少验证：

1. PR 阶段不会触发公开部署
2. `main` release 成功后才触发 Storybook 部署
3. 模板仓库接收到同步提交后才触发模板 Pages 部署

## 9. 审批标准

我后续审查时，按下面标准卡：

1. 是否保持 `PR -> Verify -> merge main -> Release -> Deploy` 这个顺序
2. 是否把 Pages 专用 `base` 限定在 workflow 环境变量里
3. 是否保留 `BrowserRouter`
4. 是否通过 `404.html` 解决了 GitHub Pages 刷新问题
5. 是否继续让模板站点从独立模板仓库部署
6. 是否补齐了 README / 流水线说明，而不是只改代码
7. 是否没有把 GitHub Pages 的个人仓库路径硬编码成业务默认值

## 10. 明确结论

当前最合适的落地方式，不是把所有展示能力都塞进一个 workflow，也不是把模板直接挂在 monorepo Pages 下，而是：

1. 主仓负责 Storybook
2. 独立模板仓库负责模板预览
3. release 之后再部署
4. `base` 只在 Pages 场景启用
5. 模板继续使用 `BrowserRouter + 404.html` 回退

执行 AI 如果偏离这五条，默认视为方案跑偏。
