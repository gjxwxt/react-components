import React from 'react';

import { ProEllipsis } from '../src/pro-ellipsis';

const meta = {
  title: '数据展示/ProEllipsis-文本省略',
  component: ProEllipsis,
  tags: ['autodocs'],
};

export default meta;

const longText =
  '这是一段用于演示省略效果的长文本，这是一段用于演示省略效果的长文本，这是一段用于演示省略效果的长文本。';

export const 单行省略 = {
  render: () => (
    <ProEllipsis width="280px" lineClamp={1}>
      {longText}
    </ProEllipsis>
  ),
};

export const 多行省略 = {
  render: () => (
    <ProEllipsis width="280px" lineClamp={2}>
      {longText}
    </ProEllipsis>
  ),
};


