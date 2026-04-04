# 页面级详情 / 编辑标准模板

更新时间：2026-03-25

## 1. 适用场景

`ProPageHeader + ProDescription / ProForm` 适用于页面级的详情查看与编辑场景。

推荐场景：

1. 点击列表项后进入独立详情页。
2. 页面需要同时承载详情信息、状态说明、操作按钮和编辑能力。
3. 页面内容相对完整，不适合继续压缩到弹层。
4. 需要明确的页面级上下文，例如返回路径、标题、副标题和页面操作区。

典型模式：

1. 先进入详情态，再切换到编辑态。
2. 进入页面时默认是编辑态。
3. 同一页面根据权限、状态或模式切换显示 `ProDescription` 或 `ProForm`。

## 2. 详情态、编辑态、切换态职责边界

### 2.1 ProPageHeader 负责什么

1. 承载页面标题、副标题和返回动作。
2. 承载页面级操作区，例如“编辑”“保存”“取消”“删除”。
3. 提供详情页或编辑页的统一页面头部语义。

### 2.2 ProDescription 负责什么

1. 在详情态中展示结构化信息。
2. 将只读信息按照 schema + data 的方式标准化展示。
3. 统一空值占位、字段标签和基础展示结构。

### 2.3 ProForm 负责什么

1. 在编辑态中承载字段输入、校验、联动和只读控制。
2. 输出安全的表单值结果。
3. 统一编辑态表单结构，避免页面自己拼散乱字段。

### 2.4 页面容器负责什么

1. 持有 `mode / detailData / editingValues / saving` 等页面状态。
2. 负责详情数据请求、编辑提交和保存后的刷新逻辑。
3. 决定当前渲染 `ProDescription` 还是 `ProForm`。

### 2.5 模式边界建议

1. 详情态：优先用 `ProDescription` 展示稳定结构化信息。
2. 编辑态：优先用 `ProForm` 承载可修改字段。
3. 切换态：由页面容器统一切换模式，不建议把模式判断下沉到子组件内部。

## 3. 标准状态流

推荐状态流如下：

1. 用户从列表页进入详情页。
2. 页面容器根据路由参数获取详情数据。
3. 默认显示详情态，使用 `ProDescription` 展示结构化信息。
4. 用户点击“编辑”后，页面切换到编辑态，使用 `ProForm` 承载表单。
5. 用户点击“保存”后，页面容器统一触发校验和请求。
6. 保存成功后，刷新详情数据，并切回详情态或保留编辑态，按业务决定。
7. 用户点击“取消”时，放弃本次编辑，恢复详情态。

推荐原则：

1. 请求与保存由页面容器负责。
2. 详情与编辑视图分离，但数据来源统一。
3. 页面头部操作区始终由页面容器统一编排。

## 4. 标准示例代码

以下示例体现推荐分层：

