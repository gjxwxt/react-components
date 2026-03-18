import React from 'react';

import { SvgIcon } from '../src/svg-icon';

const meta = {
  title: '通用/SvgIcon-图标样式类',
  component: SvgIcon,
  tags: ['autodocs'],
};

export default meta;

export const 基础示例 = {
  render: () => <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 20 }} />,
};

