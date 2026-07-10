import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { BellOutlined, DashboardOutlined, DeploymentUnitOutlined } from '@ant-design/icons';

import {
  ProUpload,
  HeaderTags,
  ProAlert,
  ProBreadCrumb,
  ProButton,
  ProCard,
  ProDescription,
  ProDialog,
  ProDrawer,
  ProEllipsis,
  Grid,
  ProNavigation,
  ProPageHeader,
  ProTreeSelect,
  ProSteps,
  ProTable,
  SearchForm,
  IconFont,
  type HeaderTagRoute,
  type ProTableColumn,
} from '@cvicse/react-components';

import {
  INITIAL_TABS,
  TAB_CATALOG,
  TASKS,
  moduleLabel,
  nextStatus,
  statusLabel,
  type TaskModule,
  type TaskPriority,
  type TaskRecord,
  type TaskStatus,
} from './workbench-model';
import type { UploadFile } from 'antd/es/upload/interface';

const resolveIconUrl = (relativePath: string) => new URL(relativePath, import.meta.url).href;
const cloudIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/cloud-queue.svg',
);
const databaseIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ipaas/database.svg',
);
const gatewayIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/device-hub.svg',
);
const mqIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/mq/nodeon.svg',
);
const shieldIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/lock.svg',
);
const workflowIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/timeline.svg',
);
const umpAddIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/add.svg',
);
const umpAllIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/all.svg',
);
const umpBugIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/bug.svg',
);
const umpDashboardIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/dashboard.svg',
);
const umpSearchIconUrl = resolveIconUrl(
  '../../../../../packages/components/stories/resources/svg/project-inner/ump/search.svg',
);

const LazyProECharts = React.lazy(async () => {
  const module = await import('@cvicse/react-components/charts');
  return { default: module.ProECharts };
});

const taskModules: TaskModule[] = ['ops', 'security', 'data', 'workflow'];
const taskStatuses: TaskStatus[] = ['draft', 'review', 'running', 'blocked', 'done'];

const isTaskModuleFilter = (value: unknown): value is 'all' | TaskModule =>
  value === 'all' || (typeof value === 'string' && taskModules.includes(value as TaskModule));

const getTaskModuleLabel = (value: unknown) =>
  typeof value === 'string' && taskModules.includes(value as TaskModule)
    ? moduleLabel(value as TaskModule)
    : '-';

const getTaskStatusLabel = (value: unknown) =>
  typeof value === 'string' && taskStatuses.includes(value as TaskStatus)
    ? statusLabel(value as TaskStatus)
    : '-';

const toDescriptionData = (record: TaskRecord): Record<string, unknown> =>
  Object.entries(record).reduce<Record<string, unknown>>((result, [key, value]) => {
    result[key] = value;
    return result;
  }, {});

