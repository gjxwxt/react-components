import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { TreeFilter } from '..';

const treeData = [
  {
    title: '业务域',
    value: 'domain',
    key: 'domain',
    children: [
      { title: '运维域', value: 'ops', key: 'ops' },
      { title: '安全域', value: 'security', key: 'security' },
    ],
  },
];

describe('TreeFilter', () => {
  afterEach(cleanup);

  it('renders placeholder and tree options', () => {
    render(<TreeFilter placeholder="请选择业务域" treeData={treeData} />);

    expect(screen.getByText('请选择业务域')).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole('combobox'));
    expect(screen.getByText('业务域')).toBeInTheDocument();
    expect(screen.getByText('运维域')).toBeInTheDocument();
  });

  it('calls onChange when selecting node', () => {
    const onChange = vi.fn();
    render(<TreeFilter treeData={treeData} onChange={onChange} />);

    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('运维域'));
    expect(onChange).toHaveBeenCalled();
  });

  it('supports controlled value', () => {
    render(<TreeFilter treeData={treeData} value="security" />);
    expect(screen.getByText('安全域')).toBeInTheDocument();
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(<TreeFilter treeData={treeData} data-testid="explicit-tree-filter" dataTestid="legacy-tree-filter" />);

    expect(screen.getByTestId('explicit-tree-filter')).toBeInTheDocument();
    expect(screen.queryByTestId('legacy-tree-filter--select')).not.toBeInTheDocument();
  });
});
