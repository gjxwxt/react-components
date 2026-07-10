import React from 'react';
import { Space, Tag } from 'antd';

import {
  ProAlert,
  ProButton,
  ProCard,
  ProDescription,
  ProDialog,
  ProForm,
  ProTable,
  type ProDescriptionSchemaItem,
  type ProTableBatchActionContext,
  type ProFormRef,
  type ProTableBatchAction,
  type ProTableColumn,
} from '@cvicse/react-components';

type Priority = 'P0' | 'P1' | 'P2';
type Status = 'ready' | 'running' | 'done';

type TableRow = {
  id: string;
  name: string;
  owner: string;
  priority: Priority;
  status: Status;
  module: 'ops' | 'security' | 'data';
  updatedAt: string;
};

const statusText: Record<Status, string> = {
  ready: '待执行',
  running: '执行中',
  done: '已完成',
};

const seedRows: TableRow[] = [
  {
    id: 'PT-001',
    name: '批量任务收敛',
    owner: '陈舟',
    priority: 'P1',
    status: 'running',
    module: 'ops',
    updatedAt: '2026-03-20 09:20',
  },
  {
    id: 'PT-002',
    name: '风控规则回归',
    owner: '杨璇',
    priority: 'P0',
    status: 'ready',
    module: 'security',
    updatedAt: '2026-03-20 09:35',
  },
  {
    id: 'PT-003',
    name: '数据同步巡检',
    owner: '李宇',
    priority: 'P2',
    status: 'done',
    module: 'data',
    updatedAt: '2026-03-20 08:58',
  },
  {
    id: 'PT-004',
    name: '权限矩阵审计',
    owner: '王维',
    priority: 'P1',
    status: 'running',
    module: 'security',
    updatedAt: '2026-03-20 10:08',
  },
  {
    id: 'PT-005',
    name: '监控告警清理',
    owner: '陈舟',
    priority: 'P2',
    status: 'ready',
    module: 'ops',
    updatedAt: '2026-03-20 10:12',
  },
  {
    id: 'PT-006',
    name: '归档数据校验',
    owner: '刘宁',
    priority: 'P0',
    status: 'done',
    module: 'data',
    updatedAt: '2026-03-20 10:18',
  },
];

