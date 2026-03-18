import React from 'react';
import { HomeOutlined, SearchOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';

import {
  CloudIcon,
  DatabaseIcon,
  MqIcon,
  ShieldIcon,
  UmpAddIcon,
  UmpDashboardIcon,
  UmpSearchIcon,
  WorkflowIcon,
} from '@cvicse/icons';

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

const IconsPage: React.FC = () => (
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

export default IconsPage;

