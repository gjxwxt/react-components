import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import type { EChartsOption } from 'echarts';
import * as echarts from 'echarts';
import { Space } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProECharts, type ProEChartsRef } from '../src/pro-echarts';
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

const categoryData = ['单位1', '单位2', '单位3', '单位4', '单位5', '单位6', '单位7', '单位8'];

const defaultTitleStyle = {
  color: '#050505',
  fontSize: 28,
  fontWeight: 600,
};

const defaultAxisLabelStyle = {
  color: '#94999E',
  fontSize: 14,
};

const createLegend = (data: string[]) => ({
  data,
  textStyle: {
    color: '#94999E',
    fontSize: 14,
  },
  itemWidth: 12,
  itemHeight: 12,
  itemGap: 18,
  top: '5%',
  right: '4%',
});

const createCartesianBase = (
  title: string,
  options?: {
    legendData?: string[];
    boundaryGap?: boolean;
    shadowPointer?: boolean;
  },
): EChartsOption => ({
  title: {
    text: title,
    textStyle: defaultTitleStyle,
  },
  tooltip: options?.shadowPointer
    ? {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      }
    : {
        trigger: 'axis',
      },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
  legend: options?.legendData ? createLegend(options.legendData) : undefined,
  xAxis: [
    {
      type: 'category',
      boundaryGap: options?.boundaryGap ?? true,
      data: categoryData,
      axisLabel: defaultAxisLabelStyle,
      axisTick: {
        show: false,
      },
      axisLine: {
        show: false,
      },
    },
  ],
  yAxis: [
    {
      type: 'value',
      axisLabel: {
        ...defaultAxisLabelStyle,
        formatter: '{value}k',
      },
    },
  ],
});

const verticalGradient = (from: string, to: string) =>
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: from },
    { offset: 1, color: to },
  ]);

const lineOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', { legendData: ['图例1', '图例2'] }),
  series: [
    {
      name: '图例1',
      type: 'line',
      smooth: false,
      symbol: 'emptyCircle',
      symbolSize: 8,
      itemStyle: {
        color: '#217efd',
      },
      lineStyle: {
        width: 3,
      },
      data: [15, 12, 19, 22, 20, 34, 13, 7],
    },
    {
      name: '图例2',
      type: 'line',
      smooth: false,
      symbol: 'emptyCircle',
      symbolSize: 8,
      itemStyle: {
        color: '#409eff',
      },
      lineStyle: {
        width: 3,
      },
      data: [26, 27, 13, 15, 13, 12, 28, 17],
    },
  ],
};

const smoothLineOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', { legendData: ['图例1', '图例2'] }),
  series: [
    {
      name: '图例1',
      type: 'line',
      smooth: true,
      symbol: 'emptyCircle',
      symbolSize: 8,
      itemStyle: {
        color: '#217efd',
      },
      lineStyle: {
        width: 3,
      },
      data: [15, 12, 19, 22, 20, 34, 13, 7],
    },
    {
      name: '图例2',
      type: 'line',
      smooth: true,
      symbol: 'emptyCircle',
      symbolSize: 8,
      itemStyle: {
        color: '#409eff',
      },
      lineStyle: {
        width: 3,
      },
      data: [26, 27, 13, 15, 13, 12, 28, 17],
    },
  ],
};

const areaGradientLineOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图'),
  series: [
    {
      name: '图例1',
      type: 'line',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#0090FF',
      },
      lineStyle: {
        width: 5,
      },
      areaStyle: {
        opacity: 0.8,
        color: verticalGradient('rgba(0,144,255,1)', '#ffffff'),
      },
      data: [11, 26, 37, 15, 14, 7, 9, 13],
    },
  ],
};

const noSymbolLineOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', { legendData: ['图例1', '图例2'] }),
  series: [
    {
      name: '图例1',
      type: 'line',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#F3654A',
      },
      lineStyle: {
        width: 5,
      },
      data: [4, 11, 25, 15, 18, 9, 10, 31],
    },
    {
      name: '图例2',
      type: 'line',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#D0DF4F',
      },
      lineStyle: {
        width: 5,
      },
      data: [11, 7, 15, 21, 22, 23, 26, 15],
    },
  ],
};

const stackedAreaLineOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', {
    legendData: ['图例1', '图例2', '图例3'],
    boundaryGap: false,
  }),
  series: [
    {
      name: '图例3',
      type: 'line',
      stack: 'Total',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#EEC563',
      },
      lineStyle: {
        width: 0,
      },
      areaStyle: {
        opacity: 0.8,
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(238,197,99,1)' },
        ]),
      },
      data: [18, 32, 14, 16, 12, 8, 23, 7],
    },
    {
      name: '图例2',
      type: 'line',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#0090FF',
      },
      lineStyle: {
        width: 0,
      },
      areaStyle: {
        opacity: 0.8,
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0,144,255,1)' },
        ]),
      },
      data: [10, 21, 8, 9, 6, 8, 18, 5],
    },
    {
      name: '图例1',
      type: 'line',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#1AD598',
      },
      lineStyle: {
        width: 0,
      },
      areaStyle: {
        opacity: 0.8,
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(26,213,152,1)' },
        ]),
      },
      data: [5, 15, 17, 4, 9, 6, 15, 17],
    },
  ],
};

const dashedLineOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', { legendData: ['图例1', '图例2'] }),
  series: [
    {
      name: '图例1',
      type: 'line',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#F373AE',
      },
      lineStyle: {
        width: 3,
      },
      areaStyle: {
        opacity: 0.13,
        color: verticalGradient('#F373AE', '#ffffff'),
      },
      data: [23, 18, 16, 38, 19, 15, 21, 28],
    },
    {
      name: '图例2',
      type: 'line',
      smooth: true,
      symbol: 'none',
      itemStyle: {
        color: '#409eff',
      },
      lineStyle: {
        width: 1,
        type: 'dashed',
      },
      data: [12, 2, 19, 6, 23, 27, 31, 6],
    },
  ],
};

const stackedAreaChartOption: EChartsOption = {
  title: {
    text: 'Stacked Area Chart',
    textStyle: {
      color: '#A1A1A1',
      fontSize: 24,
    },
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985',
      },
    },
  },
  legend: {
    data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
    textStyle: {
      color: '#A1A1A1',
    },
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
  xAxis: [
    {
      type: 'category',
      boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLabel: {
        color: '#A1A1A1',
      },
    },
  ],
  yAxis: [
    {
      type: 'value',
      axisLabel: {
        color: '#A1A1A1',
      },
    },
  ],
  series: [
    {
      name: 'Email',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: { focus: 'series' },
      data: [120, 132, 101, 134, 90, 230, 210],
    },
    {
      name: 'Union Ads',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: { focus: 'series' },
      data: [220, 182, 191, 234, 290, 330, 310],
    },
    {
      name: 'Video Ads',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: { focus: 'series' },
      data: [150, 232, 201, 154, 190, 330, 410],
    },
    {
      name: 'Direct',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: { focus: 'series' },
      data: [320, 332, 301, 334, 390, 330, 320],
    },
    {
      name: 'Search Engine',
      type: 'line',
      stack: 'Total',
      label: { show: true, position: 'top' },
      areaStyle: {},
      emphasis: { focus: 'series' },
      data: [820, 932, 901, 934, 1290, 1330, 1320],
    },
  ],
};

const barOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', { shadowPointer: true }),
  series: [
    {
      name: '请求数',
      type: 'bar',
      emphasis: {
        focus: 'series',
      },
      showBackground: true,
      backgroundStyle: {
        borderRadius: [12, 12, 0, 0],
      },
      itemStyle: {
        color: '#409EFF',
        borderRadius: [12, 12, 0, 0],
      },
      data: [21, 18, 19, 28, 15, 12, 21, 27],
    },
  ],
};

const multiBarOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', {
    shadowPointer: true,
    legendData: ['图例1', '图例2'],
  }),
  yAxis: [
    {
      type: 'value',
      boundaryGap: [0, 0.01],
      axisLabel: {
        ...defaultAxisLabelStyle,
        formatter: '{value}k',
      },
    },
  ],
  series: [
    {
      name: '图例1',
      type: 'bar',
      emphasis: { focus: 'series' },
      itemStyle: {
        color: '#409EFF',
        borderRadius: [12, 12, 0, 0],
      },
      data: [30, 13, 18, 37, 20, 31, 17, 19],
    },
    {
      name: '图例2',
      type: 'bar',
      emphasis: { focus: 'series' },
      itemStyle: {
        color: '#67C23A',
        borderRadius: [12, 12, 0, 0],
      },
      data: [23, 19, 17, 31, 24, 26, 19, 26],
    },
  ],
};

const gradientBarOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图'),
  series: [
    {
      name: '请求数',
      type: 'bar',
      emphasis: {
        focus: 'series',
      },
      itemStyle: {
        color: verticalGradient('#409EFF', '#74CDFF'),
        borderRadius: [12, 12, 0, 0],
      },
      data: [21, 18, 19, 28, 15, 12, 21, 27],
    },
  ],
};

const positiveNegativeBarOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', { legendData: ['图例1', '图例2'] }),
  series: [
    {
      name: '图例1',
      type: 'bar',
      stack: 'Total',
      emphasis: { focus: 'series' },
      itemStyle: {
        color: '#8B5EF2',
        borderRadius: [12, 12, 0, 0],
      },
      data: [26, 20, 23, 20, 19, 16, 30, 25],
    },
    {
      name: '图例2',
      type: 'bar',
      stack: 'Total',
      emphasis: { focus: 'series' },
      itemStyle: {
        color: '#F96FBF',
        borderRadius: [0, 0, 12, 12],
      },
      data: [-20, -17, -18, -23, -18, -16, -19, -14],
    },
  ],
};

const stackedBarOption: EChartsOption = {
  ...createCartesianBase('折线图/趋势图', { legendData: ['图例1', '图例2'] }),
  series: [
    {
      name: '图例1',
      type: 'bar',
      stack: 'total',
      emphasis: { focus: 'series' },
      itemStyle: { color: '#409EFF' },
      data: [15, 27, 27, 30, 16, 23, 27, 15],
    },
    {
      name: '图例2',
      type: 'bar',
      stack: 'total',
      emphasis: { focus: 'series' },
      itemStyle: { color: '#FFAE34' },
      data: [7, 20, 5, 4, 5, 17, 6, 6],
    },
  ],
};

const pieData = [
  { value: 10, name: 'Green', itemStyle: { color: '#73D13D' } },
  { value: 20, name: 'Blue', itemStyle: { color: '#40A9FF' } },
  { value: 14, name: 'Yellow', itemStyle: { color: '#FADB14' } },
  { value: 20, name: 'Purple', itemStyle: { color: '#6262E5' } },
  { value: 5, name: 'Cyan', itemStyle: { color: '#36CFC9' } },
  { value: 16, name: 'Gold', itemStyle: { color: '#C9D5E2' } },
  { value: 15, name: 'Volcano', itemStyle: { color: '#FF7A45' } },
];

const pieOption: EChartsOption = {
  title: {
    text: '饼图',
    textStyle: defaultTitleStyle,
  },
  tooltip: {
    trigger: 'item',
  },
  series: [
    {
      type: 'pie',
      radius: '50%',
      data: pieData,
      labelLine: {
        length: 80,
        length2: 30,
        lineStyle: {
          width: 1,
        },
      },
      label: {
        alignTo: 'edge',
        show: true,
        formatter: '{b}\n{d}%',
        fontWeight: 'normal',
        fontSize: 18,
        color: '#000000',
      },
    },
  ],
};

const donutOption: EChartsOption = {
  tooltip: {
    trigger: 'item',
  },
  legend: {
    bottom: '4%',
    right: '2%',
    orient: 'vertical',
    icon: 'circle',
    align: 'left',
    itemGap: 20,
    textStyle: {
      fontSize: 14,
      color: '#94999E',
    },
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['20%', '52%'],
      label: {
        show: false,
        position: 'center',
      },
      emphasis: {
        scale: true,
      },
      data: pieData,
    },
  ],
};

