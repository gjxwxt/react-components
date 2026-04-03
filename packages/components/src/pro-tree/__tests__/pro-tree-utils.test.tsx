import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';

import { highlightKeyword, searchTree } from '../utils.js';

describe('pro-tree utils', () => {
  it('keeps the full subtree when the matched node is an ancestor', () => {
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

    const result = searchTree(treeData, '研发');

    expect(result.filteredData).toEqual([
      {
        title: '研发中心',
        key: 'dev',
        children: [
          { title: '前端架构组', key: 'fe' },
          { title: '后端架构组', key: 'be' },
        ],
      },
    ]);
  });

  it('treats special characters in the keyword as plain text when highlighting', () => {
    render(<>{highlightKeyword('team[1] (prod)', '[1] (', 'highlight')}</>);

    expect(screen.getByText('[1] (')).toBeInTheDocument();
    expect(screen.getByText('[1] (').tagName).toBe('MARK');
  });
});
