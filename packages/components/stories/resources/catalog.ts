import {
  CloudIcon,
  DatabaseIcon,
  GatewayIcon,
  IllustrationAnalytics,
  IllustrationSecurity,
  MonitorIcon,
  MqIcon,
  ShieldIcon,
  UmpAddIcon,
  UmpAllIcon,
  UmpAssignmentIcon,
  UmpBugIcon,
  UmpBuildIcon,
  UmpChartIcon,
  UmpCloudQueueIcon,
  UmpDashboardIcon,
  UmpDateRangeIcon,
  UmpDownloadIcon,
  UmpSearchIcon,
  UmpSettingsIcon,
  WorkflowIcon,
} from '@cvicse/icons';

import type { IconItem } from './IconGallery';

export interface ResourceGroup {
  id: string;
  title: string;
  description: string;
  items: IconItem[];
}

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'illustrations',
    title: '插画库',
    description: '用于空状态、引导页、欢迎页的轻量插画资源。',
    items: [
      { name: 'IllustrationAnalytics', src: IllustrationAnalytics, snippet: "<img src={IllustrationAnalytics} alt='analytics' />" },
      { name: 'IllustrationSecurity', src: IllustrationSecurity, snippet: "<img src={IllustrationSecurity} alt='security' />" },
    ],
  },
  {
    id: 'middleware-business',
    title: '中间件业务图标库',
    description: '中间件平台与业务系统图标，推荐按需具名导入。',
    items: [
      { name: 'MqIcon', src: MqIcon, snippet: "<img src={MqIcon} alt='mq' />" },
      { name: 'GatewayIcon', src: GatewayIcon, snippet: "<img src={GatewayIcon} alt='gateway' />" },
      { name: 'UmpAddIcon', src: UmpAddIcon, snippet: "<img src={UmpAddIcon} alt='ump-add' />" },
      { name: 'UmpAllIcon', src: UmpAllIcon, snippet: "<img src={UmpAllIcon} alt='ump-all' />" },
      { name: 'UmpAssignmentIcon', src: UmpAssignmentIcon, snippet: "<img src={UmpAssignmentIcon} alt='ump-assignment' />" },
      { name: 'UmpBugIcon', src: UmpBugIcon, snippet: "<img src={UmpBugIcon} alt='ump-bug' />" },
      { name: 'UmpBuildIcon', src: UmpBuildIcon, snippet: "<img src={UmpBuildIcon} alt='ump-build' />" },
      { name: 'UmpChartIcon', src: UmpChartIcon, snippet: "<img src={UmpChartIcon} alt='ump-chart' />" },
      { name: 'UmpCloudQueueIcon', src: UmpCloudQueueIcon, snippet: "<img src={UmpCloudQueueIcon} alt='ump-cloud-queue' />" },
      { name: 'UmpDashboardIcon', src: UmpDashboardIcon, snippet: "<img src={UmpDashboardIcon} alt='ump-dashboard' />" },
      { name: 'UmpDateRangeIcon', src: UmpDateRangeIcon, snippet: "<img src={UmpDateRangeIcon} alt='ump-date-range' />" },
      { name: 'UmpDownloadIcon', src: UmpDownloadIcon, snippet: "<img src={UmpDownloadIcon} alt='ump-download' />" },
      { name: 'UmpSearchIcon', src: UmpSearchIcon, snippet: "<img src={UmpSearchIcon} alt='ump-search' />" },
      { name: 'UmpSettingsIcon', src: UmpSettingsIcon, snippet: "<img src={UmpSettingsIcon} alt='ump-settings' />" },
    ],
  },
  {
    id: 'project-inner',
    title: '项目内图标',
    description: '项目内通用图标。',
    items: [
      { name: 'CloudIcon', src: CloudIcon, snippet: "<img src={CloudIcon} alt='cloud' />" },
      { name: 'DatabaseIcon', src: DatabaseIcon, snippet: "<img src={DatabaseIcon} alt='database' />" },
      { name: 'ShieldIcon', src: ShieldIcon, snippet: "<img src={ShieldIcon} alt='shield' />" },
    ],
  },
  {
    id: 'ops',
    title: '运维图标',
    description: '用于监控与流程编排等运维场景。',
    items: [
      { name: 'MonitorIcon', src: MonitorIcon, snippet: "<img src={MonitorIcon} alt='monitor' />" },
      { name: 'WorkflowIcon', src: WorkflowIcon, snippet: "<img src={WorkflowIcon} alt='workflow' />" },
    ],
  },
];
