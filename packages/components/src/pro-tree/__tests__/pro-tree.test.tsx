import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { ProConfigProvider } from '../../pro-config-provider/index.js';
import { ProTree } from '..';

describe('ProTree', () => {
  afterEach(cleanup);

  const treeData = [
    {
      title: '研发中心',
      key: 'dev',
      children: [
        { title: '前端架构组', key: 'fe' },
        { title: '后端架构组', key: 'be' },
      ],
    },
  ];
  const deepTreeData = [
    {
      title: '研发中心',
      key: 'dev',
      children: [
        {
          title: '前端架构组',
          key: 'fe',
          children: [{ title: '平台工程', key: 'platform' }],
        },
        { title: '后端架构组', key: 'be' },
      ],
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

    expect(screen.getByTestId('pro-tree--node-dev-actions')).toHaveAttribute(
      'aria-label',
      '研发中心 操作',
    );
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

    expect(screen.getByTestId('pro-tree--node-dev-actions')).toHaveAttribute(
      'aria-label',
      '研发中心 Actions',
    );
  });

  it('keeps descendant nodes visible when local search matches an ancestor node', async () => {
    vi.useFakeTimers();

    render(<ProTree treeData={treeData} defaultExpandAll showSearch />);

    fireEvent.change(screen.getByPlaceholderText('搜索'), {
      target: { value: '研发' },
    });

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(screen.queryByText('前端架构组')).toBeInTheDocument();
    expect(screen.queryByText('后端架构组')).toBeInTheDocument();
  });

  it('does not lock tree height when treeHeight is omitted', () => {
    const { container } = render(<ProTree treeData={treeData} defaultExpandAll />);
    const listHolder = container.querySelector('.ant-tree-list-holder');
    expect(listHolder).not.toBeNull();
    expect((listHolder as HTMLElement).style.maxHeight).toBe('');
  });

  it('uses explicit treeHeight as the virtual list holder max-height', () => {
    const { container } = render(<ProTree treeData={treeData} defaultExpandAll treeHeight={120} />);
    const listHolder = container.querySelector('.ant-tree-list-holder');
    expect(listHolder).not.toBeNull();
    expect((listHolder as HTMLElement).style.maxHeight).toBe('120px');
  });

  it('enables panel mode by default', () => {
    render(<ProTree treeData={treeData} />);

    expect(screen.getByTestId('pro-tree')).toHaveAttribute('data-panel', 'true');
  });

  it('supports disabling panel mode explicitly', () => {
    render(<ProTree treeData={treeData} panel={false} />);

    expect(screen.getByTestId('pro-tree')).toHaveAttribute('data-panel', 'false');
  });

  it('honors defaultExpandAll when expanded keys are not controlled', () => {
    render(<ProTree treeData={treeData} defaultExpandAll treeHeight={240} />);

    expect(screen.getByText('前端架构组')).toBeInTheDocument();
    expect(screen.getByText('后端架构组')).toBeInTheDocument();
  });

  it('renders title in panel mode when provided', () => {
    render(<ProTree title="业务域筛选" treeData={treeData} />);

    expect(screen.getByText('业务域筛选')).toBeInTheDocument();
  });

  it('renders locale empty state when treeData is empty', () => {
    render(<ProTree treeData={[]} />);

    expect(screen.getByText('暂无数据')).toBeInTheDocument();
    expect(screen.getByTestId('pro-tree-empty-illustration--root')).toBeInTheDocument();
  });

  it('supports customizing default empty illustration size', () => {
    render(<ProTree treeData={[]} emptyImageSize={{ width: 220, height: 140 }} />);

    const emptyRoot = screen.getByTestId('pro-tree-empty-illustration--empty');
    const imageWrap = emptyRoot.querySelector('.ant-empty-image');
    expect(imageWrap).toHaveStyle({ width: '220px', height: '140px' });
    expect(screen.getByTestId('pro-tree-empty-illustration--illustration-svg')).toHaveStyle({
      width: '100%',
      height: '100%',
    });
  });

  it('renders custom empty state when empty is provided', () => {
    render(<ProTree treeData={[]} empty={<div>自定义空态</div>} />);

    expect(screen.getByText('自定义空态')).toBeInTheDocument();
    expect(screen.queryByText('暂无数据')).not.toBeInTheDocument();
  });

  it('updates empty state text when locale changes', () => {
    render(
      <ProConfigProvider locale="en-US">
        <ProTree treeData={[]} />
      </ProConfigProvider>,
    );

    expect(screen.getByText('No Data')).toBeInTheDocument();
  });

  it('supports defaultExpandLevel to expand nodes by depth', () => {
    render(<ProTree treeData={deepTreeData} defaultExpandLevel={1} />);

    expect(screen.getByText('前端架构组')).toBeInTheDocument();
    expect(screen.getByText('后端架构组')).toBeInTheDocument();
    expect(screen.queryByText('平台工程')).not.toBeInTheDocument();
  });

  it('prefers defaultExpandedKeys over defaultExpandLevel', () => {
    render(
      <ProTree
        treeData={deepTreeData}
        defaultExpandLevel={0}
        defaultExpandedKeys={['dev', 'fe']}
      />,
    );

    expect(screen.getByText('平台工程')).toBeInTheDocument();
  });

  it('applies adaptive-rem tree variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProTree title="业务域树" treeData={treeData} showSearch defaultExpandAll />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-tree-empty-min-height: 16rem;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-tree-title-action-reserved-width: 2rem;',
    );

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((styleElement) => styleElement.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('var(--cvicse-pro-tree-node-min-height');
    expect(styleText).toContain('var(--cvicse-pro-tree-title-font-size');
  });
});
