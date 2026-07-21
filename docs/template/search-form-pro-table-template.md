# SearchForm + ProTable 标准组合模板

更新时间：2026-03-25

## 1. 组合定位

`SearchForm + ProTable` 是 React 组件库面向中后台列表页的标准组合模板。

这套组合的目标不是把查询、表格、分页、批量操作都塞进单一组件，而是用“页面容器 + 查询组件 + 表格组件”的分层方式，形成既低心智、又方便推广的企业级列表页方案。

推荐理解方式：

1. `SearchForm` 负责查询条件收集、标准化、重置与交互入口统一。
2. `ProTable` 负责数据展示、列显隐、批量动作、工具栏、分页与表格交互增强。
3. 页面容器负责查询条件、分页、加载态、请求和结果数据的状态管理。

## 2. 适用场景

### 2.1 推荐场景

1. 中后台标准列表页。
2. 需要关键词、状态、负责人、时间范围等常见筛选项的查询页。
3. 需要列设置、批量操作、导出、刷新等表格增强能力的页面。
4. 希望逐步推广统一列表页规范，而不是继续让业务自由拼装的项目。

### 2.2 不推荐场景

1. 查询区极其简单、只有单个输入框且无统一推广诉求的页面。
2. 表格只是静态展示，不需要分页、批量动作、工具栏增强的页面。
3. 强依赖重度 DSL 或自动请求接管的列表页。
4. 查询条件和表格完全不属于同一数据域的页面。

## 3. 组件职责边界

### 3.1 SearchForm 负责什么

1. 定义字段项、折叠展开、提交与重置行为。
2. 对查询值做标准化处理，例如去空值、trim、日期格式收敛。
3. 暴露命令式能力，如 `submit / reset / setValues`。

### 3.2 ProTable 负责什么

1. 展示当前结果集。
2. 负责列显隐、列持久化、批量动作上下文和工具栏区域。
3. 负责分页交互事件抛出，不直接接管请求。

### 3.3 页面容器负责什么

1. 持有 `queryValues / pagination / loading / dataSource` 状态。
2. 在查询条件变化或分页变化时发起请求。
3. 管理导出、批量操作、页面级错误提示等业务编排。

## 4. 推荐状态流

标准状态流建议如下：

1. `SearchForm` 提交后，输出标准化查询参数。
2. 页面容器接收查询参数，更新 `queryValues`，并将分页重置为第一页。
3. 页面容器根据 `queryValues + pagination` 发起请求。
4. 请求结果返回后，更新 `dataSource / total / loading`。
5. `ProTable` 仅消费状态并通过分页事件把用户交互反馈给页面容器。

推荐原则：

1. 查询参数和分页参数都归页面容器所有。
2. `SearchForm` 不直接操作表格数据。
3. `ProTable` 不直接持有查询状态，更不直接发请求。

## 5. 推荐参数约定

### 5.1 SearchForm 推荐字段类型

常见字段建议：

1. `keyword`：关键词输入。
2. `status`：状态下拉。
3. `owner`：负责人输入或选择。
4. `dateRange`：时间范围。

### 5.2 ProTable 推荐能力组合

列表页常见推荐配置：

1. `pagination`：默认启用。
2. `showRefresh`：建议启用。
3. `showColumnSetting`：建议启用。
4. `columnPersistenceKey`：建议按页面唯一命名。
5. `columnPersistence`：当业务已有统一偏好存储封装时，优先通过 `columnPersistence.storage` 接管列持久化。
6. `batchActions`：用于标准化批量操作入口。
7. `toolbar`：用于承载导出、新增、批量操作之外的页面动作。

### 5.3 推荐命名约定

1. 查询参数统一命名为 `queryValues`。
2. 列持久化 key 使用 `page-scope + table-name` 命名，例如 `asset-list-columns`。
3. 请求函数建议统一接受 `{ queryValues, current, pageSize }` 结构，避免参数散乱。

## 6. 标准示例代码

以下示例体现推荐分层：

