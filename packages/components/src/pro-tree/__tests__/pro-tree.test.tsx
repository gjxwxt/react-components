import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import '../../__tests__/setup';
import { ProConfigProvider } from '../../pro-config-provider';
import { ProTree } from '..';

describe('ProTree', () => {
  afterEach(cleanup);

  const treeData = [
    {
      title: '研发中心',
      key: 'dev',
      children: [{ title: '前端架构组', key: 'fe' }],
    },
  ];

  it('uses dedicated action locale text instead of search text', () => {
    render(
      <ProTree
        treeData={treeData}
        defaultExpandAll
        actionRender={() => <button type="button">编辑</button>}
      />,
    );

    expect(screen.getByTestId('pro-tree--node-dev-actions')).toHaveAttribute('aria-label', '研发中心 操作');
  });

  it('updates action aria label when locale changes', () => {
    render(
      <ProConfigProvider locale="en-US">
        <ProTree
          treeData={treeData}
          defaultExpandAll
          actionRender={() => <button type="button">Edit</button>}
        />
      </ProConfigProvider>,
    );

    expect(screen.getByTestId('pro-tree--node-dev-actions')).toHaveAttribute('aria-label', '研发中心 Actions');
  });
});