```tsx
import React from 'react';
import { Space } from 'antd';

import { ProButton } from '@cvicse/react-components';
import { ProDescription } from '@cvicse/react-components';
import { ProForm, type ProFormRef } from '@cvicse/react-components';
import { ProPageHeader } from '@cvicse/react-components';

type AssetDetail = {
  id: string;
  name: string;
  status: string;
  owner: string;
  level: string;
};

export const DetailEditTemplate = () => {
  const formRef = React.useRef<ProFormRef>(null);
  const [mode, setMode] = React.useState<'detail' | 'edit'>('detail');
  const [saving, setSaving] = React.useState(false);
  const [detailData, setDetailData] = React.useState<AssetDetail>({
    id: 'asset-001',
    name: '核心资产主机',
    status: '运行中',
    owner: '陈舟',
    level: '一级',
  });

  const handleSave = async () => {
    const values = await formRef.current?.validate();
    if (!values) return;

    setSaving(true);
    try {
      const nextData = {
        ...detailData,
        ...values,
      } as AssetDetail;

      // await save(nextData)
      setDetailData(nextData);
      setMode('detail');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <ProPageHeader
        title="资产详情"
        subTitle={`资产编号：${detailData.id}`}
        onBack={() => undefined}
        extra={
          mode === 'detail' ? (
            <Space>
              <ProButton type="primary" onClick={() => setMode('edit')}>
                编辑
              </ProButton>
            </Space>
          ) : (
            <Space>
              <ProButton onClick={() => setMode('detail')}>取消</ProButton>
              <ProButton type="primary" loading={saving} onClick={handleSave}>
                保存
              </ProButton>
            </Space>
          )
        }
      />

      {mode === 'detail' ? (
        <ProDescription
          title="基础信息"
          data={detailData}
          schema={[
            { label: '资产名称', prop: 'name' },
            { label: '运行状态', prop: 'status' },
            { label: '负责人', prop: 'owner' },
            { label: '资产级别', prop: 'level' },
          ]}
          column={2}
        />
      ) : (
        <ProForm
          ref={formRef}
          showFootButton={false}
          initialValues={detailData}
          fields={[
            {
              name: 'name',
              label: '资产名称',
              type: 'input',
              formItemProps: { rules: [{ required: true, message: '请输入资产名称' }] },
            },
            {
              name: 'status',
              label: '运行状态',
              type: 'select',
              options: [
                { label: '运行中', value: '运行中' },
                { label: '已停止', value: '已停止' },
                { label: '维护中', value: '维护中' },
              ],
            },
            {
              name: 'owner',
              label: '负责人',
              type: 'input',
              formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
            },
            {
              name: 'level',
              label: '资产级别',
              type: 'select',
              options: [
                { label: '一级', value: '一级' },
                { label: '二级', value: '二级' },
                { label: '三级', value: '三级' },
              ],
            },
          ]}
        />
      )}
    </div>
  );
};
```

## 5. 常见误用

### 5.1 详情态和编辑态混在同一块内容里

不推荐：

1. 页面一边展示 `ProDescription`，一边又在同一块区域堆一套编辑控件。
2. 没有明确的模式切换，导致用户不知道当前是查看还是编辑。

建议：

1. 页面容器明确维护 `detail / edit` 模式。
2. 同一时间以一个主视图为主，避免视觉和心智冲突。

### 5.2 保存逻辑写进表单组件内部

不推荐：

1. 让 `ProForm` 内部直接发请求。
2. 让表单组件自己决定保存后是否跳转或刷新详情。

建议：

1. 页面容器统一负责保存、刷新和模式切换。
2. `ProForm` 只负责值产出和校验。

### 5.3 页面头部操作和内容区状态割裂

不推荐：

1. `ProPageHeader.extra` 里的按钮和页面内容区模式不一致。
2. 页面已经切到编辑态，但头部仍显示详情态按钮。

建议：

1. 页头操作区与 `mode` 强绑定。
2. 所有主要动作都从页面容器统一推导。

## 6. Storybook 对应入口

当前可直接参考以下已有场景：

1. `packages/components/stories/pro-page-header.stories.tsx`

- `基础示例`

2. `packages/components/stories/pro-description.stories.tsx`

- `基础示例`

3. `packages/components/stories/pro-form.stories.tsx`

- `基础用法`
- `表单校验`
- `依赖联动`
- `只读与禁用`
- `Ref 控制`

推荐理解方式：

1. 先用 `ProPageHeader` 的 story 理解页面头部结构和返回行为。
2. 再用 `ProDescription` 的 story 理解详情态展示方式。
3. 再结合 `ProForm` 的 stories 理解编辑态表单结构、校验和联动。
4. 最后由页面容器统一把三者组合成详情 / 编辑双态页面。

## 7. 关联文档

1. `docs/template/pro-form-pro-dialog-template.md`
2. `docs/template/search-form-pro-table-template.md`
3. `docs/react-vs-vue-secondary-development-value-analysis.md`
4. `docs/react-component-library-execution-tasklist.md`
