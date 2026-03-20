import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { EnterpriseHeader } from './enterprise-header';
import { EnterpriseSidebar } from './enterprise-sidebar';

const PAGE_META: Record<string, { title: string; subTitle: string }> = {
  '/components': {
    title: '组件工位总览',
    subTitle: '左侧导航 + 右侧业务内容，模拟企业后台主框架。',
  },
  '/icons': {
    title: '图标资产验证',
    subTitle: '用于快速校验图标渲染、命名与样式表现。',
  },
  '/regression': {
    title: '组件回归场景',
    subTitle: '聚焦组件联动与关键交互路径的稳定性验收。',
  },
  '/pro-form-lab': {
    title: 'ProForm 二开演示',
    subTitle: '展示配置驱动、条件联动和统一操作区的表单能力。',
  },
  '/dynamic-form-lab': {
    title: 'DynamicForm 二开演示',
    subTitle: '展示动态行编排、行级联动、只读回放与 ref 编排能力。',
  },
  '/pro-table-lab': {
    title: 'ProTable 二开演示',
    subTitle: '展示查询联动、工具栏能力、列配置与分页协同。',
  },
};

export const EnterpriseLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = React.useState(false);

  const matchedPath = location.pathname === '/' ? '/components' : location.pathname;
  const pageMeta = PAGE_META[matchedPath] ?? PAGE_META['/components'];

  return (
    <div className="enterprise-shell">
      <aside className="enterprise-shell__sidebar">
        <EnterpriseSidebar
          selectedKey={matchedPath}
          onSelect={(path) => {
            if (path.startsWith('/')) {
              navigate(path);
            }
          }}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
        />
      </aside>

      <section className="enterprise-shell__main">
        <EnterpriseHeader
          title={pageMeta.title}
          subTitle={pageMeta.subTitle}
          onRefresh={() => {
            window.location.reload();
          }}
        />
        <div className="enterprise-shell__content">
          <Outlet />
        </div>
      </section>
    </div>
  );
};