const roseOption: EChartsOption = {
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)',
  },
  legend: {
    left: 'center',
    top: 'bottom',
    data: [
      'WebLogic 1',
      'WebLogic 2',
      'WebLogic 3',
      'WebLogic 4',
      'WebLogic 5',
      'WebLogic 6',
      'WebLogic 7',
      'WebLogic 8',
    ],
    textStyle: {
      color: '#A1A1A1',
    },
  },
  series: [
    {
      name: 'Radius Mode',
      type: 'pie',
      radius: [60, 220],
      center: ['50%', '50%'],
      roseType: 'radius',
      itemStyle: {
        borderRadius: 5,
      },
      label: {
        show: true,
      },
      emphasis: {
        label: {
          show: true,
        },
      },
      data: [
        { value: 40, name: 'WebLogic 1' },
        { value: 33, name: 'WebLogic 2' },
        { value: 28, name: 'WebLogic 3' },
        { value: 22, name: 'WebLogic 4' },
        { value: 20, name: 'WebLogic 5' },
        { value: 15, name: 'WebLogic 6' },
        { value: 12, name: 'WebLogic 7' },
        { value: 10, name: 'WebLogic 8' },
      ],
    },
  ],
};

const radarOption: EChartsOption = {
  title: {
    text: 'Basic Radar Chart',
    textStyle: {
      color: '#A1A1A1',
    },
  },
  legend: {
    data: ['AS', 'WebLogic'],
    textStyle: {
      color: '#A1A1A1',
    },
  },
  radar: {
    indicator: [
      { name: 'CPU', max: 6500 },
      { name: 'GPU', max: 16000 },
      { name: '内存', max: 30000 },
      { name: '缓存', max: 38000 },
      { name: '磁盘', max: 52000 },
    ],
  },
  series: [
    {
      name: 'Budget vs spending',
      type: 'radar',
      data: [
        {
          value: [4200, 3000, 20000, 35000, 50000, 18000],
          name: 'AS',
        },
        {
          value: [5000, 14000, 28000, 26000, 42000, 21000],
          name: 'WebLogic',
        },
      ],
    },
  ],
};

const emptyOption: EChartsOption = {
  ...createCartesianBase('空状态', { legendData: ['图例1', '图例2'] }),
  series: [],
};

const meta = {
  title: '数据展示/ProECharts-图表',
  component: ProECharts,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    style: {
      height: 400,
    },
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

export const Line: Story = {
  name: '折线图',
  args: {
    option: lineOption,
  },
};

export const SmoothLine: Story = {
  name: '平滑折线图',
  args: {
    option: smoothLineOption,
  },
};

export const AreaGradientLine: Story = {
  name: '折线图区域渐变',
  args: {
    option: areaGradientLineOption,
  },
};

export const NoSymbolLine: Story = {
  name: '无节点折线图',
  args: {
    option: noSymbolLineOption,
  },
};

export const StackedAreaLine: Story = {
  name: '折线图区域堆叠',
  args: {
    option: stackedAreaLineOption,
  },
};

export const DashedLine: Story = {
  name: '虚线折线图',
  args: {
    option: dashedLineOption,
  },
};

export const StackedArea: Story = {
  name: '渐变堆叠面积图',
  args: {
    option: stackedAreaChartOption,
  },
};

export const Bar: Story = {
  name: '柱状图',
  args: {
    option: barOption,
  },
};

export const MultiBar: Story = {
  name: '多数据柱状图',
  args: {
    option: multiBarOption,
  },
};

export const GradientBar: Story = {
  name: '渐变柱状图',
  args: {
    option: gradientBarOption,
  },
};

export const PositiveNegativeBar: Story = {
  name: '正负柱状图',
  args: {
    option: positiveNegativeBarOption,
  },
};

export const StackedBar: Story = {
  name: '堆叠柱状图',
  args: {
    option: stackedBarOption,
  },
};

export const Pie: Story = {
  name: '饼图',
  args: {
    option: pieOption,
  },
};

export const Donut: Story = {
  name: '环形图',
  args: {
    option: donutOption,
  },
};

export const Rose: Story = {
  name: '南丁格尔玫瑰图',
  args: {
    option: roseOption,
    style: {
      height: 500,
    },
  },
};

export const Radar: Story = {
  name: '雷达图',
  args: {
    option: radarOption,
  },
};

export const EmptyState: Story = {
  name: '空状态',
  args: {
    option: emptyOption,
  },
};

export const WithRefResize: Story = {
  name: 'Ref 手动触发重绘',
  args: {
    option: smoothLineOption,
  },
  render: (args) => {
    const chartRef = React.useRef<ProEChartsRef>(null);

    return (
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <ProButton
          onClick={() => {
            chartRef.current?.resize();
          }}
        >
          手动触发 resize
        </ProButton>
        <ProECharts {...args} ref={chartRef} />
      </Space>
    );
  },
};
