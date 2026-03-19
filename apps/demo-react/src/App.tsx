import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { EnterpriseLayout } from './layouts/enterprise-layout';
import WorkbenchPage from './modules/workbench/workbench-page';
import IconsPage from './pages/icons-page';

const App: React.FC = () => (
  <Routes>
    <Route element={<EnterpriseLayout />}>
      <Route path="/" element={<Navigate to="/components" replace />} />
      <Route path="/dashboard" element={<Navigate to="/components" replace />} />
      <Route path="/module/:moduleKey" element={<Navigate to="/components" replace />} />
      <Route path="/workflow" element={<Navigate to="/components" replace />} />
      <Route path="/domains" element={<Navigate to="/components" replace />} />
      <Route path="/home" element={<Navigate to="/components" replace />} />
      <Route path="/components" element={<WorkbenchPage />} />
      <Route path="/icons" element={<IconsPage />} />
      <Route path="*" element={<Navigate to="/components" replace />} />
    </Route>
  </Routes>
);

export default App;
