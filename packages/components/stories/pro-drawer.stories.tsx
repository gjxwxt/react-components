import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProButton } from '../src/pro-button';
import { ProDrawer } from '../src/pro-drawer';

const meta = {
  title: 'Components/ProDrawer',
  component: ProDrawer,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProDrawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          Open Drawer
        </ProButton>
        <ProDrawer drawerVisible={open} title="Basic Drawer" width={420} onClose={() => setOpen(false)}>
          Basic drawer content.
        </ProDrawer>
      </div>
    );
  },
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <div style={{ padding: 24 }}>
        <ProButton onClick={() => setOpen((prev) => !prev)}>
          Toggle Drawer
        </ProButton>
        <ProDrawer drawerVisible={open} title="Controlled Drawer" width={480} onClose={() => setOpen(false)}>
          This story demonstrates externally controlled open state.
        </ProDrawer>
      </div>
    );
  },
};

export const EdgeCases: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    const [innerOpen, setInnerOpen] = React.useState(false);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          Open Outer Drawer
        </ProButton>
        <ProDrawer drawerVisible={open} title="Outer Drawer" width={420} onClose={() => setOpen(false)}>
          <p>Nested drawers should keep visual and scrolling behavior stable.</p>
          <ProButton onClick={() => setInnerOpen(true)}>Open Inner Drawer</ProButton>
          <ProDrawer
            drawerVisible={innerOpen}
            title="Inner Drawer"
            width={320}
            autoWidth={100}
            getContainer={false}
            onClose={() => setInnerOpen(false)}
          >
            Inner content for nested drawer case.
          </ProDrawer>
        </ProDrawer>
      </div>
    );
  },
};
