import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { EnterpriseLayout } from './layouts/enterprise-layout';
import WorkbenchPage from './modules/workbench/workbench-page';
import DynamicFormLabPage from './pages/dynamic-form-lab-page';
import IconsPage from './pages/icons-page';
import ProFormLabPage from './pages/pro-form-lab-page';
import ProTableLabPage from './pages/pro-table-lab-page';
import RegressionPage from './pages/regression-page';

import { ProConfigProvider } from '@cvicse/react-components';
import { DemoI18nContext, demoTexts, type DemoLocaleKey } from './i18n';

const App: React.FC = () => {
  const [locale, setLocale] = React.useState<DemoLocaleKey>('zh-CN');

  const i18nValue = React.useMemo(
    () => ({
      locale,
      setLocale,
      t: demoTexts[locale],
    }),
    [locale],
  );

  return (
    <DemoI18nContext.Provider value={i18nValue}>
      <ProConfigProvider locale={locale}>
        <Routes>
          <Route element={<EnterpriseLayout />}>
            <Route path="/" element={<Navigate to="/components" replace />} />
            <Route path="/dashboard" element={<Navigate to="/components" replace />} />
            <Route path="/module/:moduleKey" element={<Navigate to="/components" replace />} />
            <Route path="/workflow" element={<Navigate to="/components" replace />} />
            <Route path="/domains" element={<Navigate to="/components" replace />} />
            <Route path="/home" element={<Navigate to="/components" replace />} />
            <Route path="/components" element={<WorkbenchPage />} />
            <Route path="/pro-form-lab" element={<ProFormLabPage />} />
            <Route path="/dynamic-form-lab" element={<DynamicFormLabPage />} />
            <Route path="/pro-table-lab" element={<ProTableLabPage />} />
            <Route path="/regression" element={<RegressionPage />} />
            <Route path="/icons" element={<IconsPage />} />
            <Route path="*" element={<Navigate to="/components" replace />} />
          </Route>
        </Routes>
      </ProConfigProvider>
    </DemoI18nContext.Provider>
  );
};

export default App;
