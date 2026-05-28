import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProECharts, type ProEChartsRef } from '..';

const resizeMock = vi.fn();
const instanceMock = { resize: resizeMock };

vi.mock('echarts-for-react', () => ({
  default: React.forwardRef(
    (props: Record<string, unknown>, ref: React.Ref<{ getEchartsInstance: () => unknown }>) => {
      React.useImperativeHandle(ref, () => ({
        getEchartsInstance: () => instanceMock,
      }));
      return (
        <div data-testid={String(props['data-testid'] ?? 'mock-echarts')}>
          <button
            type="button"
            onClick={() =>
              (props.onEvents as Record<string, (event: unknown) => void>)?.click?.({
                type: 'click',
              })
            }
          >
            trigger-click
          </button>
          <span>{JSON.stringify(props.option)}</span>
        </div>
      );
    },
  ),
}));

describe('ProECharts', () => {
  afterEach(() => {
    cleanup();
    resizeMock.mockClear();
  });

  it('renders chart when option contains series', () => {
    render(
      <ProECharts
        option={{ title: { text: '任务状态' }, series: [{ type: 'line', data: [1, 2] }] }}
        data-testid="chart"
      />,
    );
    expect(screen.getByTestId('chart')).toBeInTheDocument();
    expect(screen.getByText(/任务状态/)).toBeInTheDocument();
  });

  it('supports onEvents callback', () => {
    const onClick = vi.fn();
    render(
      <ProECharts
        option={{ series: [{ type: 'line', data: [1, 2] }] }}
        onEvents={{ click: onClick }}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'trigger-click' }));
    expect(onClick).toHaveBeenCalled();
  });

  it('renders empty content when series is empty', () => {
    render(<ProECharts option={{ series: [] }} empty={<span>空图占位</span>} />);
    expect(screen.getByText('空图占位')).toBeInTheDocument();
  });

  it('renders default empty text when empty prop is not provided', () => {
    render(<ProECharts option={{}} />);
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
    expect(screen.getByTestId('pro-echarts-empty--illustration-svg')).toBeInTheDocument();
  });

  it('uses caller style width and height for default empty illustration', () => {
    render(<ProECharts option={{}} style={{ width: 360, height: 180 }} />);
    const emptyRoot = screen.getByTestId('pro-echarts-empty--empty');
    const imageWrap = emptyRoot.querySelector('.ant-empty-image');
    expect(imageWrap).toHaveStyle({ width: '360px', height: '180px' });
    const illustration = screen.getByTestId('pro-echarts-empty--illustration-svg');
    expect(illustration).toHaveStyle({ width: '100%', height: '100%' });
  });

  it('keeps explicit data-testid in empty state and non-empty state', () => {
    const { rerender } = render(<ProECharts option={{}} data-testid="chart-explicit" />);

    expect(screen.getByTestId('chart-explicit')).toBeInTheDocument();

    rerender(
      <ProECharts
        option={{ series: [{ type: 'line', data: [1, 2, 3] }] }}
        data-testid="chart-explicit"
      />,
    );

    expect(screen.getByTestId('chart-explicit')).toBeInTheDocument();
  });

  it('treats series with empty data arrays as empty state', () => {
    render(
      <ProECharts
        option={{
          xAxis: { type: 'category', data: ['Mon', 'Tue'] },
          yAxis: { type: 'value' },
          series: [{ type: 'line', data: [] }],
        }}
      />,
    );

    expect(screen.getByText('暂无数据')).toBeInTheDocument();
  });

  it('exposes getInstance and resize by ref', () => {
    const ref = React.createRef<ProEChartsRef>();
    render(<ProECharts option={{ series: [{ type: 'line', data: [1, 2] }] }} ref={ref} />);
    expect(ref.current?.getInstance()).toBe(instanceMock);
    ref.current?.resize();
    expect(resizeMock).toHaveBeenCalledTimes(1);
  });

  it('resizes chart on window resize when watchResize is true', async () => {
    render(<ProECharts option={{ series: [{ type: 'line', data: [1, 2] }] }} watchResize />);
    fireEvent(window, new Event('resize'));
    await waitFor(() => expect(resizeMock).toHaveBeenCalled());
  });

  it('starts listening to resize after switching from empty state to chart data', async () => {
    const { rerender } = render(
      <ProECharts option={{ series: [{ type: 'line', data: [] }] }} watchResize />,
    );

    expect(screen.getByText('暂无数据')).toBeInTheDocument();

    rerender(<ProECharts option={{ series: [{ type: 'line', data: [1, 2, 3] }] }} watchResize />);
    fireEvent(window, new Event('resize'));

    await waitFor(() => expect(resizeMock).toHaveBeenCalled());
  });
});
