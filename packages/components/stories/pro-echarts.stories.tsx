import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import type { EChartsOption } from 'echarts';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProECharts, type ProEChartsRef } from '../src/pro-echarts';
import { ProPageHeader } from '../src/pro-page-header';
import { createObjectTypeDetail } from './story-type-detail';

const echartsOptionDetail = createObjectTypeDetail({
  name: 'EChartsOption',
  fields: [
    { name: 'title', type: 'object', optional: true, description: '标题组件' },
    { name: 'legend', type: 'object', optional: true, description: '图例组件' },
    { name: 'grid', type: 'object', optional: true, description: '直角坐标系内绘图网格' },
    {
      name: 'xAxis',
      type: 'object | object[]',
      optional: true,
      description: '直角坐标系 grid 中的 x 轴',
    },
    {
      name: 'yAxis',
      type: 'object | object[]',
      optional: true,
      description: '直角坐标系 grid 中的 y 轴',
    },
    { name: 'tooltip', type: 'object', optional: true, description: '提示框组件' },
    {
      name: 'series',
      type: 'object[]',
      description: '系列列表。每个系列通过 type 决定图表类型 (line, bar, pie...)',
    },
    { name: 'dataset', type: 'object | object[]', optional: true, description: '数据源管理' },
    { name: 'color', type: 'string[]', optional: true, description: '调色盘颜色列表' },
  ],
});

const baseOption: EChartsOption = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category' as const, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  yAxis: { type: 'value' as const },
  series: [{ type: 'line' as const, data: [32, 44, 40, 53, 49], smooth: true }],
};

const trendOption: EChartsOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['请求量', '告警量'] },
  grid: { left: 32, right: 16, top: 36, bottom: 24 },
  xAxis: {
    type: 'category' as const,
    boundaryGap: false,
    data: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00'],
  },
  yAxis: { type: 'value' as const },
  series: [
    {
      name: '请求量',
      type: 'line' as const,
      smooth: true,
      areaStyle: {},
      data: [120, 182, 191, 234, 290, 330],
    },
    {
      name: '告警量',
      type: 'line' as const,
      smooth: true,
      data: [12, 18, 9, 14, 22, 17],
    },
  ],
};

const channelOption: EChartsOption = {
  tooltip: { trigger: 'axis' },
  grid: { left: 32, right: 16, top: 24, bottom: 24 },
  xAxis: {
    type: 'category' as const,
    data: ['门户', 'API', '导入', '定时任务', '同步服务'],
  },
  yAxis: { type: 'value' as const },
  series: [
    {
      type: 'bar' as const,
      data: [42, 36, 28, 19, 14],
      barMaxWidth: 36,
    },
  ],
};

const meta = {
  title: '数据展示/ProECharts-图表',
  component: ProECharts,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    option: {
      description: echartsOptionDetail,
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProECharts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 经营看板: Story = {
  name: '经营看板',
  args: {
    option: trendOption,
  },
  parameters: {
    controls: {
      disable: true,
    },
    docs: {
      source: {
        code: `
<ProPageHeader title="运营分析看板" />
<div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
  <ProCard header="流量趋势">
    <ProECharts option={trendOption} style={{ height: 320 }} />
  </ProCard>
  <ProCard header="渠道分布">
    <ProECharts option={channelOption} style={{ height: 320 }} />
  </ProCard>
</div>`,
      },
    },
  },
  render: () => {
    return (
      <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: 16 }}>
        <ProPageHeader
          title="运营分析看板"
          subTitle="页面模板 / 图表看板"
          extra={
            <Space>
              <Tag color="blue">今日更新</Tag>
              <Tag color="green">自动刷新</Tag>
              <ProButton type="primary">导出报表</ProButton>
            </Space>
          }
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 16,
            marginBottom: 16,
          }}
        >
          {[
            { title: '今日请求', value: '12.8w', hint: '较昨日 +18%' },
            { title: '告警次数', value: '36', hint: '较昨日 -12%' },
            { title: '健康评分', value: '96', hint: '系统状态稳定' },
          ].map((item) => (
            <ProCard
              key={item.title}
              header={item.title}
              shadow="never"
              bodyStyle={{ minHeight: 96 }}
            >
              <div style={{ display: 'grid', gap: 8 }}>
                <div style={{ fontSize: 32, fontWeight: 600, lineHeight: 1 }}>{item.value}</div>
                <div style={{ color: '#8c8c8c' }}>{item.hint}</div>
              </div>
            </ProCard>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
          <ProCard header="流量趋势" shadow="never">
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Tag color="blue">请求量</Tag>
                <Tag color="gold">告警量</Tag>
                <Tag color="green">实时刷新</Tag>
              </div>
              <ProECharts option={trendOption} style={{ height: 320 }} />
            </div>
          </ProCard>

          <div style={{ display: 'grid', gap: 16 }}>
            <ProCard header="渠道分布" shadow="never">
              <ProECharts option={channelOption} style={{ height: 320 }} />
            </ProCard>
            <ProCard header="模板说明" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
              <div style={{ color: '#4b5563', lineHeight: 1.8 }}>
                这个模板更接近真实运营看板，适合展示多图联动、指标卡片和图表布局。
              </div>
              <div style={{ color: '#4b5563', lineHeight: 1.8 }}>
                对业务方来说，它能直接说明 ProECharts 在页面级场景中的定位，而不只是单张图表示例。
              </div>
            </ProCard>
          </div>
        </div>
      </div>
    );
  },
};

export const Basic: Story = {
  name: '基础折线图',
  args: {
    option: baseOption,
  },
};

export const Bar: Story = {
  name: '柱状图',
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
  name: '空状态',
  args: {
    option: { series: [] },
  },
  render: (args) => <ProECharts {...args} empty={<span>暂无趋势数据</span>} />,
  parameters: {
    docs: {
      source: {
        code: `
<ProECharts
  option={{ series: [] }}
  empty={<span>暂无趋势数据</span>}
/>`,
      },
    },
  },
};

export const WatchResizeOff: Story = {
  name: '关闭自动监听尺寸',
  args: {
    option: baseOption,
    watchResize: false,
  },
};

export const WithRefResize: Story = {
  name: 'Ref 手动触发重绘',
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
  parameters: {
    docs: {
      source: {
        code: `
const chartRef = useRef<ProEChartsRef>(null);

return (
  <>
    <Button onClick={() => chartRef.current?.resize()}>手动重绘</Button>
    <ProECharts option={option} ref={chartRef} />
  </>
);`,
      },
    },
  },
};

export const WithEvents: Story = {
  name: '事件回调',
  args: {
    option: baseOption,
  },
  render: () => (
    <ProECharts
      option={baseOption}
      onEvents={{
        click: () => {
          window.alert('图表被点击了');
        },
      }}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProECharts
  option={option}
  onEvents={{
    click: (params) => {
      console.log('点击了:', params.name);
    },
  }}
/>`,
      },
    },
  },
};
