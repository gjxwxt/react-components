# @cvicse/react-components

企业级中后台 React 组件库，面向表单、表格、导航、弹窗、布局骨架和模板化页面场景，默认适配 React 16 + antd 5 基线。

## 安装

### 内网正式包

```bash
pnpm add @cvicse/react-components @cvicse/react-style-base
```

### 外网 GitHub Packages 镜像

先为你的 GitHub owner 配置 scope registry：

```ini
@<github-owner>:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
always-auth=true
```

然后安装：

```bash
pnpm add @<github-owner>/react-components @<github-owner>/react-style-base
```

说明：

1. 源码仓库内保持 `@cvicse/*` 包名
2. 外网发包时会映射成 `@<github-owner>/*`
3. 当前不发布到 npmjs.org，所以 npm 官网里看不到同名包
4. `GITHUB_PACKAGES_TOKEN` 至少需要 `read:packages` 权限

## 最小使用示例

```tsx
import '@cvicse/react-style-base/index.css';

import { ProConfigProvider, ProTable, SearchForm } from '@cvicse/react-components';

export function DemoPage() {
  return (
    <ProConfigProvider>
      <SearchForm fields={[]} />
      <ProTable columns={[]} dataSource={[]} />
    </ProConfigProvider>
  );
}
```

## 主要能力

1. `SearchForm`、`ProForm`：企业查询表单与配置化表单能力
2. `ProTable`：列表页、批量操作、列设置、搜索联动
3. `SideBar`、`HeaderTags`、`ProNavigation`：后台导航骨架
4. `ProDialog`、`ProDrawer`：表单弹窗与详情抽屉
5. `ProConfigProvider`：主题、尺寸预设、全局配置入口

## 配套包

1. `@cvicse/react-style-base`：全局样式、token、adaptive-rem 预设
2. `@cvicse/icons`：图标资源
3. `@cvicse/react-utils`：公共运行时工具

## 发布与版本

1. 内网正式交付通过 Nexus 发布
2. 外网协作镜像通过 GitHub Packages 发布
3. 版本、tag、release 统一由 Changesets 与 CI 自动化维护

## 仓库开发入口

```bash
pnpm bootstrap:public
pnpm storybook
```

常用验证命令：

```bash
pnpm --filter @cvicse/react-components test
pnpm --filter @cvicse/react-components smoke:consumer
pnpm api:check
```