const toNow = () => {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

const ProTableLabPage: React.FC = () => {
  const formRef = React.useRef<ProFormRef>(null);
  const [rows, setRows] = React.useState<TableRow[]>(seedRows);
  const [selectedKeys, setSelectedKeys] = React.useState<React.Key[]>([]);
  const [tablePage, setTablePage] = React.useState({ current: 1, pageSize: 4 });
  const { current: currentPage, pageSize: currentPageSize } = tablePage;
  const [visibleColumnKeys, setVisibleColumnKeys] = React.useState<string[]>([
    'id',
    'name',
    'owner',
    'priority',
    'status',
    'module',
    'updatedAt',
  ]);
  const [filters, setFilters] = React.useState({
    keyword: '',
    status: 'all',
    priority: 'all',
    owner: '',
  });
  const [auditLog, setAuditLog] = React.useState<string[]>(['[09:20] ProTable Lab 初始化完成。']);

  const handleQuerySubmit = React.useCallback((values: Record<string, unknown>) => {
    setFilters({
      keyword: String(values.keyword ?? ''),
      status: String(values.status ?? 'all'),
      priority: String(values.priority ?? 'all'),
      owner: String(values.owner ?? ''),
    });
    setTablePage((prev) => ({ ...prev, current: 1 }));
    setAuditLog((prev) => [`[${new Date().toLocaleTimeString()}] 执行查询`, ...prev]);
  }, []);
  const [batchDialogVisible, setBatchDialogVisible] = React.useState(false);
  const [batchSubmitting, setBatchSubmitting] = React.useState(false);

  const columns = React.useMemo<ProTableColumn<TableRow>[]>(
    () => [
      { key: 'id', title: '任务编号', dataIndex: 'id', width: 110 },
      { key: 'name', title: '任务名称', dataIndex: 'name', ellipsis: true },
      { key: 'owner', title: '负责人', dataIndex: 'owner', width: 110 },
      { key: 'priority', title: '优先级', dataIndex: 'priority', width: 90 },
      {
        key: 'status',
        title: '状态',
        dataIndex: 'status',
        width: 100,
        render: (value) => statusText[value as Status],
      },
      { key: 'module', title: '业务域', dataIndex: 'module', width: 110 },
      { key: 'updatedAt', title: '更新时间', dataIndex: 'updatedAt', width: 150 },
      {
        key: 'actions',
        title: '操作',
        width: 160,
        fixed: 'right',
        render: (_, row) => (
          <Space>
            <ProButton
              size="small"
              onClick={() => {
                setRows((prev) =>
                  prev.map((item) =>
                    item.id === row.id
                      ? {
                          ...item,
                          status: item.status === 'ready' ? 'running' : 'done',
                          updatedAt: toNow(),
                        }
                      : item,
                  ),
                );
                setAuditLog((prev) => [
                  `[${new Date().toLocaleTimeString()}] 单任务推进 ${row.id}`,
                  ...prev,
                ]);
              }}
            >
              推进
            </ProButton>
          </Space>
        ),
      },
    ],
    [],
  );

  const filteredRows = React.useMemo(() => {
    const q = filters.keyword.trim().toLowerCase();
    return rows.filter((row) => {
      const byKeyword =
        q === '' ||
        row.id.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.owner.toLowerCase().includes(q);
      const byStatus = filters.status === 'all' || row.status === filters.status;
      const byPriority = filters.priority === 'all' || row.priority === filters.priority;
      const byOwner = filters.owner.trim() === '' || row.owner.includes(filters.owner.trim());
      return byKeyword && byStatus && byPriority && byOwner;
    });
  }, [filters, rows]);

  const pagedRows = React.useMemo(() => {
    const start = (currentPage - 1) * currentPageSize;
    return filteredRows.slice(start, start + currentPageSize);
  }, [currentPage, currentPageSize, filteredRows]);

  const summary = React.useMemo(
    () => ({
      total: filteredRows.length,
      selected: selectedKeys.length,
      p0: filteredRows.filter((item) => item.priority === 'P0').length,
      running: filteredRows.filter((item) => item.status === 'running').length,
    }),
    [filteredRows, selectedKeys.length],
  );
  const batchActions = React.useMemo<ProTableBatchAction[]>(
    () => [
      {
        key: 'upgrade',
        label: '批量升级',
        type: 'dashed',
        disabled: (context: ProTableBatchActionContext) => !context.hasSelection || batchSubmitting,
        loading: batchSubmitting,
        onClick: () => setBatchDialogVisible(true),
      },
      {
        key: 'clear',
        label: '清空选择',
        disabled: (context: ProTableBatchActionContext) => !context.hasSelection || batchSubmitting,
        onClick: (context: ProTableBatchActionContext) => context.clearSelection(),
      },
    ],
    [batchSubmitting],
  );

  const summarySchema: ProDescriptionSchemaItem[] = [
    { label: '筛选后总数', prop: 'total' },
    { label: '当前选中', prop: 'selected' },
    { label: 'P0 任务', prop: 'p0' },
    { label: '执行中', prop: 'running' },
  ];

  return (
    <div className="page">
      <ProAlert
        type="success"
        showIcon
        message="ProTable Lab：ProForm 查询联动 + 工具栏 + 列设置 + 分页 + 批量操作。"
        style={{ marginBottom: 12 }}
      />

      <ProCard header="查询区（ProForm）" shadow="always" style={{ marginBottom: 12 }}>
        <ProForm
          ref={formRef}
          columns={4}
          showFootButton
          submitOnEnter
          layout="horizontal"
          footerAlign="right"
          onSubmit={handleQuerySubmit}
          initialValues={{ keyword: '', status: 'all', priority: 'all', owner: '' }}
          fields={[
            {
              name: 'keyword',
              label: '关键词',
              type: 'input',
              placeholder: '任务编号 / 名称 / 负责人',
            },
            {
              name: 'status',
              label: '状态',
              type: 'select',
              options: [
                { label: '全部', value: 'all' },
                { label: '待执行', value: 'ready' },
                { label: '执行中', value: 'running' },
                { label: '已完成', value: 'done' },
              ],
            },
            {
              name: 'priority',
              label: '优先级',
              type: 'select',
              options: [
                { label: '全部', value: 'all' },
                { label: 'P0', value: 'P0' },
                { label: 'P1', value: 'P1' },
                { label: 'P2', value: 'P2' },
              ],
            },
            { name: 'owner', label: '负责人', type: 'input', placeholder: '按负责人过滤' },
          ]}
          operation={
            <Space>
              <ProButton type="primary" htmlType="submit">
                查询
              </ProButton>
              <ProButton
                onClick={() => {
                  formRef.current?.resetFields();
                  setFilters({ keyword: '', status: 'all', priority: 'all', owner: '' });
                  setTablePage((prev) => ({ ...prev, current: 1 }));
                  setAuditLog((prev) => [`[${new Date().toLocaleTimeString()}] 重置查询`, ...prev]);
                }}
              >
                重置
              </ProButton>
            </Space>
          }
        />
      </ProCard>

      <ProCard header="结果摘要" shadow="always" style={{ marginBottom: 12 }}>
        <ProDescription data={summary} schema={summarySchema} column={4} />
      </ProCard>

      <ProCard header="表格区（ProTable）" shadow="always" style={{ marginBottom: 12 }}>
        <ProTable<TableRow>
          dataTestid="pro-table-lab"
          rowKey="id"
          columns={columns}
          dataSource={pagedRows}
          search={<Tag color="blue">已应用筛选：{filters.keyword || '无关键词'}</Tag>}
          headerExtra={<strong>任务作战列表</strong>}
          toolbar={
            <Space>
              <Tag color="processing">已选：{selectedKeys.length}</Tag>
            </Space>
          }
          batchActions={batchActions}
          visibleColumnKeys={visibleColumnKeys}
          columnPersistenceKey="demo-pro-table-lab-visible-columns"
          onVisibleColumnKeysChange={(keys) => {
            setVisibleColumnKeys(keys);
            setAuditLog((prev) => [
              `[${new Date().toLocaleTimeString()}] 列设置变更: ${keys.join(', ')}`,
              ...prev,
            ]);
          }}
          rowSelection={{
            selectedRowKeys: selectedKeys,
            onChange: (keys) => setSelectedKeys(keys),
          }}
          pagination={{
            current: tablePage.current,
            pageSize: tablePage.pageSize,
            total: filteredRows.length,
            pageSizeOptions: [4, 8, 12],
            showSizeChanger: true,
          }}
          onPageChange={(current, pageSize) => setTablePage({ current, pageSize })}
          onPageSizeChange={(current, pageSize) => setTablePage({ current, pageSize })}
          onRefresh={() => {
            setAuditLog((prev) => [`[${new Date().toLocaleTimeString()}] 手动刷新列表`, ...prev]);
          }}
        />
      </ProCard>

      <ProCard header="操作日志" shadow="always">
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {auditLog.slice(0, 8).map((log, index) => (
            <li key={`${log}-${index}`}>{log}</li>
          ))}
        </ul>
      </ProCard>

      <ProDialog
        open={batchDialogVisible}
        title={`批量升级优先级（${selectedKeys.length} 条）`}
        onClose={() => {
          if (batchSubmitting) return;
          setBatchDialogVisible(false);
        }}
        onCancel={() => {
          if (batchSubmitting) return;
          setBatchDialogVisible(false);
        }}
        operation={
          <Space>
            <ProButton
              type="primary"
              loading={batchSubmitting}
              onClick={() => {
                setBatchSubmitting(true);
                window.setTimeout(() => {
                  setRows((prev) =>
                    prev.map((item) =>
                      selectedKeys.includes(item.id)
                        ? {
                            ...item,
                            priority: item.priority === 'P2' ? 'P1' : 'P0',
                            updatedAt: toNow(),
                          }
                        : item,
                    ),
                  );
                  setAuditLog((prev) => [
                    `[${new Date().toLocaleTimeString()}] 批量升级优先级 ${selectedKeys.length} 条`,
                    ...prev,
                  ]);
                  setSelectedKeys([]);
                  setBatchSubmitting(false);
                  setBatchDialogVisible(false);
                }, 360);
              }}
            >
              确认升级
            </ProButton>
            <ProButton disabled={batchSubmitting} onClick={() => setBatchDialogVisible(false)}>
              取消
            </ProButton>
          </Space>
        }
      >
        <p>将把选中任务优先级升级到更高等级并写入审计日志，是否继续？</p>
        <p style={{ marginBottom: 0 }}>
          任务列表：{selectedKeys.length ? selectedKeys.join(', ') : '-'}
        </p>
      </ProDialog>
    </div>
  );
};

export default ProTableLabPage;
