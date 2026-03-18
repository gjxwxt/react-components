import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { Grid } from '../src/grid';
import { ProCard } from '../src/pro-card';

const meta = {
  title: 'Components/Grid/basic',
  component: Grid,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    columns: 3,
    gap: 12,
    children: ['A', 'B', 'C', 'D', 'E', 'F'].map((item) => (
      <ProCard key={item} header={`Card-${item}`}>
        {item}
      </ProCard>
    )),
  },
};

export const AutoFit: Story = {
  args: {
    minColumnWidth: 220,
    gap: 16,
    children: ['1', '2', '3', '4'].map((item) => (
      <ProCard key={item} header={`Auto-${item}`}>
        响应式网格项 {item}
      </ProCard>
    )),
  },
};
