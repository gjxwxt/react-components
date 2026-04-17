import 'antd/dist/reset.css';
import '@cvicse/react-style-base';
import './docs.css';
import React from 'react';
import type { Preview } from '@storybook/react';
import { ProConfigProvider } from '../src/pro-config-provider';

const preview: Preview = {
  decorators: [(Story) => React.createElement(ProConfigProvider, null, React.createElement(Story))],
  parameters: {
    options: {
      storySort: {
        method: 'alphabetical',
        locales: 'zh-Hans-CN',
        order: [
          '项目简介',
          '页面模板',
          '通用',
          '布局',
          '导航',
          '数据展示',
          '反馈',
          '设计资源',
          '其他',
          '*',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
