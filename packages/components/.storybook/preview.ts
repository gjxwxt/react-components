import 'antd/dist/reset.css';
import '@cvicse/style-base';
import './docs.css';
import React from 'react';
import type { Preview } from '@storybook/react';
import { ProConfigProvider } from '../src/pro-config-provider';

const preview: Preview = {
  decorators: [
    (Story) => React.createElement(ProConfigProvider, null, React.createElement(Story)),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
