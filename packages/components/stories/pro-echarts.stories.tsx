import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import type { EChartsOption } from 'echarts';

import { ProECharts } from '../src/pro-echarts';

const baseOption: EChartsOption = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category' as const, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  yAxis: { type: 'value' as const },
  series: [{ type: 'line' as const, data: [32, 44, 40, 53, 49], smooth: true }],
};

const meta = {
  title: 'Components/ProECharts/basic',
  component: ProECharts,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProECharts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    option: baseOption,
  },
};

export const Bar: Story = {
  args: {
    option: {
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category' as const, data: ['P0', 'P1', 'P2'] },
      yAxis: { type: 'value' as const },
      series: [{ type: 'bar' as const, data: [6, 14, 9] }],
    },
  },
};

export const WithEvents: Story = {
  args: {
    option: baseOption,
  },
  render: () => (
    <ProECharts
      option={baseOption}
      onEvents={{
        click: () => {
          // eslint-disable-next-line no-alert
          window.alert('Chart clicked');
        },
      }}
    />
  ),
};
