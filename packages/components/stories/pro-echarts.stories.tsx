import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import type { EChartsOption } from 'echarts';

import { ProButton } from '../src/pro-button';
import { ProECharts, type ProEChartsRef } from '../src/pro-echarts';

const baseOption: EChartsOption = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category' as const, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  yAxis: { type: 'value' as const },
  series: [{ type: 'line' as const, data: [32, 44, 40, 53, 49], smooth: true }],
};

const meta = {
  title: 'Components/ProECharts',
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

export const EmptyState: Story = {
  args: {
    option: { series: [] },
  },
  render: (args) => <ProECharts {...args} empty={<span>暂无趋势数据</span>} />,
};

export const WatchResizeOff: Story = {
  args: {
    option: baseOption,
    watchResize: false,
  },
};

export const WithRefResize: Story = {
  args: {
    option: baseOption,
  },
  render: (args) => {
    const chartRef = React.useRef<ProEChartsRef>(null);
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <ProButton
          onClick={() => {
            chartRef.current?.resize();
          }}
        >
          手动触发 resize
        </ProButton>
        <ProECharts {...args} ref={chartRef} />
      </div>
    );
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
          window.alert('Chart clicked');
        },
      }}
    />
  ),
};
