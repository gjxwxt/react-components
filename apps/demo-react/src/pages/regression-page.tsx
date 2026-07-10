import React from 'react';
import { Input, Select } from 'antd';

import {
  ProAlert,
  ProButton,
  ProCard,
  ProDescription,
  ProDialog,
  ProTable,
  SearchForm,
  type ProDescriptionSchemaItem,
  type ProTableColumn,
} from '@cvicse/react-components';

type RegressionStatus = 'ready' | 'running' | 'done';
type RegressionPriority = 'P0' | 'P1' | 'P2';

interface RegressionRow {
  id: string;
  name: string;
  owner: string;
  priority: RegressionPriority;
  status: RegressionStatus;
  updatedAt: string;
  description: string;
  tags: string[];
  records: string[];
}

const statusText: Record<RegressionStatus, string> = {
  ready: '待执行',
  running: '执行中',
  done: '已完成',
};

const regressionStatuses: RegressionStatus[] = ['ready', 'running', 'done'];

const getRegressionStatusText = (value: unknown) =>
  typeof value === 'string' && regressionStatuses.includes(value as RegressionStatus)
    ? statusText[value as RegressionStatus]
    : '-';

const toDescriptionData = (row: RegressionRow): Record<string, unknown> =>
  Object.entries(row).reduce<Record<string, unknown>>((result, [key, value]) => {
    result[key] = value;
    return result;
  }, {});

const initialRows: RegressionRow[] = [
  {
    id: 'RG-01',
    name: '表格列设置/分页联动',
    owner: '陈舟',
    priority: 'P1',
    status: 'running',
    updatedAt: '2026-03-19 10:10',
    description: '验证 ProTable 列设置、分页、受控列可见性与查询联动。',
    tags: ['ProTable', 'SearchForm', '分页'],
    records: ['10:10 触发分页切换', '10:12 调整列可见性', '10:14 数据刷新完成'],
  },
  {
    id: 'RG-02',
    name: '抽屉嵌套打开与关闭',
    owner: '杨璇',
    priority: 'P0',
    status: 'ready',
    updatedAt: '2026-03-19 09:52',
    description: '验证外层抽屉与内层抽屉打开关闭链路、遮罩和滚动行为。',
    tags: ['Drawer', '交互链路'],
    records: ['09:52 创建回归项'],
  },
  {
    id: 'RG-03',
    name: '表单查询与重置',
    owner: '李宇',
    priority: 'P2',
    status: 'done',
    updatedAt: '2026-03-18 18:31',
    description: '验证查询字段、默认值、重置行为和返回参数一致性。',
    tags: ['SearchForm', '重置'],
    records: ['18:20 执行查询', '18:25 执行重置', '18:31 验收通过'],
  },
];

