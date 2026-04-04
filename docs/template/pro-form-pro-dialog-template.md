# ProForm + ProDialog 标准组合模板

更新时间：2026-03-25

## 1. 组合定位

`ProForm + ProDialog` 是 React 组件库面向“弹层内完成新增、编辑、轻量查看”的标准组合模板。

这个模板的目标不是替代详情页，也不是规定产品必须用弹窗，而是为一类高频业务交互提供统一方案：

1. 在当前列表页或工作台上下文内就地打开表单。
2. 在弹层中完成录入、编辑、确认或轻量查看。
3. 关闭后回到原页面，不打断当前工作流。

推荐理解方式：

1. `ProDialog` 负责弹层承载、显示关闭、尺寸边界和底部操作区域。
2. `ProForm` 负责表单结构、校验、联动、只读态和提交值产出。
3. 页面容器负责弹层开关、当前记录、提交请求和成功后的列表刷新。

## 2. 适用边界

### 2.1 推荐场景

1. 新增一条记录。
2. 在列表页内编辑当前行数据。
3. 轻量详情查看，且不需要独立路由承载。
4. 提交动作较短，用户希望处理完成后仍留在当前页面。

### 2.2 不推荐场景

1. 产品明确要求进入独立详情页。
2. 内容较重，需要分步骤、多分区或多级跳转。
3. 需要承载复杂说明、长文档、大量只读信息或复杂侧边辅助信息。
4. 弹层高度和宽度难以承载主要内容，或者交互需要明显的页面级空间。

### 2.3 什么时候不该用 ProDialog

如果产品要求“点击详情进入详情页”，那就不应该硬套这个模板。

此时更合适的方向是：

1. 页面级详情：`ProPageHeader + ProDescription / ProForm`
2. 页面级编辑：列表页跳转到独立编辑页
3. 更宽、更长的就地编辑：优先评估 `ProDrawer`

结论：

1. `ProDialog` 只是当前模板服务的场景载体。
2. 它不是产品交互的默认真理，更不是页面模板的替代品。

## 3. 组件职责边界

### 3.1 ProDialog 负责什么

1. 承载弹层的打开与关闭。
2. 控制标题、宽度、最大高度、挂载位置和默认底部操作区。
3. 提供 `dialogVisible / onClose / onSubmit / onCancel` 这类交互协议。

### 3.2 ProForm 负责什么

1. 定义字段结构、联动规则和校验规则。
2. 负责只读态、禁用态、字段级 render 扩展和提交值产出。
3. 通过 `onSubmit` 或 `ref.validate()` 输出安全表单数据。

### 3.3 页面容器负责什么

1. 持有 `open / mode / currentRecord / submitting` 等页面状态。
2. 控制“新增 / 编辑 / 查看”三种模式切换。
3. 接收表单数据后发起请求，并在成功后关闭弹层、刷新页面数据。

## 4. 推荐状态流

标准状态流建议如下：

1. 用户点击列表页中的“新增”或“编辑”按钮。
2. 页面容器设置当前模式和当前记录，并打开 `ProDialog`。
3. `ProForm` 根据模式和记录生成 `initialValues` 或只读态。
4. 用户点击弹层中的提交按钮后，由页面容器统一触发校验和保存。
5. 保存成功后关闭弹层，并刷新列表或局部数据。
6. 若用户取消，则关闭弹层并视情况清空当前记录。

推荐原则：

1. 打开和关闭的控制权归页面容器。
2. 提交成功后的业务编排归页面容器。
3. `ProDialog` 和 `ProForm` 不直接承担请求编排。

## 5. 推荐参数约定

### 5.1 页面状态约定

建议页面容器统一维护：

1. `open`：当前弹层是否打开。
2. `mode`：`create | edit | view`。
3. `currentRecord`：当前被操作的数据。
4. `submitting`：当前是否正在提交。

### 5.2 ProDialog 推荐配置

常见推荐配置：

