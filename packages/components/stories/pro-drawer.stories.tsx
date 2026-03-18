import React, { useState } from 'react';

import { ProButton } from '../src/pro-button';
import { ProDrawer } from '../src/pro-drawer';

const meta = {
  title: '数据展示/ProDrawer-抽屉',
  component: ProDrawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

const DrawerDemo = ({ placement = 'right' as 'left' | 'right' }) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: 24 }}>
      <ProButton type="primary" onClick={() => setOpen(true)}>
        点击打开抽屉
      </ProButton>
      <ProDrawer
        drawerVisible={open}
        title="抽屉标题"
        placement={placement}
        width={420}
        onClose={() => setOpen(false)}
      >
        <div>这里是抽屉内容区域。</div>
      </ProDrawer>
    </div>
  );
};

export const 按钮触发打开 = {
  render: () => <DrawerDemo />,
};

export const 从左侧打开 = {
  render: () => <DrawerDemo placement="left" />,
};