const WorkbenchPage: React.FC = () => {
  const searchInitialValues = useMemo(
    () => ({ keyword: '', status: 'all' as const, priority: 'all' as const }),
    [],
  );
  const [tasks, setTasks] = useState<TaskRecord[]>(TASKS);
  const [tabs, setTabs] = useState<HeaderTagRoute[]>(INITIAL_TABS);
  const [activePath, setActivePath] = useState('/dashboard');
  const [keyword, setKeyword] = useState('');
  const [treeModuleFilter, setTreeModuleFilter] = useState<'all' | TaskRecord['module']>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | TaskPriority>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [tablePageable, setTablePageable] = useState({ current: 1, pageSize: 3 });
  const { current: tableCurrent, pageSize: tablePageSize } = tablePageable;
  const [visibleTaskColumnKeys, setVisibleTaskColumnKeys] = useState<string[]>([
    'title',
    'owner',
    'module',
    'status',
    'priority',
    'updatedAt',
    'operation',
  ]);
  const [drawerTaskId, setDrawerTaskId] = useState<string | null>(null);
  const [innerDrawerOpen, setInnerDrawerOpen] = useState(false);
  const [alert, setAlert] = useState<{
    type: 'success' | 'error' | 'warning';
    message: string;
  } | null>({
    type: 'warning',
    message: '当前为演练工作台，所有动作均为模拟执行。',
  });
  const [dialogConfig, setDialogConfig] = useState<{
    open: boolean;
    title: string;
    content: string;
    onSubmit?: () => void;
  }>({ open: false, title: '', content: '' });
  const [pendingAction, setPendingAction] = useState('');
  const [uploadFileList, setUploadFileList] = useState<UploadFile[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [auditTrail, setAuditTrail] = useState<string[]>([
    '[09:20] 系统初始化完成，已加载 6 条任务。',
    '[09:24] 进入总览工作台。',
  ]);

  const activeMeta = TAB_CATALOG[activePath] ?? TAB_CATALOG['/dashboard'];
  const activeTask = tasks.find((item) => item.id === drawerTaskId) ?? null;

  const filteredTasks = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();
    return tasks.filter((task) => {
      const byActiveTabModule =
        activeMeta.moduleFilter === 'all' || task.module === activeMeta.moduleFilter;
      const byTreeModule = treeModuleFilter === 'all' || task.module === treeModuleFilter;
      const byStatus = statusFilter === 'all' || task.status === statusFilter;
      const byPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      const byKeyword =
        normalized === '' ||
        task.title.toLowerCase().includes(normalized) ||
        task.id.toLowerCase().includes(normalized) ||
        task.owner.toLowerCase().includes(normalized);
      return byActiveTabModule && byTreeModule && byStatus && byPriority && byKeyword;
    });
  }, [activeMeta.moduleFilter, keyword, priorityFilter, statusFilter, tasks, treeModuleFilter]);

  const moduleTreeData = useMemo(
    () => [
      {
        title: '全部业务域',
        value: 'all',
        key: 'all',
        children: [
          { title: '运维域', value: 'ops', key: 'ops' },
          { title: '安全域', value: 'security', key: 'security' },
          { title: '数据域', value: 'data', key: 'data' },
          { title: '流程域', value: 'workflow', key: 'workflow' },
        ],
      },
    ],
    [],
  );

  const statusChartOption = useMemo(() => {
    const statusOrder: Array<TaskStatus> = ['draft', 'review', 'running', 'blocked', 'done'];
    const statusText: Record<TaskStatus, string> = {
      draft: '草稿',
      review: '审核中',
      running: '执行中',
      blocked: '阻塞',
      done: '已完成',
    };

    const countMap = statusOrder.reduce<Record<TaskStatus, number>>(
      (acc, status) => ({ ...acc, [status]: 0 }),
      { draft: 0, review: 0, running: 0, blocked: 0, done: 0 },
    );

    filteredTasks.forEach((task) => {
      countMap[task.status] += 1;
    });

    return {
      tooltip: { trigger: 'axis' as const },
      grid: { left: 28, right: 18, top: 20, bottom: 24, containLabel: true },
      xAxis: {
        type: 'category' as const,
        data: statusOrder.map((status) => statusText[status]),
      },
      yAxis: { type: 'value' as const, minInterval: 1 },
      series: [
        {
          type: 'bar' as const,
          barMaxWidth: 28,
          data: statusOrder.map((status) => countMap[status]),
        },
      ],
    };
  }, [filteredTasks]);

  const currentPageTasks = useMemo(() => {
    const start = (tableCurrent - 1) * tablePageSize;
    return filteredTasks.slice(start, start + tablePageSize);
  }, [filteredTasks, tableCurrent, tablePageSize]);

  useEffect(() => {
    const maxPage = Math.max(1, Math.ceil(filteredTasks.length / tablePageSize));
    if (tableCurrent > maxPage) {
      setTablePageable((prev) => ({ ...prev, current: maxPage }));
    }
  }, [filteredTasks.length, tableCurrent, tablePageSize]);

  const withAsyncGuard = (label: string, mutate: () => void) => {
    setPendingAction(label);
    window.setTimeout(() => {
      const failed = Math.random() < 0.2;
      if (failed) {
        setAlert({ type: 'error', message: `操作失败：${label}，请重试。` });
        setAuditTrail((prev) => [
          `[${new Date().toLocaleTimeString()}] ${label} 执行失败。`,
          ...prev,
        ]);
        setPendingAction('');
        return;
      }
      mutate();
      setAlert({ type: 'success', message: `操作成功：${label}` });
      setAuditTrail((prev) => [
        `[${new Date().toLocaleTimeString()}] ${label} 执行成功。`,
        ...prev,
      ]);
      setPendingAction('');
    }, 520);
  };

  const openTab = (path: string) => {
    const config = TAB_CATALOG[path];
    if (!config) return;
    setTabs((prev) => (prev.some((item) => item.path === path) ? prev : [...prev, config]));
    setActivePath(path);
    setSelectedIds([]);
    setTablePageable((prev) => ({ ...prev, current: 1 }));
  };

  const handleBatchPromote = () => {
    if (!selectedIds.length) {
      setAlert({ type: 'warning', message: '请先选择任务再执行批量推进。' });
      return;
    }
    setDialogConfig({
      open: true,
      title: `批量推进 ${selectedIds.length} 个任务`,
      content: '将选中任务推进到下一个状态并记录审计日志，确认继续？',
      onSubmit: () =>
        withAsyncGuard('批量推进任务', () => {
          setTasks((prev) =>
            prev.map((task) =>
              selectedIds.includes(task.id)
                ? {
                    ...task,
                    status: nextStatus(task.status),
                    progress: Math.min(task.progress + 1, 3),
                  }
                : task,
            ),
          );
          setSelectedIds([]);
        }),
    });
  };

  const handleBatchEscalate = () => {
    if (!selectedIds.length) {
      setAlert({ type: 'warning', message: '请先选择任务再执行优先级升级。' });
      return;
    }
    withAsyncGuard('批量升级优先级', () => {
      setTasks((prev) =>
        prev.map((task) =>
          selectedIds.includes(task.id)
            ? { ...task, priority: task.priority === 'P2' ? 'P1' : 'P0' }
            : task,
        ),
      );
    });
  };

  const taskTableColumns = useMemo<ProTableColumn<TaskRecord>[]>(
    () => [
      {
        key: 'title',
        title: '任务',
        dataIndex: 'title',
        render: (_, record) => (
          <div className="task-table-meta">
            <ProEllipsis width="100%" lineClamp={1} title={record.title}>
              {record.title}
            </ProEllipsis>
            <span>{record.id}</span>
          </div>
        ),
      },
      { key: 'owner', title: '负责人', dataIndex: 'owner' },
      {
        key: 'module',
        title: '业务域',
        dataIndex: 'module',
        render: (value) => getTaskModuleLabel(value),
      },
      {
        key: 'status',
        title: '状态',
        dataIndex: 'status',
        render: (value) => getTaskStatusLabel(value),
      },
      { key: 'priority', title: '优先级', dataIndex: 'priority' },
      { key: 'updatedAt', title: '更新时间', dataIndex: 'updatedAt' },
      {
        key: 'operation',
        title: '操作',
        render: (_, record) => (
          <div className="task-table-actions">
            <ProButton size="small" type="primary" onClick={() => setDrawerTaskId(record.id)}>
              查看
            </ProButton>
            <ProButton
              size="small"
              dashed
              onClick={() =>
                withAsyncGuard(`单任务推进 ${record.id}`, () => {
                  setTasks((prev) =>
                    prev.map((item) =>
                      item.id === record.id
                        ? {
                            ...item,
                            status: nextStatus(item.status),
                            progress: Math.min(item.progress + 1, 3),
                          }
                        : item,
                    ),
                  );
                })
              }
            >
              推进
            </ProButton>
          </div>
        ),
      },
    ],
    [],
  );

  const taskDescriptionSchema = activeTask
    ? [
        { label: '任务编号', prop: 'id' },
        { label: '负责人', prop: 'owner' },
        { label: '优先级', prop: 'priority' },
        {
          label: '状态',
          prop: 'status',
          render: (value: unknown) => getTaskStatusLabel(value),
        },
        {
          label: '业务域',
          prop: 'module',
          render: (value: unknown) => getTaskModuleLabel(value),
        },
        { label: '更新时间', prop: 'updatedAt' },
      ]
    : [];

  return (
    <div className="workbench-page">
      <div className="workbench-nav">
        <ProNavigation
          defaultActiveKey={activePath}
          data={[
            { title: '总览', url: '/dashboard', icon: <DashboardOutlined /> },
            {
              title: '业务域',
              url: '/domains',
              children: [
                { title: '运维域', url: '/module/ops' },
                { title: '安全域', url: '/module/security' },
                { title: '数据域', url: '/module/data' },
              ],
            },
            { title: '流程引擎', url: '/workflow', icon: <DeploymentUnitOutlined /> },
          ]}
          onSelect={({ key }) => openTab(String(key))}
          actions={[
            {
              key: 'search',
              type: 'search',
              onClick: () => setAlert({ type: 'success', message: '已触发全局检索（演示模式）。' }),
            },
            {
              key: 'refresh',
              type: 'refresh',
              onClick: () => setAlert({ type: 'success', message: '数据刷新完成。' }),
            },
            {
              key: 'bell',
              type: 'bell',
              onClick: () => setAlert({ type: 'warning', message: '当前仍有 2 条高优先级告警。' }),
            },
            { key: 'divider', type: 'divider' },
            {
              key: 'switch',
              type: 'switch',
              onClick: () => setAlert({ type: 'success', message: '租户切换面板已打开。' }),
            },
            {
              key: 'logout',
              type: 'logout',
              onClick: () => setAlert({ type: 'warning', message: '演示模式下不可退出。' }),
            },
          ]}
          user={{
            name: '运维管理员',
            onClick: () => setAlert({ type: 'success', message: '个人信息面板已打开。' }),
          }}
        />
      </div>

      <div className="workbench-tags">
        <HeaderTags
          routes={tabs}
          activePath={activePath}
          onTabClick={(path) => openTab(path)}
          onRoutesChange={(routes) => setTabs(routes)}
          onCommand={(command, routes) => {
            setTabs(routes);
            setAuditTrail((prev) => [
              `[${new Date().toLocaleTimeString()}] 执行标签命令：${command}`,
              ...prev,
            ]);
          }}
        />
      </div>

      <div className="workbench-header">
        <ProPageHeader
          title={activeMeta.title}
          subTitle="高覆盖联动演示：筛选、分页、批量操作、抽屉、弹窗、流程状态机"
          onBack={() => openTab('/dashboard')}
          extra={
            <div className="header-extra">
              <span className="demo-ready-badge">Demo Ready</span>
              <ProButton
                dashed
                onClick={() => setAlert({ type: 'warning', message: '已切换至安全演练视图。' })}
              >
                切换演练模式
              </ProButton>
            </div>
          }
        />
        <ProBreadCrumb data={activeMeta.breadcrumb} />
      </div>

      {alert ? (
        <div className="alert-wrap">
          <ProAlert
            showIcon
            closable
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        </div>
      ) : null}

      <Grid minColumnWidth={280} gap={12} className="summary-grid">
        <ProCard header="系统资源" shadow="always">
          <div className="icon-row">
            <img src={cloudIconUrl} alt="cloud" />
            <img src={databaseIconUrl} alt="database" />
            <img src={gatewayIconUrl} alt="gateway" />
            <img src={mqIconUrl} alt="mq" />
          </div>
        </ProCard>
        <ProCard header="流程与风险" shadow="always">
          <div className="icon-row">
            <img src={shieldIconUrl} alt="shield" />
            <img src={workflowIconUrl} alt="workflow" />
            <img src={umpDashboardIconUrl} alt="dashboard" />
            <img src={umpBugIconUrl} alt="bug" />
          </div>
        </ProCard>
        <ProCard header="组件能力探针" shadow="always">
          <div className="probe-row">
            <IconFont
              name="success"
              iconStyle={{ width: 24, height: 24, border: '1px dashed #2f54eb' }}
            />
            <IconFont
              name="warning"
              iconStyle={{ width: 24, height: 24, border: '1px dashed #faad14' }}
            />
            <IconFont
              name="danger"
              iconStyle={{ width: 24, height: 24, border: '1px dashed #f5222d' }}
            />
          </div>
        </ProCard>
        <ProCard header="任务状态分布" shadow="always">
          <Suspense
            fallback={
              <div style={{ height: 220, display: 'flex', alignItems: 'center' }}>
                图表加载中...
              </div>
            }
          >
            <LazyProECharts
              option={statusChartOption}
              style={{ height: 220 }}
              onEvents={{
                click: () =>
                  setAlert({ type: 'success', message: '已触发状态分布图联动（演示模式）。' }),
              }}
            />
          </Suspense>
        </ProCard>
        <ProCard header="批量导入演练" shadow="always">
          <ProUpload
            fileList={uploadFileList}
            uploading={uploadingFiles}
            onUploadingChange={setUploadingFiles}
            onFileListChange={(nextList) => {
              setUploadFileList(nextList);
              setAuditTrail((prev) => [
                `[${new Date().toLocaleTimeString()}] 批量导入文件列表变更：${nextList.length} 个文件。`,
                ...prev,
              ]);
            }}
            onSubmitUpload={async ({ files, failedFiles }) => {
              await new Promise((resolve) => window.setTimeout(resolve, 600));

              setAuditTrail((prev) => [
                `[${new Date().toLocaleTimeString()}] 触发上传执行：共 ${files.length} 个文件，历史失败项 ${failedFiles.length} 个。`,
                ...prev,
              ]);

              const results = files.map((file) => {
                const isRejected =
                  file.name.toLowerCase().includes('fail') ||
                  file.name.toLowerCase().includes('error');
                return isRejected
                  ? {
                      uid: file.uid,
                      status: 'error' as const,
                      errorMessage: '文件校验失败：字段格式不合法',
                    }
                  : { uid: file.uid, status: 'done' as const };
              });
              return results;
            }}
            onRetry={(failedFiles) => {
              setUploadFileList((prev) =>
                prev.map((file) =>
                  failedFiles.some((failed) => failed.uid === file.uid)
                    ? { ...file, status: 'done', error: undefined, response: 'retry-success' }
                    : file,
                ),
              );
              setAuditTrail((prev) => [
                `[${new Date().toLocaleTimeString()}] 手动重试失败项：${failedFiles.map((item) => item.name).join('、') || '无'}。`,
                ...prev,
              ]);
            }}
            onComplete={(summary) => {
              setAuditTrail((prev) => [
                `[${new Date().toLocaleTimeString()}] 批量上传流程结束：成功 ${summary.successCount}，失败 ${summary.errorCount}。`,
                ...prev,
              ]);
              setAlert({
                type: summary.errorCount > 0 ? 'warning' : 'success',
                message:
                  summary.errorCount > 0
                    ? `上传结束，仍有 ${summary.errorCount} 个失败项，可使用“重试失败项”。`
                    : '上传结束，全部文件处理成功。',
              });
            }}
            maxCount={5}
          />
        </ProCard>
      </Grid>

      <div className="toolbar">
        <div className="toolbar-filters">
          <ProTreeSelect
            value={treeModuleFilter}
            treeData={moduleTreeData}
            placeholder="树形筛选业务域"
            onChange={(value) => {
              setTreeModuleFilter(isTaskModuleFilter(value) ? value : 'all');
              setTablePageable((prev) => ({ ...prev, current: 1 }));
            }}
            style={{ width: 220 }}
          />
          <SearchForm
            initialValues={searchInitialValues}
            onSearch={(values) => {
              setKeyword((values.keyword as string) || '');
              setStatusFilter(
                ((values.status as TaskStatus | 'all') || 'all') as 'all' | TaskStatus,
              );
              setPriorityFilter(
                ((values.priority as TaskPriority | 'all') || 'all') as 'all' | TaskPriority,
              );
              setTablePageable((prev) => ({ ...prev, current: 1 }));
            }}
            onReset={() => {
              setKeyword(searchInitialValues.keyword);
              setStatusFilter(searchInitialValues.status);
              setPriorityFilter(searchInitialValues.priority);
              setTreeModuleFilter('all');
              setTablePageable((prev) => ({ ...prev, current: 1 }));
            }}
            fields={[
              {
                type: 'text',
                name: 'keyword',
                label: '关键字',
                placeholder: '任务标题 / 编号 / 负责人',
              },
              {
                type: 'select',
                name: 'status',
                label: '状态',
                options: [
                  { label: '全部', value: 'all' },
                  { label: '草稿', value: 'draft' },
                  { label: '审核中', value: 'review' },
                  { label: '执行中', value: 'running' },
                  { label: '阻塞', value: 'blocked' },
                  { label: '已完成', value: 'done' },
                ],
              },
              {
                type: 'select',
                name: 'priority',
                label: '优先级',
                options: [
                  { label: '全部', value: 'all' },
                  { label: 'P0', value: 'P0' },
                  { label: 'P1', value: 'P1' },
                  { label: 'P2', value: 'P2' },
                ],
              },
            ]}
          />
        </div>
        <div className="toolbar-actions">
          <ProButton type="primary" loading={pendingAction !== ''} onClick={handleBatchPromote}>
            批量推进
          </ProButton>
          <ProButton dashed onClick={handleBatchEscalate}>
            批量升级
          </ProButton>
          <ProButton onClick={() => setSelectedIds([])}>清空选择</ProButton>
        </div>
      </div>

      <Grid minColumnWidth={360} gap={12} className="content-grid">
        <div className="task-list">
          <ProTable<TaskRecord>
            dataTestid="workbench-task-table"
            headerExtra={<strong>任务作战看板（ProTable）</strong>}
            columns={taskTableColumns}
            dataSource={currentPageTasks}
            visibleColumnKeys={visibleTaskColumnKeys}
            rowKey="id"
            rowSelection={{
              selectedRowKeys: selectedIds,
              onChange: (keys) => setSelectedIds(keys as string[]),
            }}
            pagination={{
              current: tablePageable.current,
              pageSize: tablePageable.pageSize,
              total: filteredTasks.length,
              pageSizeOptions: [3, 5, 10],
              showSizeChanger: true,
            }}
            onRefresh={() => {
              setAuditTrail((prev) => [
                `[${new Date().toLocaleTimeString()}] ProTable 手动刷新数据。`,
                ...prev,
              ]);
              setAlert({ type: 'success', message: 'ProTable 数据刷新完成。' });
            }}
            onPageChange={(current, pageSize) => setTablePageable({ current, pageSize })}
            onPageSizeChange={(current, pageSize) => setTablePageable({ current, pageSize })}
            onVisibleColumnKeysChange={(visibleKeys) => {
              setVisibleTaskColumnKeys(visibleKeys);
              setAuditTrail((prev) => [
                `[${new Date().toLocaleTimeString()}] ProTable 列可见性变更：${visibleKeys.join(', ')}`,
                ...prev,
              ]);
            }}
          />
        </div>

        <ProCard header="操作审计日志" shadow="always">
          <div className="audit-list">
            {auditTrail.map((item, index) => (
              <div key={`${item}-${index}`} className="audit-item">
                <BellOutlined /> <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="icon-row compact">
            <img src={umpAllIconUrl} alt="all" />
            <img src={umpAddIconUrl} alt="add" />
            <img src={umpSearchIconUrl} alt="search" />
          </div>
        </ProCard>
      </Grid>

      <ProDrawer
        open={activeTask !== null}
        title={activeTask ? `${activeTask.id} 详情` : '任务详情'}
        width={520}
        onClose={() => {
          setDrawerTaskId(null);
          setInnerDrawerOpen(false);
        }}
      >
        {activeTask ? (
          <div className="drawer-content">
            <ProDescription
              data={toDescriptionData(activeTask)}
              schema={taskDescriptionSchema}
              column={2}
            />
            <ProSteps
              current={Math.min(activeTask.progress, 3)}
              items={[{ title: '草稿' }, { title: '审核' }, { title: '执行' }, { title: '完成' }]}
            />
            <div className="drawer-actions">
              <ProButton
                type="primary"
                onClick={() =>
                  setDialogConfig({
                    open: true,
                    title: `审批 ${activeTask.id}`,
                    content: `确认将任务 ${activeTask.title} 推进到下一状态吗？`,
                    onSubmit: () =>
                      withAsyncGuard(`审批 ${activeTask.id}`, () => {
                        setTasks((prev) =>
                          prev.map((item) =>
                            item.id === activeTask.id
                              ? {
                                  ...item,
                                  status: nextStatus(item.status),
                                  progress: Math.min(item.progress + 1, 3),
                                }
                              : item,
                          ),
                        );
                      }),
                  })
                }
              >
                通过审批
              </ProButton>
              <ProButton onClick={() => setInnerDrawerOpen(true)}>查看轨迹</ProButton>
            </div>
          </div>
        ) : null}
      </ProDrawer>

      <ProDrawer
        open={innerDrawerOpen && activeTask !== null}
        title="执行轨迹"
        width={320}
        onClose={() => setInnerDrawerOpen(false)}
      >
        {activeTask ? (
          <ul className="trace-list">
            <li>创建任务：{activeTask.updatedAt}</li>
            <li>责任人接收：{activeTask.owner}</li>
            <li>状态同步：{statusLabel(activeTask.status)}</li>
            <li>平台回执：执行链路正常</li>
          </ul>
        ) : null}
      </ProDrawer>

      <ProDialog
        open={dialogConfig.open}
        title={dialogConfig.title}
        onClose={() => setDialogConfig({ open: false, title: '', content: '' })}
        onCancel={() => setDialogConfig({ open: false, title: '', content: '' })}
        onSubmit={() => {
          dialogConfig.onSubmit?.();
          setDialogConfig({ open: false, title: '', content: '' });
        }}
      >
        <p>{dialogConfig.content}</p>
      </ProDialog>
    </div>
  );
};

export default WorkbenchPage;
