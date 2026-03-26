import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { EnterpriseHeader } from './enterprise-header';
import { EnterpriseSidebar } from './enterprise-sidebar';
import { useDemoI18n } from '../i18n';

export const EnterpriseLayout: React.FC = () => {
  const { t } = useDemoI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = React.useState(false);

  const PAGE_META: Record<string, { title: string; subTitle: string }> = React.useMemo(() => ({
    '/components': {
      title: t.pageMixedTitle,
      subTitle: t.pageMixedSubTitle,
    },
    '/icons': {
      title: t.pageIconsTitle,
      subTitle: t.pageIconsSubTitle,
    },
    '/regression': {
      title: t.pageRegressionTitle,
      subTitle: t.pageRegressionSubTitle,
    },
    '/pro-form-lab': {
      title: t.pageProFormTitle,
      subTitle: t.pageProFormSubTitle,
    },
    '/dynamic-form-lab': {
      title: t.pageDynamicFormTitle,
      subTitle: t.pageDynamicFormSubTitle,
    },
    '/pro-table-lab': {
      title: t.pageProTableTitle,
      subTitle: t.pageProTableSubTitle,
    },
  }), [t]);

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

