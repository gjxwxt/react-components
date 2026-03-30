# 国际化 (I18n) 指南

`@cvicse/react-components` 内置了国际化支持，允许开发者轻松切换组件库的语言环境。同时，我们也提供了与 Ant Design 国际化方案无缝衔接的能力。

## 1. 业务方快速上手

### 1.1 基础用法 (推荐)

业务方只需在应用的根节点包裹 `ProConfigProvider`，直接传入语言 Key 字符串（如 `'zh-CN'` 或 `'en-US'`）即可。组件库会自动映射内部文案，并同步驱动底层的 Ant Design 组件。

```tsx
import { ProConfigProvider } from '@cvicse/react-components';

const App = () => {
  // 只需要传递字符串，组件库内部会自动完成映射
  return (
    <ProConfigProvider locale="zh-CN">
      <YourApp />
    </ProConfigProvider>
  );
};
```

### 1.2 高级用法：自定义或局部覆盖

如果你需要局部覆盖文案，可以导入对应的语言包对象进行扩展。

```tsx
import { ProConfigProvider, zhCN } from '@cvicse/react-components';

const myLocale = {
  ...zhCN,
  ProForm: {
    ...zhCN.ProForm,
    submitText: '提交申请',
  },
};

<ProConfigProvider locale={myLocale}>
  <App />
</ProConfigProvider>;
```

### 1.3 动态切换语言

`ProConfigProvider` 响应式支持 `locale` 变更。

> [!TIP]
> 当你更新 `ProConfigProvider` 的 `locale` 时，底层的 Ant Design 组件也会同步更新语言（我们已在内部做好了适配，无需额外包裹 `ConfigProvider`）。

### 1.4 业务自定义文案

如果你需要管理业务自身的翻译词典，推荐在业务层维护一个 Context 或使用 `i18next`。你可以参考 `apps/demo-react` 中的实现方案。

## 2. 支持的语言

目前支持以下语言 Key (`ProLocaleKey`)：

- `'zh-CN'` (默认，简体中文)
- `'en-US'` (英文)

导入路径：`import { zhCN, enUS, type ProLocaleKey } from '@cvicse/react-components';`

---

## 3. 开发指南 (组件库贡献者)

如果你正在为组件库开发新组件，请务必遵守以下 i18n 开发规范。

### 3.1 禁止硬编码中文

所有在界面上显示的静态文本（如按钮文案、提示语、占位符）**严禁**直接写死中文词条。

### 3.2 词条注册

1. **添加词条**：在 `packages/components/src/locale/zh-CN.ts` 和 `en-US.ts` 中注册你的组件词条。

   ```ts
   // zh-CN.ts
   export default {
     MyComponent: {
       okText: '确定',
     },
   };
   ```

2. **导出词条**：确保在 `packages/components/src/locale/index.ts` 中已包含该词条。

### 3.3 组件内使用

使用组件库提供的 `useLocale` Hook 获取文案。

```tsx
import { useLocale } from '../locale';

const MyComponent = () => {
  const locale = useLocale('MyComponent');

  return <button>{locale.okText}</button>;
};
```

### 3.4 优先级规则

组件内部应遵循以下优先级：

1. `props` 传入的属性 (最高优先级)
2. `ProConfigProvider` 全局配置的 `locale`
3. 默认文案 (zh-CN)
