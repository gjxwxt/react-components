import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProEllipsis, ProEllipsisProps } from '../src/pro-ellipsis';
import { createObjectTypeDetail } from './story-type-detail';

const proEllipsisTypeDetail = createObjectTypeDetail({
  name: 'ProEllipsisProps',
  fields: [
    {
      name: 'width',
      type: 'string | number',
      optional: true,
      description: '文本容器宽度',
    },
    {
      name: 'lineClamp',
      type: 'number',
      optional: true,
      description: '最大显示行数',
    },
    {
      name: 'title',
      type: 'ReactNode',
      optional: true,
      description: 'Tooltip 展示文案，不传时回退为 children',
    },
    {
      name: 'dataTestid',
      type: 'string',
      optional: true,
      description: '测试钩子 ID',
    },
    {
      name: 'className',
      type: 'string',
      optional: true,
      description: '文本容器类名',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      optional: true,
      description: '文本容器样式',
    },
  ],
  notes: ['继承 antd Tooltip 的大部分原生能力，如 placement、color、zIndex 等仍可继续使用。'],
});

const meta: Meta<typeof ProEllipsis> = {
  title: '数据展示/ProEllipsis-文本省略',
  component: ProEllipsis,
  tags: ['autodocs'],
  argTypes: {
    width: {
      control: 'text',
      description: '文本容器宽度',
      table: {
        type: {
          summary: 'string | number',
          detail: proEllipsisTypeDetail,
        },
      },
    },
    lineClamp: {
      control: 'number',
      description: '最大显示行数',
    },
    placement: {
      control: 'select',
      options: [
        'top',
        'left',
        'right',
        'bottom',
        'topLeft',
        'topRight',
        'bottomLeft',
        'bottomRight',
        'leftTop',
        'leftBottom',
        'rightTop',
        'rightBottom',
      ],
      description: '气泡框位置',
    },
    color: {
      control: 'color',
      description: '气泡框背景色',
    },
    mouseEnterDelay: {
      control: 'number',
      description: '鼠标移入后延时多少秒才显示气泡',
    },
    zIndex: {
      control: 'number',
      description: '气泡的 z-index',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          '基于 antd Tooltip 封装的文本省略组件，支持多行省略，并具备自动感知截断状态的能力（仅在文本真正发生截断时才显示 Tooltip）。',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProEllipsis>;

const longText =
  '这是一段用于演示省略效果的长文本，这是一段用于演示省略效果的长文本，这是一段用于演示省略效果的长文本。';

export const 基础演示: Story = {
  args: {
    width: '400px',
    lineClamp: 1,
    placement: 'top',
    children: longText,
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProEllipsis width="400px" lineClamp={1} placement="top">
  ${longText}
</ProEllipsis>
`,
      },
    },
  },
  render: (args: ProEllipsisProps) => (
    <div
      style={{ padding: '24px', backgroundColor: '#fafafa', width: '600px', borderRadius: '4px' }}
    >
      <ProEllipsis {...args} />
    </div>
  ),
};

export const 单行省略: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div style={{ width: '400px' }}>
  <ProEllipsis lineClamp={1}>
    ${longText}
  </ProEllipsis>
</div>
`,
      },
    },
  },
  render: () => (
    <div style={{ width: '400px' }}>
      <ProEllipsis lineClamp={1}>{longText}</ProEllipsis>
    </div>
  ),
};

export const 多行省略: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div style={{ width: '280px' }}>
  <ProEllipsis lineClamp={2}>
    ${longText}
  </ProEllipsis>
</div>
`,
      },
    },
  },
  render: () => (
    <div style={{ width: '280px' }}>
      <ProEllipsis lineClamp={2}>{longText}</ProEllipsis>
    </div>
  ),
};

export const 透传Tooltip属性: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div style={{ width: '400px' }}>
  <ProEllipsis
    lineClamp={1}
    color="purple"
    placement="bottomLeft"
    overlayInnerStyle={{ maxWidth: '500px', fontSize: '14px' }}
  >
    ${longText}
  </ProEllipsis>
</div>
`,
      },
    },
  },
  render: () => (
    <div style={{ width: '400px' }}>
      <ProEllipsis
        lineClamp={1}
        color="purple"
        placement="bottomLeft"
        overlayInnerStyle={{ maxWidth: '500px', fontSize: '14px' }}
      >
        {longText}
      </ProEllipsis>
    </div>
  ),
};

export const 文本未截断则无提示: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div style={{ width: '400px', backgroundColor: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
  <ProEllipsis lineClamp={1}>
    这是一段只占几个字的极短文本，不会被截断，所以绝不触发气泡。
  </ProEllipsis>
</div>
`,
      },
    },
  },
  render: () => (
    <div
      style={{ width: '400px', backgroundColor: '#f5f5f5', padding: '12px', borderRadius: '4px' }}
    >
      <ProEllipsis lineClamp={1}>
        这是一段只占几个字的极短文本，不会被截断，所以绝不触发气泡。
      </ProEllipsis>
    </div>
  ),
};