1. `dialogVisible`：由页面容器受控。
2. `title`：根据模式动态变化，例如“新增任务 / 编辑任务 / 查看任务”。
3. `width`：根据表单复杂度调整，轻量场景可保持默认或中等宽度。
4. `maxHeight`：建议设置，避免内容过多时弹层失控。
5. `showFootButton`：

- 若按钮由 `ProDialog` 承担，保持默认。
- 若按钮完全由 `ProForm.operation` 承担，则可关闭。

### 5.3 ProForm 推荐配置

常见推荐配置：

1. `initialValues`：来自 `currentRecord` 或默认值。
2. `readonly`：查看模式建议启用。
3. `dependencies`：用于字段联动和条件显示隐藏。
4. `showFootButton`：如果对话框底部已经统一放按钮，建议关闭表单自带底部按钮，避免双底部。
5. `componentRegistry`：需要接入自定义字段时使用。

补充说明：

1. `resetOnSourceChange` 默认关闭；开启后，用户交互和 `ref.setValues` 改写 source 字段都会触发同一套目标字段清空逻辑。
2. `ref.resetFields()` 与取消操作都会回到 `initialValues`，同时清空联动缓存，避免重置后再次选择相同 source 值时漏清目标字段。
3. `dateRange` 支持直接用字段级 `placeholder`，会自动同时作用于开始/结束输入框；若需要分别指定文案，请通过 `componentProps.placeholder` 传入字符串数组。

## 6. 标准示例代码

以下示例体现推荐分层：

```tsx
import React from 'react';

import { ProButton } from '@cvicse/react-components';
import { ProDialog } from '@cvicse/react-components';
import { ProForm, type ProFormRef } from '@cvicse/react-components';

type TaskRecord = {
  id?: string;
  name?: string;
  owner?: string;
  priority?: string;
};

export const FormDialogTemplate = () => {
  const formRef = React.useRef<ProFormRef>(null);
  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState<'create' | 'edit' | 'view'>('create');
  const [currentRecord, setCurrentRecord] = React.useState<TaskRecord | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const openCreate = () => {
    setMode('create');
    setCurrentRecord(null);
    setOpen(true);
  };

  const openEdit = () => {
    setMode('edit');
    setCurrentRecord({ id: '1', name: '审批流程改造', owner: '陈舟', priority: 'P1' });
    setOpen(true);
  };

  const openView = () => {
    setMode('view');
    setCurrentRecord({ id: '1', name: '审批流程改造', owner: '陈舟', priority: 'P1' });
    setOpen(true);
  };

  const handleClose = () => {
    if (submitting) return;
    setOpen(false);
  };

  const handleSubmit = async () => {
    if (mode === 'view') {
      setOpen(false);
      return;
    }

    const values = await formRef.current?.validate();
    if (!values) return;

    setSubmitting(true);
    try {
      // await save(values)
      setOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <ProButton type="primary" onClick={openCreate}>
        新增
      </ProButton>
      <ProButton onClick={openEdit}>编辑</ProButton>
      <ProButton onClick={openView}>查看</ProButton>

      <ProDialog
        dialogVisible={open}
        title={mode === 'create' ? '新增任务' : mode === 'edit' ? '编辑任务' : '查看任务'}
        width={640}
        maxHeight={420}
        confirmLoading={submitting}
        onClose={handleClose}
        onCancel={handleClose}
        onSubmit={handleSubmit}
      >
        <ProForm
          ref={formRef}
          showFootButton={false}
          readonly={mode === 'view'}
          initialValues={currentRecord ?? { priority: 'P1' }}
          fields={[
            {
              name: 'name',
              label: '任务名称',
              type: 'input',
              placeholder: '请输入任务名称',
              formItemProps: { rules: [{ required: true, message: '请输入任务名称' }] },
            },
            {
              name: 'owner',
              label: '负责人',
              type: 'input',
              placeholder: '请输入负责人',
              formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
            },
            {
              name: 'priority',
              label: '优先级',
              type: 'select',
              options: [
                { label: 'P0', value: 'P0' },
                { label: 'P1', value: 'P1' },
                { label: 'P2', value: 'P2' },
              ],
            },
          ]}
        />
      </ProDialog>
    </div>
  );
};
```

