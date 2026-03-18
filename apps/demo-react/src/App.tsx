import React, { useMemo, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import {
  BellOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  HomeOutlined,
  SafetyOutlined,
  SearchOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons';

import {
  HeaderTags,
  ProAlert,
  ProBreadCrumb,
  ProButton,
  ProCard,
  ProDescription,
  ProDialog,
  ProDrawer,
  ProEllipsis,
  ProNavigation,
  ProPageHeader,
  ProSteps,
  ReadyBadge,
  SearchForm,
  SvgIcon,
  type HeaderTagRoute,
} from '@cvicse/components';
import {
  CloudIcon,
  DatabaseIcon,
  GatewayIcon,
  MqIcon,
  ShieldIcon,
  UmpAddIcon,
  UmpAllIcon,
  UmpBugIcon,
  UmpDashboardIcon,
  UmpSearchIcon,
  WorkflowIcon,
} from '@cvicse/icons';

type TaskStatus = 'draft' | 'review' | 'running' | 'blocked' | 'done';
type TaskPriority = 'P0' | 'P1' | 'P2';
type TaskModule = 'ops' | 'security' | 'data' | 'workflow';

interface TaskRecord {
  id: string;
  title: string;
  owner: string;
  module: TaskModule;
  status: TaskStatus;
  priority: TaskPriority;
  progress: number;
  description: string;
  updatedAt: string;
}

interface TabMeta {
  path: string;
  title: string;
  icon?: string;
  affix?: boolean;
  moduleFilter: TaskModule | 'all';
  breadcrumb: Array<{ path: string; name: string }>;
}

const TASKS: TaskRecord[] = [
  {
    id: 'TASK-901',
    title: '跨地域流量调度策略上线',
    owner: '王淼',
    module: 'ops',
    status: 'running',
    priority: 'P0',
    progress: 2,
    description: '接入南北双活入口与灰度发布策略，验证分钟级回滚链路。',
    updatedAt: '2026-03-18 09:14',
  },
  {
    id: 'TASK-902',
    title: '零信任网关策略基线巡检',
    owner: '杨璐',
    module: 'security',
    status: 'review',
    priority: 'P1',
    progress: 1,
    description: '收敛 API 网关白名单策略，补齐服务到服务鉴权覆盖率报表。',
    updatedAt: '2026-03-17 22:06',
  },
  {
    id: 'TASK-903',
    title: '指标湖多源数据对齐',
    owner: '李宇',
    module: 'data',
    status: 'blocked',
    priority: 'P1',
    progress: 1,
    description: '修复消费链路 offset 偏移，避免实时看板出现异常峰值。',
    updatedAt: '2026-03-17 18:42',
  },
  {
    id: 'TASK-904',
    title: '审批流程引擎状态机重构',
    owner: '陈舟',
    module: 'workflow',
    status: 'draft',
    priority: 'P2',
    progress: 0,
    description: '重构流程编排 DSL，新增条件分支与定时任务节点。',
    updatedAt: '2026-03-17 14:09',
  },
  {
    id: 'TASK-905',
    title: '容器网络故障自动自愈',
    owner: '许晴',
    module: 'ops',
    status: 'done',
    priority: 'P1',
    progress: 3,
    description: '完成连通性巡检与自愈动作编排，支持异常实例自动隔离。',
    updatedAt: '2026-03-16 20:11',
  },
  {
    id: 'TASK-906',
    title: '攻防演练安全事件快照',
    owner: '罗杰',
    module: 'security',
    status: 'running',
    priority: 'P0',
    progress: 2,
    description: '落盘攻击链路证据与用户行为画像，支撑审计复盘。',
    updatedAt: '2026-03-16 17:51',
  },
];

const TAB_CATALOG: Record<string, TabMeta> = {
  '/dashboard': {
    path: '/dashboard',
    title: '总览工作台',
    icon: 'dashboard',
    affix: true,
    moduleFilter: 'all',
    breadcrumb: [
      { path: '/home', name: '首页' },
      { path: '/dashboard', name: '总览工作台' },
    ],
  },
  '/module/ops': {
    path: '/module/ops',
    title: '运维域',
    icon: 'ops',
    moduleFilter: 'ops',
    breadcrumb: [
      { path: '/home', name: '首页' },
      { path: '/module', name: '业务域' },
      { path: '/module/ops', name: '运维域' },
    ],
  },
  '/module/security': {
    path: '/module/security',
    title: '安全域',
    icon: 'security',
    moduleFilter: 'security',
    breadcrumb: [
      { path: '/home', name: '首页' },
      { path: '/module', name: '业务域' },
      { path: '/module/security', name: '安全域' },
    ],
  },
  '/module/data': {
    path: '/module/data',
    title: '数据域',
    icon: 'data',
    moduleFilter: 'data',
    breadcrumb: [
      { path: '/home', name: '首页' },
      { path: '/module', name: '业务域' },
      { path: '/module/data', name: '数据域' },
    ],
  },
  '/workflow': {
    path: '/workflow',
    title: '流程引擎',
    icon: 'workflow',
    affix: true,
    moduleFilter: 'workflow',
    breadcrumb: [
      { path: '/home', name: '首页' },
      { path: '/workflow', name: '流程引擎' },
    ],
  },
};

const INITIAL_TABS: HeaderTagRoute[] = [TAB_CATALOG['/dashboard'], TAB_CATALOG['/workflow']];

function nextStatus(status: TaskStatus): TaskStatus {
  if (status === 'draft') return 'review';
  if (status === 'review') return 'running';
  if (status === 'running') return 'done';
  return status;
}

function statusLabel(status: TaskStatus): string {
  if (status === 'draft') return '草稿';
  if (status === 'review') return '审核中';
  if (status === 'running') return '执行中';
  if (status === 'blocked') return '阻塞';
  return '已完成';
}

function moduleLabel(module: TaskModule): string {
  if (module === 'ops') return '运维';
  if (module === 'security') return '安全';
  if (module === 'data') return '数据';
  return '流程';
}

const WorkbenchPage: React.FC = () => {
  const searchInitialValues = useMemo(
    () => ({
      keyword: '',
      status: 'all' as const,
      priority: 'all' as const,
    }),
    [],
  );
  const [tasks, setTasks] = useState<TaskRecord[]>(TASKS);
  const [tabs, setTabs] = useState<HeaderTagRoute[]>(INITIAL_TABS);
  const [activePath, setActivePath] = useState('/dashboard');
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | TaskPriority>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [drawerTaskId, setDrawerTaskId] = useState<string | null>(null);
  const [innerDrawerOpen, setInnerDrawerOpen] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error' | 'warning'; message: string } | null>({
    type: 'warning',
    message: '当前为演练工作台，所有动作均为模拟执行。',
  });
  const [dialogConfig, setDialogConfig] = useState<{
    open: boolean;
    title: string;
    content: string;
    width?: number;
    onSubmit?: () => void;
  }>({ open: false, title: '', content: '' });
  const [pendingAction, setPendingAction] = useState('');
  const [auditTrail, setAuditTrail] = useState<string[]>([
    '[09:20] 系统初始化完成，已加载 6 条任务。',
    '[09:24] 进入总览工作台。',
  ]);

  const pageSize = 3;
  const iconMap = useMemo(
    () => ({
      dashboard: <DashboardOutlined />,
      ops: <DeploymentUnitOutlined />,
      security: <SafetyOutlined />,
      data: <DatabaseOutlined />,
      workflow: <SettingOutlined />,
    }),
    [],
  );

  const activeMeta = TAB_CATALOG[activePath] ?? TAB_CATALOG['/dashboard'];
  const activeTask = tasks.find((item) => item.id === drawerTaskId) ?? null;

  const filteredTasks = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();
    return tasks.filter((task) => {
      const byModule = activeMeta.moduleFilter === 'all' || task.module === activeMeta.moduleFilter;
      const byStatus = statusFilter === 'all' || task.status === statusFilter;
      const byPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      const byKeyword =
        normalized === '' ||
        task.title.toLowerCase().includes(normalized) ||
        task.id.toLowerCase().includes(normalized) ||
        task.owner.toLowerCase().includes(normalized);
      return byModule && byStatus && byPriority && byKeyword;
    });
  }, [activeMeta.moduleFilter, keyword, priorityFilter, statusFilter, tasks]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / pageSize));
  const currentPageTasks = useMemo(() => {
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    return filteredTasks.slice(start, start + pageSize);
  }, [filteredTasks, page, totalPages]);

  const withAsyncGuard = (label: string, mutate: () => void) => {
    setPendingAction(label);
    window.setTimeout(() => {
      const failed = Math.random() < 0.2;
      if (failed) {
        setAlert({ type: 'error', message: `操作失败：${label}，请重试。` });
        setAuditTrail((prev) => [`[${new Date().toLocaleTimeString()}] ${label} 执行失败。`, ...prev]);
        setPendingAction('');
        return;
      }

      mutate();
      setAlert({ type: 'success', message: `操作成功：${label}` });
      setAuditTrail((prev) => [`[${new Date().toLocaleTimeString()}] ${label} 执行成功。`, ...prev]);
      setPendingAction('');
    }, 650);
  };

  const openTab = (path: string) => {
    const config = TAB_CATALOG[path];
    if (!config) {
      return;
    }
    setTabs((prev) => {
      if (prev.some((item) => item.path === path)) {
        return prev;
      }
      return [...prev, config];
    });
    setActivePath(path);
    setSelectedIds([]);
    setPage(1);
  };

  const handleBatchPromote = () => {
    if (!selectedIds.length) {
      setAlert({ type: 'warning', message: '请先选择任务再执行批量推进。' });
      return;
    }
    setDialogConfig({
      open: true,
      title: `批量推进 ${selectedIds.length} 个任务`,
      content: '将选中任务推进到下一状态，并生成审计记录，是否确认？',
      onSubmit: () =>
        withAsyncGuard('批量推进任务', () => {
          setTasks((prev) =>
            prev.map((task) =>
              selectedIds.includes(task.id)
                ? { ...task, status: nextStatus(task.status), progress: Math.min(task.progress + 1, 3) }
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
    withAsyncGuard('批量优先级升级', () => {
      setTasks((prev) =>
        prev.map((task) =>
          selectedIds.includes(task.id) ? { ...task, priority: task.priority === 'P2' ? 'P1' : 'P0' } : task,
        ),
      );
    });
  };

  const taskDescriptionSchema = activeTask
    ? [
      { label: '任务编号', prop: 'id' },
      { label: '负责人', prop: 'owner' },
      { label: '优先级', prop: 'priority' },
      { label: '状态', prop: 'status', render: (value: unknown) => statusLabel(value as TaskStatus) },
      { label: '业务域', prop: 'module', render: (value: unknown) => moduleLabel(value as TaskModule) },
      { label: '更新时间', prop: 'updatedAt' },
    ]
    : [];

  return (
    <div className="workbench-page">
      <div className="workbench-nav">
        <ProNavigation
          userName="运维管理员"
          defaultActive={activePath}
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
          onSearch={() => setAlert({ type: 'success', message: '已触发全局检索（演示模式）。' })}
          onRefresh={() => setAlert({ type: 'success', message: '数据刷新完成。' })}
          onBell={() => setAlert({ type: 'warning', message: '当前仍有 2 条高优先级告警。' })}
          onLogout={() => setAlert({ type: 'warning', message: '演示模式下不可退出。' })}
          onUserInfo={() => setAlert({ type: 'success', message: '个人信息面板已打开。' })}
          buttonConfig={{
            showSearchButton: true,
            showRefreshButton: true,
            showBellButton: true,
            showUserInfo: true,
            showSwitchButton: true,
            showDivider: true,
          }}
        />
      </div>

      <div className="workbench-tags">
        <HeaderTags
          routes={tabs}
          activePath={activePath}
          iconMap={iconMap}
          onTabClick={(path) => openTab(path)}
          onRoutesChange={(routes) => setTabs(routes)}
          onCommand={(command, routes) => {
            setTabs(routes);
            setAuditTrail((prev) => [`[${new Date().toLocaleTimeString()}] 执行标签命令：${command}`, ...prev]);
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
              <ReadyBadge label="Demo Ready" />
              <ProButton dashed onClick={() => setAlert({ type: 'warning', message: '已切换至安全演练视图。' })}>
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

      <div className="summary-grid">
        <ProCard
          header="系统资源"
          shadow="always"
          showActions
          actions={[
            { label: '导出快照', command: 'export' },
            { label: '刷新缓存', command: 'refresh' },
          ]}
          onActionClick={(command) => setAlert({ type: 'success', message: `资源面板动作：${command}` })}
        >
          <div className="icon-row">
            <img src={CloudIcon} alt="cloud" />
            <img src={DatabaseIcon} alt="database" />
            <img src={GatewayIcon} alt="gateway" />
            <img src={MqIcon} alt="mq" />
          </div>
        </ProCard>

        <ProCard header="流程与风险" shadow="always">
          <div className="icon-row">
            <img src={ShieldIcon} alt="shield" />
            <img src={WorkflowIcon} alt="workflow" />
            <img src={UmpDashboardIcon} alt="dashboard" />
            <img src={UmpBugIcon} alt="bug" />
          </div>
        </ProCard>

        <ProCard header="组件能力探针" shadow="always">
          <div className="probe-row">
            <SvgIcon name="success" iconStyle={{ width: 24, height: 24, border: '1px dashed #2f54eb' }} />
            <SvgIcon name="warning" iconStyle={{ width: 24, height: 24, border: '1px dashed #faad14' }} />
            <SvgIcon name="danger" iconStyle={{ width: 24, height: 24, border: '1px dashed #f5222d' }} />
          </div>
        </ProCard>
      </div>

      <div className="toolbar">
        <div>
          <SearchForm
            initialValues={searchInitialValues}
            onSearch={(values) => {
              setKeyword(values.keyword || '');
              setStatusFilter(values.status || 'all');
              setPriorityFilter(values.priority || 'all');
              setPage(1);
            }}
            onReset={(values) => {
              setKeyword(values.keyword || searchInitialValues.keyword);
              setStatusFilter(values.status || searchInitialValues.status);
              setPriorityFilter(values.priority || searchInitialValues.priority);
              setPage(1);
            }}
            fields={[
              { type: 'text', name: 'keyword', label: '关键字', placeholder: '任务标题 / 编号 / 负责人' },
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

      <div className="content-grid">
        <div className="task-list">
          {currentPageTasks.map((task) => {
            const checked = selectedIds.includes(task.id);
            return (
              <ProCard
                key={task.id}
                shadow="hover"
                showActions
                header={
                  <div className="task-title">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedIds((prev) =>
                          prev.includes(task.id) ? prev.filter((id) => id !== task.id) : [...prev, task.id],
                        )
                      }
                    />
                    <ProEllipsis width="calc(100% - 26px)" lineClamp={1} title={task.title}>
                      {task.title}
                    </ProEllipsis>
                  </div>
                }
                actions={[
                  { label: '查看详情', command: 'detail' },
                  { label: '推进状态', command: 'promote' },
                ]}
                onActionClick={(command) => {
                  if (command === 'detail') {
                    setDrawerTaskId(task.id);
                  }
                  if (command === 'promote') {
                    withAsyncGuard(`推进 ${task.id}`, () => {
                      setTasks((prev) =>
                        prev.map((item) =>
                          item.id === task.id
                            ? { ...item, status: nextStatus(item.status), progress: Math.min(item.progress + 1, 3) }
                            : item,
                        ),
                      );
                    });
                  }
                }}
              >
                <div className="task-meta">
                  <span>{task.id}</span>
                  <span>{moduleLabel(task.module)}</span>
                  <span>{statusLabel(task.status)}</span>
                  <span>{task.priority}</span>
                </div>
                <ProEllipsis lineClamp={2}>{task.description}</ProEllipsis>
                <div className="task-footer">
                  <span>负责人：{task.owner}</span>
                  <span>更新时间：{task.updatedAt}</span>
                </div>
                <div className="task-actions-row">
                  <ProButton type="primary" size="small" onClick={() => setDrawerTaskId(task.id)}>
                    查看
                  </ProButton>
                  <ProButton
                    size="small"
                    dashed
                    onClick={() =>
                      withAsyncGuard(`单任务推进 ${task.id}`, () => {
                        setTasks((prev) =>
                          prev.map((item) =>
                            item.id === task.id
                              ? { ...item, status: nextStatus(item.status), progress: Math.min(item.progress + 1, 3) }
                              : item,
                          ),
                        );
                      })
                    }
                  >
                    推进
                  </ProButton>
                </div>
              </ProCard>
            );
          })}

          <div className="pagination">
            <ProButton disabled={page <= 1} onClick={() => setPage((prev) => Math.max(prev - 1, 1))}>
              上一页
            </ProButton>
            <span>
              第 {page} / {totalPages} 页（共 {filteredTasks.length} 条）
            </span>
            <ProButton disabled={page >= totalPages} onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}>
              下一页
            </ProButton>
          </div>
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
            <img src={UmpAllIcon} alt="all" />
            <img src={UmpAddIcon} alt="add" />
            <img src={UmpSearchIcon} alt="search" />
          </div>
        </ProCard>
      </div>

      <ProDrawer
        drawerVisible={activeTask !== null}
        title={activeTask ? `${activeTask.id} 详情` : '任务详情'}
        width={520}
        onClose={() => {
          setDrawerTaskId(null);
          setInnerDrawerOpen(false);
        }}
      >
        {activeTask ? (
          <div className="drawer-content">
            <ProDescription data={activeTask as unknown as Record<string, unknown>} schema={taskDescriptionSchema} column={2} />
            <ProSteps
              current={Math.min(activeTask.progress, 3)}
              steps={[
                { title: '草稿' },
                { title: '审核' },
                { title: '执行' },
                { title: '完成' },
              ]}
            />
            <div className="drawer-actions">
              <ProButton
                type="primary"
                onClick={() =>
                  setDialogConfig({
                    open: true,
                    title: `审批 ${activeTask.id}`,
                    content: `确认将任务 ${activeTask.title} 推进到下一状态吗？`,
                    width: 640,
                    onSubmit: () =>
                      withAsyncGuard(`审批 ${activeTask.id}`, () => {
                        setTasks((prev) =>
                          prev.map((item) =>
                            item.id === activeTask.id
                              ? { ...item, status: nextStatus(item.status), progress: Math.min(item.progress + 1, 3) }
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
        drawerVisible={innerDrawerOpen && activeTask !== null}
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
        dialogVisible={dialogConfig.open}
        title={dialogConfig.title}
        onClose={() => setDialogConfig({ open: false, title: '', content: '' })}
        onCancel={() => setDialogConfig({ open: false, title: '', content: '' })}
        onSubmit={() => {
          dialogConfig.onSubmit?.();
          setDialogConfig({ open: false, title: '', content: '' });
        }}
        width={640}
      >
        <p>{dialogConfig.content}</p>
      </ProDialog>
    </div>
  );
};

const iconEntries: Array<{ name: string; src: string; code: string }> = [
  { name: 'CloudIcon', src: CloudIcon, code: 'CloudIcon' },
  { name: 'DatabaseIcon', src: DatabaseIcon, code: 'DatabaseIcon' },
  { name: 'ShieldIcon', src: ShieldIcon, code: 'ShieldIcon' },
  { name: 'MqIcon', src: MqIcon, code: 'MqIcon' },
  { name: 'WorkflowIcon', src: WorkflowIcon, code: 'WorkflowIcon' },
  { name: 'UmpAddIcon', src: UmpAddIcon, code: 'UmpAddIcon' },
  { name: 'UmpSearchIcon', src: UmpSearchIcon, code: 'UmpSearchIcon' },
  { name: 'UmpDashboardIcon', src: UmpDashboardIcon, code: 'UmpDashboardIcon' },
];

const IconsPage: React.FC = () => {
  return (
    <div className="page">
      <h2>图标资产验证</h2>
      <p>
        用法示例：<code>{"import { UmpAddIcon } from '@cvicse/icons'"}</code>
      </p>
      <div className="row" style={{ marginTop: 12 }}>
        <HomeOutlined />
        <UserOutlined />
        <SettingOutlined />
        <SearchOutlined />
      </div>
      <div className="grid">
        {iconEntries.map(({ name, src, code }) => (
          <div className="card" key={name}>
            <img src={src} alt={name} className="icon" />
            <div className="name">{name}</div>
            <code className="code">{code}</code>
          </div>
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="layout">
      <header>
        <h1>CVICSE React Components Demo</h1>
        <nav className="tabs">
          <NavLink to="/components" className={({ isActive }) => (isActive ? 'active' : '')}>
            混合演练工位
          </NavLink>
          <NavLink to="/icons" className={({ isActive }) => (isActive ? 'active' : '')}>
            图标验证
          </NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<WorkbenchPage />} />
          <Route path="/components" element={<WorkbenchPage />} />
          <Route path="/icons" element={<IconsPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
