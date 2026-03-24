import path from 'node:path';

import type { StorybookConfig } from '@storybook/react-vite';
import { withWorkspaceAliasesForStorybook } from '@cvicse/config-react';

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx|js|jsx)'],
  addons: ['@storybook/addon-essentials'],
  staticDirs: [
    { from: '../stories/resources/svg/illustrations', to: '/resource-svg/illustrations' },
    { from: '../stories/resources/svg/project-inner', to: '/resource-svg/project-inner' },
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  async viteFinal(baseConfig) {
    const workspaceRoot = path.resolve(__dirname, '../../..');
    return withWorkspaceAliasesForStorybook(baseConfig, { workspaceRoot });
  },
};

export default config;
