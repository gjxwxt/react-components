import React from 'react';

import {
  HomeOutlined,
  SearchOutlined,
  SettingOutlined,
  UserOutlined,
} from '@cvicse/icons';

const resolveIconUrl = (relativePath: string) => new URL(relativePath, import.meta.url).href;

const iconEntries: Array<{ name: string; src: string }> = [
  {
    name: 'illustration-analytics.svg',
    src: resolveIconUrl('../../../../packages/components/stories/resources/svg/illustrations/illustration-analytics.svg'),
  },
  {
    name: 'illustration-security.svg',
    src: resolveIconUrl('../../../../packages/components/stories/resources/svg/illustrations/illustration-security.svg'),
  },
  {
    name: 'active-date.svg',
    src: resolveIconUrl('../../../../packages/components/stories/resources/svg/project-inner/sdt_pc/active-date.svg'),
  },
  {
    name: 'file-pdf.svg',
    src: resolveIconUrl('../../../../packages/components/stories/resources/svg/project-inner/sdt_pc/file-pdf.svg'),
  },
  {
    name: 'source100.svg',
    src: resolveIconUrl('../../../../packages/components/stories/resources/svg/project-inner/allv/source100.svg'),
  },
  {
    name: 'bank.svg',
    src: resolveIconUrl('../../../../packages/components/stories/resources/svg/project-inner/datadome/bank.svg'),
  },
  {
    name: 'druid.svg',
    src: resolveIconUrl('../../../../packages/components/stories/resources/svg/project-inner/ump/druid.svg'),
  },
];

const IconsPage: React.FC = () => (
  <div className="page">
    <h2>图标资产验证</h2>
    <p>
      用法示例：<code>{"<img src='https://xxx/icon.png' alt='icon' />"}</code>
    </p>
    <div className="row" style={{ marginTop: 12 }}>
      <HomeOutlined />
      <UserOutlined />
      <SettingOutlined />
      <SearchOutlined />
    </div>
    <div className="grid">
      {iconEntries.map(({ name, src }) => (
        <div className="card" key={name}>
          <img src={src} alt={name} className="icon" />
          <div className="name">{name}</div>
        </div>
      ))}
    </div>
  </div>
);

export default IconsPage;