```tsx
import React from 'react';
import { Space, Tag } from 'antd';

import { ProButton } from '@cvicse/react-components';
import { SearchForm } from '@cvicse/react-components';
import { ProTable } from '@cvicse/react-components';

type Row = {
  id: string;
  name: string;
  owner: string;
  status: string;
};

const mockRows: Row[] = [
  { id: '1', name: '审批流程引擎改造', owner: '陈舟', status: '进行中' },
  { id: '2', name: '指标看板升级', owner: '李青', status: '待验收' },
  { id: '3', name: '资源同步任务', owner: '王宁', status: '已完成' },
];

export const SearchTableTemplate = () => {
  const [queryValues, setQueryValues] = React.useState<Record<string, unknown>>({});
  const [current, setCurrent] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const filteredRows = React.useMemo(() => {
    const keyword = String(queryValues.keyword ?? '')
      .trim()
      .toLowerCase();
    if (!keyword) return mockRows;
    return mockRows.filter((item) => {
      return (
        item.id.toLowerCase().includes(keyword) ||
        item.name.toLowerCase().includes(keyword) ||
        item.owner.toLowerCase().includes(keyword)
      );
    });
  }, [queryValues]);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SearchForm
        collapsible
        stripEmptyValues
        fields={[
          {
            type: 'text',
            name: 'keyword',
            label: '关键词',
            placeholder: '任务编号 / 名称 / 负责人',
          },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '请选择状态',
            options: [
              { value: 'running', label: '进行中' },
              { value: 'done', label: '已完成' },
              { value: 'pending', label: '待验收' },
            ],
            style: { width: 180 },
          },
        ]}
        normalizeValues={(values) => ({
          ...values,
          keyword: String(values.keyword ?? '').trim(),
        })}
        onSearch={(values) => {
          setCurrent(1);
          setQueryValues(values);
        }}
        onReset={(values) => {
          setCurrent(1);
          setQueryValues(values);
        }}
      />

      <ProTable<Row>
        rowKey="id"
        columns={[
          { key: 'name', title: '任务名称', dataIndex: 'name' },
          { key: 'owner', title: '负责人', dataIndex: 'owner' },
          { key: 'status', title: '状态', dataIndex: 'status' },
        ]}
        dataSource={filteredRows}
        search={<Tag color="blue">当前关键词：{String(queryValues.keyword ?? '无')}</Tag>}
        toolbar={
          <Space>
            <ProButton dashed>批量操作</ProButton>
            <ProButton>导出</ProButton>
          </Space>
        }
        showRefresh
        showColumnSetting
        columnPersistenceKey="task-list-columns"
        // 如果业务已有统一偏好存储，可改为：
        // columnPersistence={{ storage: tablePreferenceStorage }}
        pagination={{ current, pageSize, total: filteredRows.length }}
        onPageChange={(page, size) => {
          setCurrent(page);
          setPageSize(size);
        }}
        onPageSizeChange={(page, size) => {
          setCurrent(page);
          setPageSize(size);
        }}
      />
    </div>
  );
};
```

## 7. 常见误用

### 7.1 不要让 ProTable 直接接管查询请求

不推荐：

1. 在 `ProTable` 内部直接管理查询条件。
2. 在 `ProTable` 内部直接触发请求并持有整个页面状态。

原因：

1. 会让表格边界膨胀。
2. 会让页面状态变得难以复用和测试。
3. 会让 `SearchForm + ProTable` 的组合失去清晰职责边界。

### 7.2 不要让 SearchForm 直接操作表格实例

不推荐：

1. 提交时直接通过 ref 修改表格内部状态。
2. 把表格分页、列设置和工具栏逻辑塞回查询表单。

### 7.3 不要忽略列持久化命名规范

不推荐：

1. 多个页面使用同一个 `columnPersistenceKey`。
2. 使用语义不清晰的 key。
3. 在页面里直接散写 `window.localStorage` 保存列偏好。

建议：

