import React from 'react';
import { BellOutlined, ReloadOutlined } from '@ant-design/icons';
import { ProButton } from '@cvicse/components';

interface EnterpriseHeaderProps {
  title: string;
  subTitle: string;
  onRefresh: () => void;
}

export const EnterpriseHeader: React.FC<EnterpriseHeaderProps> = ({ title, subTitle, onRefresh }) => (
  <header className="enterprise-header">
    <div className="enterprise-header__meta">
      <h1>{title}</h1>
      <p>{subTitle}</p>
    </div>
    <div className="enterprise-header__actions">
      <ProButton icon={<ReloadOutlined />} onClick={onRefresh}>
        刷新
      </ProButton>
      <ProButton icon={<BellOutlined />} dashed>
        消息中心
      </ProButton>
    </div>
  </header>
);
