import React, { useState } from 'react';
import { Route, Routes, NavLink } from 'react-router-dom';

import { ProButton, ProDialog } from '@cvicse/components';
import {
  CloudIcon,
  DatabaseIcon,
  HomeOutlined,
  MqIcon,
  SettingOutlined,
  ShieldIcon,
  UmpAddIcon,
  UmpSearchIcon,
  UserOutlined,
} from '@cvicse/icons';

const ComponentsPage: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="page">
      <h2>组件验证</h2>
      <p>用于验证组件库在真实业务工程中的引用效果。</p>
      <div className="row">
        <ProButton type="primary" onClick={() => setOpen(true)}>
          打开 ProDialog
        </ProButton>
        <ProButton dashed>虚线按钮</ProButton>
      </div>
      <ProDialog dialogVisible={open} title="Demo Dialog" onClose={() => setOpen(false)} onSubmit={() => setOpen(false)}>
        <p>这里是通过 demo 应用真实引用的 ProDialog。</p>
      </ProDialog>
    </div>
  );
};

const iconEntries: Array<{ name: string; src: string; code: string }> = [
  { name: 'CloudIcon', src: CloudIcon, code: 'CloudIcon' },
  { name: 'DatabaseIcon', src: DatabaseIcon, code: 'DatabaseIcon' },
  { name: 'ShieldIcon', src: ShieldIcon, code: 'ShieldIcon' },
  { name: 'MqIcon', src: MqIcon, code: 'MqIcon' },
  { name: 'UmpAddIcon', src: UmpAddIcon, code: 'UmpAddIcon' },
  { name: 'UmpSearchIcon', src: UmpSearchIcon, code: 'UmpSearchIcon' },
];

const IconsPage: React.FC = () => {
  return (
    <div className="page">
      <h2>图标验证</h2>
      <p>用法示例：<code>{"import { UmpAddIcon } from '@cvicse/icons'"}</code></p>
      <div className="row" style={{ marginTop: 12 }}>
        <HomeOutlined />
        <UserOutlined />
        <SettingOutlined />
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
            组件验证
          </NavLink>
          <NavLink to="/icons" className={({ isActive }) => (isActive ? 'active' : '')}>
            图标验证
          </NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ComponentsPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/icons" element={<IconsPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