1. 统一按“页面域 + 表格名”命名。
2. 在页面迁移或重构时评估是否需要调整 key，避免旧缓存污染。
3. 如果业务项目已有统一偏好存储层，优先通过 `columnPersistence.storage` 接入。

## 8. 进阶：搜索表单字段联动与请求边界

在复杂的级联搜索场景下，`SearchForm` 和 `ProTable` 遵循以下三层边界约定：

### 8.1 简单联动（内部表单值驱动）

**适用场景**：少数内部字段直接根据表单值做即时切换。

**推荐做法**：`SearchForm` 内部已经使用 `Form.useWatch` 订阅了全量表单值。直接使用 `SearchFormField.render({ values, form })` 即可，**这是官方推荐的主路径**，不推荐再手动包裹 `<Form.Item shouldUpdate>`。

```tsx
{
  name: 'subType',
  label: '子类型',
  render: ({ values }) => <Select options={getSubOptions(values.type)} />
}
```

### 8.2 中等复杂度联动（声明式配置驱动）

**适用场景**：常见的数据联查与视图变更，如级联下拉、条件显隐、条件禁用、源字段改动清空目标值。

**推荐做法**：使用 `SearchForm` 的 `dependencies` 属性。它支持通过 JSON 声明式的方式管理 `optionsMap`, `hidden`, `disabled`, `resetOnSourceChange`，避免大量命令式清空逻辑。

```tsx
<SearchForm
  dependencies={[
    {
      source: 'province',
      target: 'city',
      resetOnSourceChange: true,
      optionsMap: {
        ZJ: [{ label: '杭州', value: 'HZ' }],
      },
      disabled: (province) => !province,
      hidden: (province) => province === 'FOREIGN',
    },
  ]}
/>
```

### 8.3 复杂业务联动（页面状态驱动）

**适用场景**：表单选项需要串行发起异步请求、极复杂的交叉校验、动态增加查询组。

**推荐做法**：放弃内置表单增强，**由页面容器全权接管查询状态和请求流**。在页面外层自定义 `<Form>` 作为搜索区，完全解耦。切记**不要把异步请求、校验等复杂状态塞回 `ProTable` 内部**，`ProTable` 在这种场景下应当退回纯粹的“表格展示与分页组件”。

## 9. Storybook 对应入口

当前可直接参考以下已有场景：

1. `packages/components/stories/pro-table.stories.tsx`

- `搜索栏联动`
- `搜索栏联动与远程请求`
- `列持久化适配`

2. `packages/components/stories/search-form.stories.tsx`

- `展开收起与标准化`
- `Ref联动`
- `日期查询`

推荐理解方式：

1. 先用 `SearchForm` 的 story 理解查询字段定义、标准化和 ref 能力。
2. 再用 `ProTable` 的 story 理解工具栏、列设置、分页和持久化。
3. 最后将二者按本文档的职责边界组合到页面容器中。

## 9. 推广建议

如果要作为业务推广模板，建议优先在以下页面试点：

1. 运营类任务列表。
2. 审批或工单列表。
3. 资源、资产、作业、指标等标准中后台列表页。

推广时强调的价值点应是：

1. 查询区和表格区职责清晰。
2. 接入心智延续 antd 基础认知，改造成本低。
3. 列设置、批量动作、持久化等能力开箱可用。
4. 后续可继续平滑增强，而不需要推翻页面结构。

## 10. 后续演进建议

1. 在此模板基础上继续补“真实请求版”页面容器示例。
2. 继续补“左树右表版”模板，与 `ProTree` 联动。
3. 继续补“高级筛选版”模板，与 `ProForm` 做复杂查询协同。
4. 后续若 `ProTable` 与 `SearchForm` 之间建立更稳定的协议，应优先更新本文档。

## 11. 关联文档

1. `docs/React16-Umi-antd5-试点接入专项任务清单.md`
2. `docs/enterprise-page-template-index.md`
3. `docs/试点问题回写机制.md`
4. `docs/template/tree-filter-pro-table-template.md`
