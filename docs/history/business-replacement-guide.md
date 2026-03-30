# 业务替换指南（Vue -> React）

更新时间：2026-03-18

## 1. 替换步骤

1. 确认页面依赖组件属于已迁移批次（参考映射手册）。
2. 替换包引用：

- Vue 侧：`@cvicse/components`（Vue）
- React 侧：`@cvicse/react-components`（React Monorepo 版本）

3. 按组件 API 对照替换 props 与事件。
4. 补充页面级回归：交互、视觉、测试标识。
5. 提交前执行：`pnpm check` 与 `pnpm storybook:build`。

## 2. 常见替换示例

## 2.1 `ProDialog`

Vue:

```vue
<ProDialog v-model:dialogVisible="visible" @submit="onSubmit" />
```

React:

```tsx
<ProDialog dialogVisible={visible} onSubmit={onSubmit} />
```

## 2.2 `ProDrawer`

Vue:

```vue
<ProDrawer v-model:drawerVisible="open" />
```

React:

```tsx
<ProDrawer drawerVisible={open} />
```

## 2.3 `ProDescription`

React 采用 `schema + data`：

```tsx
<ProDescription
  data={{ name: '主机A', owner: '' }}
  schema={[
    { label: '名称', prop: 'name' },
    { label: '负责人', prop: 'owner', default: '-' },
  ]}
/>
```

## 3. 常见坑与排查

1. 仅替换组件名但遗漏兼容 props，导致行为不一致。
2. 忽略 `dataTestid`，导致自动化测试用例失效。
3. 弹层类组件在页面布局中表现异常，需核对 `visible/open` 控制链路。
4. 图标类组件替换后样式不生效，需检查 `@cvicse/style-base` 是否已引入。

## 4. 提交要求

每次业务替换 PR 必须包含：

1. 替换组件清单。
2. 二开能力对照（已还原/已替代/未还原）。
3. 回归验证结果（测试、Storybook 或页面截图）。
