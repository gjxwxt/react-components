import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { Grid } from '../src/grid';
import { ProCard } from '../src/pro-card';
import { createObjectTypeDetail } from './story-type-detail';

const gridPropsDetail = createObjectTypeDetail({
  name: 'GridProps',
  fields: [
    {
      name: 'columnGap',
      type: 'number | string',
      optional: true,
      description: '列间距，优先级高于 gap',
    },
  ],
  notes: [
    '自适应模式：如果不设置 columns，Grid 会根据 minColumnWidth 自动计算每行可以容纳的列数。',
    '间距支持 standard antd value (number) 或 CSS 字符串（如 "1rem 2rem"）。',
  ],
  example: [
    '<Grid gap={16} minColumnWidth={300}>',
    '  <ProCard>卡片 A</ProCard>',
    '  <ProCard>卡片 B</ProCard>',
    '</Grid>',
  ],
});

const meta = {
  title: '布局/Grid-栅格',
  component: Grid,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    columns: {
      control: 'number',
      description: '网格布局列数控制。如果不传则开启自适应布局。',
      table: {
        type: {
          summary: 'number',
          detail: gridPropsDetail,
        },
      },
    },
    minColumnWidth: { control: 'number' },
    gap: { control: 'text' },
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: '基础网格 (固定列)',
  args: {
    columns: 3,
    gap: 16,
    children: ['A', 'B', 'C', 'D', 'E', 'F'].map((item) => (
      <ProCard key={item} header={`卡片 ${item}`} shadow="hover">
        固定 3 列布局示例内容 {item}
      </ProCard>
    )),
  },
  parameters: {
    docs: {
      source: {
        code: `
<Grid columns={3} gap={16}>
  <ProCard header="A">内容</ProCard>
  <ProCard header="B">内容</ProCard>
  <ProCard header="C">内容</ProCard>
</Grid>`,
      },
    },
  },
};

export const AutoFit: Story = {
  name: '响应式自适应',
  args: {
    minColumnWidth: 280,
    gap: 16,
    children: [1, 2, 3, 4, 5, 6].map((item) => (
      <ProCard key={item} header={`响应式项 ${item}`} shadow="hover">
        无需指定列数，根据容器宽度自动填充。每列最小宽度为 280px。
      </ProCard>
    )),
  },
  parameters: {
    docs: {
      source: {
        code: `
<Grid minColumnWidth={280} gap={16}>
  {/* 自动根据屏幕宽度决定显示 1/2/3/4 列 */}
  <ProCard>内容</ProCard>
  <ProCard>内容</ProCard>
</Grid>`,
      },
    },
  },
};

export const MixedGap: Story = {
  name: '纵横间距分离',
  args: {
    columns: 2,
    rowGap: 8,
    columnGap: 24,
    children: [1, 2, 3, 4].map((item) => (
      <ProCard key={item} header={`项目 ${item}`}>
        行间距 8px，列间距 24px
      </ProCard>
    )),
  },
  parameters: {
    docs: {
      source: {
        code: `
<Grid columns={2} rowGap={8} columnGap={24}>
  <ProCard>1</ProCard>
  <ProCard>2</ProCard>
</Grid>`,
      },
    },
  },
};
