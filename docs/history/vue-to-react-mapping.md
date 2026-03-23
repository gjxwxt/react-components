# Vue 到 React 组件库迁移映射规范

本文档旨在为从 Vue (Element Plus) 到 React (Ant Design 4) 的组件库迁移提供映射标准与指导原则，确保迁移过程中的功能对齐与开发一致性。

## 1. 组件映射表 (Component Mapping)

列出常用基础组件的映射关系及主要差异点。

| Element Plus 组件 | Ant Design 组件 | 关键差异与注意事项 |
| --- | --- | --- |
| `el-button` | `Button` | 颜色属性：EP 的 `type="danger"` 在 Antd 中对应 `danger={true}` 属性。 |
| `el-card` | `Card` | 头部插槽：EP 的 `header` slot 对应 Antd 的 `title`/`extra` props。 |
| `el-dialog` | `Modal` | 显示控制：EP `v-model` 对应 Antd 的 `visible` (Antd4) 以及 `onCancel`/`onOk`。 |
| `el-drawer` | `Drawer` | 同上，控制显示的属性用 `visible`。 |
| `el-alert` | `Alert` | EP 的 `title` 和 `description` 在 Antd 中映射为 `message` 和 `description`。 |
| `el-breadcrumb` | `Breadcrumb` | Antd4 推荐使用 `routes` prop 或组合 `Breadcrumb.Item` 渲染。 |
| `el-steps` | `Steps` | API 基本一致，子项使用 `Steps.Step`。 |
| `el-select` | `Select` | EP 的插槽自定义选中项在 Antd 中常用 `tagRender` 或自定义 `Option`。 |
| `el-form` | `Form` | 表单实例获取：Vue 使用 `ref`，React 使用 `Form.useForm()`。 |
| `el-table` | `Table` | 数据定义：EP 可通过 HTML 标签定义列，Antd 强烈推荐通过 `columns` 属性数据驱动。 |

## 2. API 映射表 (API Mapping)

组件级接口（Props/Events/Slots 等）在两种框架下的形态转换。

| Vue 概念 | React 概念 | 示例转换 | 备注 |
| --- | --- | --- | --- |
| **Props** | Props | `type="primary"` ➔ `type="primary"` | 基本一致。 |
| **Events** | Callback Props | `@click="onClick"` ➔ `onClick={onClick}` | Vue 的短横线命名事件名需转换为驼峰形如 `onEventName`。 |
| **Slots (Default)** | `children` prop | `<slot />` ➔ `props.children` | React 默认组件子元素。 |
| **Slots (Named)** | ReactNode Props | `<slot name="header">` ➔ 传递 `header={<Header />}` prop | React 中具名插槽通常作为普通的 ReactNode 类型的 prop 传入组件。 |
| **v-model** | `value` + `onChange` | `v-model="val"` ➔ `value={val} onChange={e => setVal(e)}` | React 是单向数据流，需要显式绑定 value 和更新函数。 |
| **v-model:visible**| `visible` + `onClose` | `v-model:visible="show"` ➔ `visible={show} onCancel={close}` | Antd4 主要使用 `visible` 属性控制弹层显示。 |
| **Scoped Slots** | Render Props | `<template #default="scope">` ➔ `render={(scope) => <div/>}` | React 常通过返回 ReactNode 的函数 (Render Prop) 实现。 |

## 3. Vue 语法到 React 概念映射 (Syntax Mapping)

开发习惯和内部逻辑层面的语法等价替换。

| Vue 语法/特性 | React 等价概念 | 迁移示例与说明 |
| --- | --- | --- |
| `v-if` / `v-show` | 条件渲染 (Conditional) | `{condition && <Component />}`。注：`v-show` 需转化为 `style={{ display: condition ? 'block' : 'none' }}`。 |
| `v-for` | `Array.map` | `{list.map(item => <Component key={item.id} />)}`，务必保留合理的 `key`。 |
| `computed` | `useMemo` | `const derived = useMemo(() => compute(val), [val])`，用于缓存计算结果。 |
| `watch` / `watchEffect`| `useEffect` | `useEffect(() => { doSomething() }, [deps])`，处理副作用。 |
| `provide` / `inject` | Context API | `const Ctx = React.createContext(); <Ctx.Provider value={...}>`。 |
| `ref` (模板引用) | `useRef` | `const domRef = useRef(null); <div ref={domRef}>`。 |
| `Teleport` | `createPortal` | `ReactDOM.createPortal(<Child />, document.body)`，通常用于弹窗类组件。 |
| 自定义指令 (Directives) | 高阶组件 (HOC) 或 Hooks | 如 `v-loading` 可改用 `<Spin spinning={loading}><Component /></Spin>` 包裹。 |
| 生命周期 `mounted` | `useEffect` | `useEffect(() => { /* mounted */ return () => { /* unmounted */ } }, [])`。 |

## 4. 样式 Token 映射表 (Style Token Mapping)

Element Plus (CSS Variables) 与 Ant Design 4 (Less Variables) 主题变量对照。
在当前多公共包协同方案下（`@cvicse/style-base`），需参考此表完成主题颜色与样式覆盖。

| 样式维度 | Element Plus (CSS Var) | Ant Design 4 (Less Var) | 说明 / 默认值设定 |
| --- | --- | --- | --- |
| **主色调** | `--el-color-primary` | `@primary-color` | 品牌主色 |
| **成功色** | `--el-color-success` | `@success-color` | 成功反馈颜色 |
| **警告色** | `--el-color-warning` | `@warning-color` | 警告反馈颜色 |
| **危险色** | `--el-color-danger` | `@error-color` | 错误/破坏性操作颜色 |
| **背景色** | `--el-bg-color` | `@component-background` | 组件底色 |
| **文字主要** | `--el-text-color-primary` | `@text-color` | 主要文本颜色 |
| **文字常规** | `--el-text-color-regular` | `@text-color-secondary` | 次要文本/描述性颜色 |
| **边框颜色** | `--el-border-color` | `@border-color-base` | 组件边框色 |
| **基础圆角** | `--el-border-radius-base`| `@border-radius-base` | 默认为 `2px` 或根据 UI 设计图对齐 |
| **基础字号** | `--el-font-size-base` | `@font-size-base` | 默认为 `14px` |

---
**维护建议**：
本规范为基础对照表。在实际迁移每个具体的 Batch 批次时，请研发人员优先查阅此表。若发现 Ant Design 组件存在无法完美对齐 Vue 组件的特异性 API 的情况，请在薄封装（Thin Wrapper）层补充兼容属性（如 `Rule 2: Compatibility Mapping` 所述）。