const createNow = () => {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

const RegressionPage: React.FC = () => {
  const [rows, setRows] = React.useState<RegressionRow[]>(initialRows);
  const [keyword, setKeyword] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'all' | RegressionStatus>('all');
  const [ownerFilter, setOwnerFilter] = React.useState<'all' | string>('all');
  const [viewRow, setViewRow] = React.useState<RegressionRow | null>(null);
  const [editRowId, setEditRowId] = React.useState<string | null>(null);
  const [editDraft, setEditDraft] = React.useState<
    Pick<RegressionRow, 'name' | 'owner' | 'priority' | 'status' | 'description'>
  >({
    name: '',
    owner: '',
    priority: 'P1',
    status: 'ready',
    description: '',
  });
  const [alert, setAlert] = React.useState<{ type: 'success' | 'warning'; message: string } | null>(
    {
      type: 'success',
      message: '回归任务清单已加载，可进行查看和编辑演练。',
    },
  );

  const owners = React.useMemo(() => Array.from(new Set(rows.map((row) => row.owner))), [rows]);

  const filteredRows = React.useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return rows.filter((row) => {
      const byKeyword =
        q === '' ||
        row.name.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q) ||
        row.owner.toLowerCase().includes(q);
      const byStatus = statusFilter === 'all' || row.status === statusFilter;
      const byOwner = ownerFilter === 'all' || row.owner === ownerFilter;
      return byKeyword && byStatus && byOwner;
    });
  }, [keyword, ownerFilter, rows, statusFilter]);

  const descriptionSchema: ProDescriptionSchemaItem[] = [
    { label: '任务编号', prop: 'id' },
    { label: '任务名称', prop: 'name' },
    { label: '负责人', prop: 'owner' },
    { label: '优先级', prop: 'priority' },
    {
      label: '状态',
      prop: 'status',
      render: (value: unknown) => getRegressionStatusText(value),
    },
    { label: '更新时间', prop: 'updatedAt' },
    {
      label: '标签',
      prop: 'tags',
      render: (value: unknown) => (Array.isArray(value) ? value.join(' / ') : '-'),
    },
    { label: '说明', prop: 'description', span: 2 },
  ];

  const columns = React.useMemo<ProTableColumn<RegressionRow>[]>(
    () => [
      { key: 'id', title: '任务编号', dataIndex: 'id' },
      { key: 'name', title: '任务名称', dataIndex: 'name' },
      { key: 'owner', title: '负责人', dataIndex: 'owner' },
      { key: 'priority', title: '优先级', dataIndex: 'priority' },
      {
        key: 'status',
        title: '状态',
        dataIndex: 'status',
        render: (value: unknown) => getRegressionStatusText(value),
      },
      { key: 'updatedAt', title: '更新时间', dataIndex: 'updatedAt' },
      {
        key: 'action',
        title: '操作',
        render: (_, row) => (
          <div style={{ display: 'flex', gap: 8 }}>
            <ProButton size="small" onClick={() => setViewRow(row)}>
              查看
            </ProButton>
            <ProButton
              size="small"
              type="primary"
              onClick={() => {
                setEditRowId(row.id);
                setEditDraft({
                  name: row.name,
                  owner: row.owner,
                  priority: row.priority,
                  status: row.status,
                  description: row.description,
                });
              }}
            >
              编辑
            </ProButton>
          </div>
        ),
      },
    ],
    [],
  );

  const handleSaveEdit = () => {
    if (!editRowId) return;

    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== editRowId) return row;
        return {
          ...row,
          ...editDraft,
          updatedAt: createNow(),
          records: [`${createNow()} 已通过回归页编辑并保存`, ...row.records],
        };
      }),
    );

    setAlert({ type: 'success', message: `任务 ${editRowId} 已保存。` });
    setEditRowId(null);
  };

  return (
    <div className="page">
      {alert ? (
        <ProAlert
          showIcon
          type={alert.type}
          message={alert.message}
          closable
          onClose={() => setAlert(null)}
          style={{ marginBottom: 12 }}
        />
      ) : null}

      <ProCard header="回归查询" shadow="always" style={{ marginBottom: 12 }}>
        <SearchForm
          initialValues={{ keyword: '', status: 'all', owner: 'all' }}
          fields={[
            {
              type: 'text',
              name: 'keyword',
              label: '关键字',
              placeholder: '任务名称 / 编号 / 负责人',
            },
            {
              type: 'select',
              name: 'status',
              label: '状态',
              options: [
                { label: '全部', value: 'all' },
                { label: '待执行', value: 'ready' },
                { label: '执行中', value: 'running' },
                { label: '已完成', value: 'done' },
              ],
            },
            {
              type: 'select',
              name: 'owner',
              label: '负责人',
              options: [
                { label: '全部', value: 'all' },
                ...owners.map((owner) => ({ label: owner, value: owner })),
              ],
            },
          ]}
          onSearch={(values) => {
            setKeyword(String(values.keyword ?? ''));
            setStatusFilter((values.status as 'all' | RegressionStatus) ?? 'all');
            setOwnerFilter((values.owner as 'all' | string) ?? 'all');
          }}
          onReset={() => {
            setKeyword('');
            setStatusFilter('all');
            setOwnerFilter('all');
          }}
        />
      </ProCard>

      <ProCard header="回归任务清单" shadow="always">
        <ProTable<RegressionRow>
          columns={columns}
          dataSource={filteredRows}
          rowKey="id"
          showColumnSetting
          pagination={{ current: 1, pageSize: 6, total: filteredRows.length }}
        />
      </ProCard>

      <ProDialog
        open={Boolean(viewRow)}
        title={viewRow ? `查看任务 ${viewRow.id}` : '查看任务'}
        onClose={() => setViewRow(null)}
        onCancel={() => setViewRow(null)}
        showFootButton={false}
      >
        {viewRow ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <ProDescription
              data={toDescriptionData(viewRow)}
              schema={descriptionSchema}
              column={2}
            />
            <ProCard header="处理记录" shadow="never">
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {viewRow.records.map((record, index) => (
                  <li key={`${record}-${index}`}>{record}</li>
                ))}
              </ul>
            </ProCard>
          </div>
        ) : null}
      </ProDialog>

      <ProDialog
        open={Boolean(editRowId)}
        title={editRowId ? `编辑任务 ${editRowId}` : '编辑任务'}
        onClose={() => setEditRowId(null)}
        onCancel={() => setEditRowId(null)}
        onSubmit={handleSaveEdit}
      >
        <div style={{ display: 'grid', gap: 10 }}>
          <label>
            任务名称
            <Input
              value={editDraft.name}
              onChange={(event) => setEditDraft((prev) => ({ ...prev, name: event.target.value }))}
            />
          </label>
          <label>
            负责人
            <Input
              value={editDraft.owner}
              onChange={(event) => setEditDraft((prev) => ({ ...prev, owner: event.target.value }))}
            />
          </label>
          <label>
            优先级
            <Select
              value={editDraft.priority}
              onChange={(value) =>
                setEditDraft((prev) => ({ ...prev, priority: value as RegressionPriority }))
              }
              options={[
                { label: 'P0', value: 'P0' },
                { label: 'P1', value: 'P1' },
                { label: 'P2', value: 'P2' },
              ]}
            />
          </label>
          <label>
            状态
            <Select
              value={editDraft.status}
              onChange={(value) =>
                setEditDraft((prev) => ({ ...prev, status: value as RegressionStatus }))
              }
              options={[
                { label: '待执行', value: 'ready' },
                { label: '执行中', value: 'running' },
                { label: '已完成', value: 'done' },
              ]}
            />
          </label>
          <label>
            说明
            <Input.TextArea
              rows={4}
              value={editDraft.description}
              onChange={(event) =>
                setEditDraft((prev) => ({ ...prev, description: event.target.value }))
              }
            />
          </label>
        </div>
      </ProDialog>
    </div>
  );
};

export default RegressionPage;
