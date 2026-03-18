import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProECharts } from '..';

vi.mock('echarts-for-react', () => ({
  default: (props: Record<string, unknown>) => (
    <div data-testid={String(props['data-testid'] ?? 'mock-echarts')}>
      <button type="button" onClick={() => (props.onEvents as Record<string, (e: unknown) => void>)?.click?.({ type: 'click' })}>
        trigger-click
      </button>
      <span>{JSON.stringify(props.option)}</span>
    </div>
  ),
}));

describe('ProECharts', () => {
  afterEach(cleanup);

  it('renders with option', () => {
    render(<ProECharts option={{ title: { text: '任务状态' } }} data-testid="chart" />);
    expect(screen.getByTestId('chart')).toBeInTheDocument();
    expect(screen.getByText(/任务状态/)).toBeInTheDocument();
  });

  it('supports onEvents callback', () => {
    const onClick = vi.fn();
    render(<ProECharts option={{}} onEvents={{ click: onClick }} />);
    fireEvent.click(screen.getByRole('button', { name: 'trigger-click' }));
    expect(onClick).toHaveBeenCalled();
  });
});

