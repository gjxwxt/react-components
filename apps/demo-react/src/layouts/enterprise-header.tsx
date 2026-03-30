import React from 'react';
import { BellOutlined, GlobalOutlined, ReloadOutlined } from '@ant-design/icons';
import { ProButton } from '@cvicse/react-components';
import { Dropdown } from 'antd';
import { useDemoI18n } from '../i18n';

interface EnterpriseHeaderProps {
  title: string;
  subTitle: string;
  onRefresh: () => void;
}

export const EnterpriseHeader: React.FC<EnterpriseHeaderProps> = ({
  title,
  subTitle,
  onRefresh,
}) => {
  const { locale, setLocale, t } = useDemoI18n();

  return (
    <header className="enterprise-header">
      <div className="enterprise-header__meta">
        <h1>{title}</h1>
        <p>{subTitle}</p>
      </div>
      <div
        className="enterprise-header__actions"
        style={{ display: 'flex', gap: 8, alignItems: 'center' }}
      >
        <Dropdown
          menu={{
            items: [
              { key: 'zh-CN', label: '🇨🇳 中文' },
              { key: 'en-US', label: '🇺🇸 English' },
            ],
            onClick: ({ key }) => setLocale(key as 'zh-CN' | 'en-US'),
            selectedKeys: [locale],
          }}
          trigger={['hover']}
        >
          <ProButton icon={<GlobalOutlined />} type="text" />
        </Dropdown>
        <ProButton icon={<ReloadOutlined />} onClick={onRefresh}>
          {t.refresh}
        </ProButton>
        <ProButton icon={<BellOutlined />} dashed>
          {t.messageCenter}
        </ProButton>
      </div>
    </header>
  );
};
