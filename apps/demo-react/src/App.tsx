import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';

import WorkbenchPage from './modules/workbench/workbench-page';
import IconsPage from './pages/icons-page';

const App: React.FC = () => (
  <div className="layout">
    <header>
      <h1>CVICSE React Components Demo</h1>
      <nav className="tabs">
        <NavLink to="/components" className={({ isActive }) => (isActive ? 'active' : '')}>
          混合演练工位
        </NavLink>
        <NavLink to="/icons" className={({ isActive }) => (isActive ? 'active' : '')}>
          图标验证
        </NavLink>
      </nav>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<WorkbenchPage />} />
        <Route path="/components" element={<WorkbenchPage />} />
        <Route path="/icons" element={<IconsPage />} />
      </Routes>
    </main>
  </div>
);

export default App;

