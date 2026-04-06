# ProTree + ProTable 左树右表标准模板

更新时间：2026-04-05

## 1. 组合定位

`ProTree + ProTable` 是 React 组件库面向“左侧树筛选 + 右侧结果表格”场景的标准页面模板。

这类页面的核心不是单独展示一棵树或一张表，而是通过树结构承载业务域、目录、资源分类、组织层级等筛选维度，再由表格承载当前节点下的结果数据与批量操作。

推荐理解方式：

1. `ProTree` 负责左侧树节点选择、本地/远程过滤、快捷操作。
2. `SearchForm` 负责右侧查询条件补充筛选。
3. `ProTable` 负责展示结果集、分页、批量操作、列设置和工具栏能力。
4. 页面容器负责树节点、查询条件、分页和数据请求的统一编排。

## 2. 适用场景

推荐场景：

1. 资源目录、资产目录、组织树、分类树这类层级筛选场景。
2. 需要同时具备“树节点定位 + 右侧批量操作”的中后台页面。
3. 需要把树筛选和表格查询统一到一个企业级页面模板中。

不推荐场景：

1. 树节点选择只是表单中的一个轻量级下拉选择（此时应使用 `ProTreeSelect`）。
2. 页面没有明显的层级筛选结构。
3. 业务更适合标准列表页，而不是左树右表结构。

## 3. 组件职责边界

### 3.1 ProTree 负责什么

1. 承载侧边导航类型的常驻内联树结构。
2. 输出当前选中的业务域或分类节点。
3. 集中处理节点的快捷检索与状态展示。

### 3.2 SearchForm 负责什么

1. 补充关键词、状态、负责人等非树结构查询条件。
2. 对查询参数做标准化处理。
3. 在右侧表格区形成标准查询入口。

### 3.3 ProTable 负责什么

1. 展示右侧结果数据。
2. 提供分页、工具栏、列设置、批量动作等增强能力。
3. 不直接管理树筛选状态，也不直接发请求。

### 3.4 页面容器负责什么

1. 持有 `treeValue / queryValues / pagination / loading / dataSource`。
2. 统一响应左树变化和查询变化。
3. 根据树节点和查询条件计算或请求数据。

## 4. 标准状态流

推荐状态流如下：

1. 页面默认选中一个左侧树节点。
2. 用户切换树节点后，页面容器更新 `treeValue` 并重置分页。
3. 用户提交右侧 `SearchForm` 后，页面容器更新 `queryValues` 并重置分页。
4. 页面容器根据 `treeValue + queryValues + pagination` 获取右侧表格数据。
5. `ProTable` 仅消费状态并把分页和表格交互反馈回页面容器。

## 5. 标准示例代码

```tsx
import React from 'react';
import { Space, Tag } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

import {
  ProButton,
  ProCard,
  ProPageHeader,
  ProTable,
  SearchForm,
  ProTree,
} from '@cvicse/react-components';

type Row = {
  id: string;
  name: string;
  owner: string;
  domain: string;
  status: string;
};

const treeData = [
  {
    title: '业务域',
    key: 'domain',
    children: [
      { title: '运维域', key: 'ops' },
      { title: '安全域', key: 'security' },
      { title: '数据域', key: 'data' },
    ],
  },
];

const rows: Row[] = [
  { id: '1', name: '主机巡检任务', owner: '陈舟', domain: 'ops', status: '运行中' },
  { id: '2', name: '权限审计任务', owner: '李青', domain: 'security', status: '待处理' },
  { id: '3', name: '指标治理任务', owner: '王宁', domain: 'data', status: '已完成' },
];

export const TreeTableTemplate = () => {
  const [treeValue, setTreeValue] = React.useState<string>('ops');
  const [queryValues, setQueryValues] = React.useState<Record<string, unknown>>({});

  const filteredRows = React.useMemo(() => {
    const keyword = String(queryValues.keyword ?? '')
      .trim()
      .toLowerCase();

    return rows.filter((item) => {
      const matchTree = item.domain === treeValue;
      const matchKeyword =
        !keyword ||
        item.name.toLowerCase().includes(keyword) ||
        item.owner.toLowerCase().includes(keyword);
      return matchTree && matchKeyword;
    });
  }, [queryValues, treeValue]);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <ProPageHeader title="资源目录" subTitle="左树右表标准模板" />

      <div style={{ display: 'grid', gridTemplateColumns: '280px minmax(0, 1fr)', gap: 16 }}>
        <ProCard header="业务域筛选" shadow="never" bodyStyle={{ padding: 0 }}>
          {/* Tip: ProTree 内置 ResizeObserver，确保其父容器（如 ProCard body）按需占据高度即可实现高性能虚拟滚动 */}
          <ProTree
            treeData={treeData}
            selectedKeys={[treeValue]}
            onSelect={(keys) => setTreeValue(String(keys[0] || ''))}
            showSearch={{ placeholder: '检索业务域' }}
            toolbar={<ProButton type="text" icon={<ReloadOutlined />} />}
            defaultExpandAll
            style={{ height: '100%', padding: '0 8px 8px' }}
          />
        </ProCard>

        <div style={{ display: 'grid', gap: 12 }}>
          <ProCard shadow="never">
            <SearchForm
              showFootButton={false}
              fields={[
                {
                  type: 'text',
                  name: 'keyword',
                  label: '关键词',
                  placeholder: '任务名称 / 负责人',
                },
              ]}
              onSearch={(values) => setQueryValues(values)}
              onReset={(values) => setQueryValues(values)}
            />
          </ProCard>

          <ProTable<Row>
            rowKey="id"
            columns={[
              { key: 'name', title: '任务名称', dataIndex: 'name' },
              { key: 'owner', title: '负责人', dataIndex: 'owner' },
              { key: 'status', title: '状态', dataIndex: 'status' },
            ]}
            dataSource={filteredRows}
            search={<Tag color="blue">当前节点：{treeValue}</Tag>}
            toolbar={
              <Space>
                <ProButton dashed>批量处理</ProButton>
                <ProButton>导出</ProButton>
              </Space>
            }
            showRefresh
            showColumnSetting
            pagination={{ current: 1, pageSize: 10, total: filteredRows.length }}
          />
        </div>
      </div>
    </div>
  );
};
```

## 6. 常见误用

1. 左侧树和右侧表格各自维护状态，导致联动关系分裂。
2. 表单内的下拉树组件误选了 `ProTree`（应使用 `ProTreeSelect`）。
3. 页面既有左树右表，又重复堆了一套没有边界的查询逻辑。

## 7. Storybook 对应入口

建议配套页面级 story：

1. `页面模板/左树右表页`

可参考已有组件级 story：

1. `packages/components/stories/pro-tree.stories.tsx`
2. `packages/components/stories/pro-table.stories.tsx`
3. `packages/components/stories/search-form.stories.tsx`

## 8. 关联文档

1. `docs/template/search-form-pro-table-template.md`
2. `docs/enterprise-page-template-index.md`
3. `docs/React16-Umi-antd5-试点接入专项任务清单.md`
4. `docs/试点问题回写机制.md`