## 7. 常见误用

### 7.1 Dialog 和 Form 同时放两套底部按钮

不推荐：

1. `ProDialog` 保留默认底部按钮。
2. `ProForm` 也保留默认底部按钮。

结果：

1. 弹层内会出现双底部操作区。
2. 用户会不知道应该点哪一组按钮。

建议：

1. 如果由 `ProDialog` 统一承载提交和取消，则 `ProForm` 设置 `showFootButton={false}`。
2. 如果业务确实需要表单自定义操作区，则关闭 Dialog 默认底部并统一由 Form 承担。

### 7.2 在 Dialog 内直接写重页面逻辑

不推荐：

1. 把复杂路由跳转、多分区长表单、完整详情页内容都塞到 `ProDialog`。
2. 用弹窗承载本应进入页面的复杂流程。

### 7.3 把请求和模式判断下沉到组件内部

不推荐：

1. 在 `ProDialog` 或 `ProForm` 内部直接决定是新增还是编辑。
2. 在组件内部直接发请求并刷新外部列表。

建议：

1. 模式和请求统一由页面容器编排。
2. 组件层只关注结构、交互和表单值产出。

## 8. Storybook 对应入口

当前可直接参考以下已有场景：

1. `packages/components/stories/pro-form.stories.tsx`

- `基础用法`
- `表单校验`
- `依赖联动`
- `只读与禁用`
- `Ref 控制`

2. `packages/components/stories/pro-dialog.stories.tsx`

- `点击打开`
- `超过最大高度滚动`

推荐理解方式：

1. 先用 `ProForm` 的 stories 理解字段配置、联动、只读态和 ref 校验能力。
2. 再用 `ProDialog` 的 stories 理解弹层开关、尺寸和滚动边界。
3. 最后将二者按本文档的页面容器模式组合起来。
4. 特别关注 `依赖联动`、`normalizeValues 契约`、`Ref 控制` 三个 story，它们已经覆盖 `resetOnSourceChange`、程序化回填和重置行为。

## 9. 什么时候换成 ProDrawer

如果仍希望保留“就地打开”的体验，但发现以下情况明显成立，可以优先评估 `ProDrawer`：

1. 表单较长，Dialog 高度承载压力较大。
2. 需要更宽的横向空间。
3. 用户需要边看原页面边编辑更多内容。
4. 需要承载更复杂的编辑辅助信息。

但如果产品明确要求进入独立详情页，那么更合适的仍然是页面模板，而不是 Drawer。

## 10. 推广建议

如果要作为业务推广模板，建议优先在以下场景试点：

1. 列表页中的新增或编辑弹窗。
2. 配置项、字典项、规则项、任务项等轻量数据维护。
3. 不需要离开当前页面就能完成处理的审批前置录入或确认场景。

推广时强调的价值点应是：

1. 新增、编辑、查看三种模式可以统一管理。
2. 页面容器、弹层容器、表单结构职责清晰。
3. 校验、联动、只读态和弹层边界都有稳定基线。
4. 后续若场景变重，可平滑切换到 Drawer 或页面模板，而不是推翻表单设计。

## 11. 后续演进建议

1. 在此模板基础上继续补“真实请求版”页面容器示例。
2. 继续补“ProForm + ProDrawer”扩展模板。
3. 继续补“页面级详情 / 编辑”模板，与 `ProPageHeader + ProDescription / ProForm` 协同。
4. 若 `ProDialog` 或 `ProForm` 的默认交互协议发生变化，应优先回看本文档。

## 12. 关联文档

1. `docs/react-vs-vue-secondary-development-value-analysis.md`
2. `docs/react-component-library-execution-tasklist.md`
3. `docs/推广前总评与分层结论.md`
4. `docs/template/search-form-pro-table-template.md`
