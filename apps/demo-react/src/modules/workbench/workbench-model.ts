import {
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { HeaderTagRoute } from '@cvicse/react-components';

export type TaskStatus = 'draft' | 'review' | 'running' | 'blocked' | 'done';
export type TaskPriority = 'P0' | 'P1' | 'P2';
export type TaskModule = 'ops' | 'security' | 'data' | 'workflow';

export interface TaskRecord {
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

export interface TabMeta extends HeaderTagRoute {
  moduleFilter: TaskModule | 'all';
  breadcrumb: Array<{ path: string; name: string }>;
}

export const TASKS: TaskRecord[] = [
  {
    id: 'TASK-901',
    title: '跨地域流量调度策略上线',
    owner: '王晨',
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
    owner: '杨璇',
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
    description: '落盘攻击链路证据与用户行为画像，支持审计复盘。',
    updatedAt: '2026-03-16 17:51',
  },
];

export const TAB_CATALOG: Record<string, TabMeta> = {
  '/dashboard': {
    path: '/dashboard',
    title: '总览工作台',
    icon: DashboardOutlined,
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
    icon: DeploymentUnitOutlined,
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
    icon: SettingOutlined,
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
    icon: DatabaseOutlined,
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
    icon: DeploymentUnitOutlined,
    affix: true,
    moduleFilter: 'workflow',
    breadcrumb: [
      { path: '/home', name: '首页' },
      { path: '/workflow', name: '流程引擎' },
    ],
  },
};

export const INITIAL_TABS: HeaderTagRoute[] = [TAB_CATALOG['/dashboard'], TAB_CATALOG['/workflow']];

export function nextStatus(status: TaskStatus): TaskStatus {
  if (status === 'draft') return 'review';
  if (status === 'review') return 'running';
  if (status === 'running') return 'done';
  return status;
}

export function statusLabel(status: TaskStatus): string {
  if (status === 'draft') return '草稿';
  if (status === 'review') return '审核中';
  if (status === 'running') return '执行中';
  if (status === 'blocked') return '阻塞';
  return '已完成';
}

export function moduleLabel(module: TaskModule): string {
  if (module === 'ops') return '运维';
  if (module === 'security') return '安全';
  if (module === 'data') return '数据';
  return '流程';
}
