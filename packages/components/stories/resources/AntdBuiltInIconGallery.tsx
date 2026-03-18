import React from 'react';
import { message } from 'antd';
import {
  AlertOutlined,
  CloudServerOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  HomeOutlined,
  SettingOutlined,
  UserOutlined,
} from '@cvicse/icons';

import './icon-gallery.css';

interface AntdIconItem {
  name: string;
  component: React.ReactNode;
}

const iconItems: AntdIconItem[] = [
  { name: 'HomeOutlined', component: <HomeOutlined /> },
  { name: 'UserOutlined', component: <UserOutlined /> },
  { name: 'SettingOutlined', component: <SettingOutlined /> },
  { name: 'DatabaseOutlined', component: <DatabaseOutlined /> },
  { name: 'DeploymentUnitOutlined', component: <DeploymentUnitOutlined /> },
  { name: 'CloudServerOutlined', component: <CloudServerOutlined /> },
  { name: 'AlertOutlined', component: <AlertOutlined /> },
];

const copySnippet = async (name: string) => {
  const code = `<${name} />`;
  try {
    await navigator.clipboard.writeText(code);
    message.success('代码已复制');
  } catch {
    message.error('复制失败，请手动复制');
  }
};

export const AntdBuiltInIconGallery: React.FC = () => {
  return (
    <div className="icon-gallery-wrap">
      <div className="icon-gallery-tip">点击图标卡片复制 {'<IconName />'} 示例代码</div>
      <div className="icon-gallery-grid">
        {iconItems.map((item) => (
          <div
            key={item.name}
            className="icon-gallery-card"
            role="button"
            tabIndex={0}
            onClick={() => {
              void copySnippet(item.name);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                void copySnippet(item.name);
              }
            }}
          >
            <div className="icon-gallery-preview" style={{ fontSize: 24 }}>
              {item.component}
            </div>
            <div className="icon-gallery-name">{item.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
