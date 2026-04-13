import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

const drawerPropsSpy = vi.hoisted(() => vi.fn());

vi.mock('antd', async () => {
  const ReactModule = await vi.importActual<typeof import('react')>('react');
  const actual = await vi.importActual<typeof import('antd')>('antd');
  type AntdDrawerProps = React.ComponentProps<typeof actual.Drawer>;
  const Drawer = ReactModule.forwardRef<React.ElementRef<typeof actual.Drawer>, AntdDrawerProps>(
    (props, ref) => {
      void ref;
      drawerPropsSpy(props);
      return ReactModule.createElement(actual.Drawer, props);
    },
  );

  Drawer.displayName = 'AntdDrawerSpy';

  return {
    ...actual,
    Drawer,
  };
});

import { ProDrawer } from '..';

describe('ProDrawer', () => {
  afterEach(() => {
    cleanup();
    drawerPropsSpy.mockClear();
  });

  it('opens and calls onClose', () => {
    const onClose = vi.fn();
    render(
      <ProDrawer open title="抽屉标题" onClose={onClose} getContainer={false}>
        内容
      </ProDrawer>,
    );

    expect(screen.getByText('抽屉标题')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Close'));
    expect(onClose).toHaveBeenCalled();
  });

  it('supports data-testid mapping', () => {
    render(
      <ProDrawer open title="抽屉标题" dataTestid="custom-drawer" getContainer={false}>
        内容
      </ProDrawer>,
    );
    expect(screen.getByTestId('custom-drawer--drawer')).toBeInTheDocument();
  });

  it('defaults closable placement to end when placement is not provided', () => {
    render(
      <ProDrawer open title="抽屉标题" closable getContainer={false}>
        内容
      </ProDrawer>,
    );

    const latestDrawerProps = drawerPropsSpy.mock.calls.at(-1)?.[0];
    expect(latestDrawerProps?.closable).toEqual({ placement: 'end' });
  });

  it('keeps user provided closable placement', () => {
    render(
      <ProDrawer open title="抽屉标题" closable={{ placement: 'start' }} getContainer={false}>
        内容
      </ProDrawer>,
    );

    const latestDrawerProps = drawerPropsSpy.mock.calls.at(-1)?.[0];
    expect(latestDrawerProps?.closable).toEqual({ placement: 'start' });
  });
  it('prefers explicit data-testid over dataTestid', () => {
    render(
      <ProDrawer
        open
        title="抽屉标题"
        dataTestid="legacy-drawer"
        data-testid="explicit-drawer"
        getContainer={false}
      >
        内容
      </ProDrawer>,
    );

    expect(screen.getByTestId('explicit-drawer')).toBeInTheDocument();
  });

  it('expands parent drawer size when nested drawer is opened', async () => {
    render(
      <ProDrawer open title="外层抽屉" width={400} getContainer={false}>
        <ProDrawer open title="内层抽屉" width={300} autoWidth={100} getContainer={false}>
          内容
        </ProDrawer>
      </ProDrawer>,
    );

    const drawers = document.querySelectorAll('.ant-drawer');
    expect(drawers.length).toBeGreaterThan(1);

    await waitFor(() => {
      const outerDrawer = drawers[0] as HTMLElement;
      const outerWrapper = outerDrawer.querySelector(
        '.ant-drawer-content-wrapper',
      ) as HTMLElement | null;
      expect(outerDrawer.style.width).toBe('');
      expect(outerWrapper?.style.width).toBe('500px');
    });
  });

  it('converts percentage autoWidth into px increment when parent drawer uses px width', async () => {
    render(
      <ProDrawer open title="外层抽屉" width={400} getContainer={false}>
        <ProDrawer open title="内层抽屉" width="50%" autoWidth="10%" getContainer={false}>
          内容
        </ProDrawer>
      </ProDrawer>,
    );

    const drawers = document.querySelectorAll('.ant-drawer');
    expect(drawers.length).toBeGreaterThan(1);

    await waitFor(() => {
      const outerDrawer = drawers[0] as HTMLElement;
      const outerWrapper = outerDrawer.querySelector(
        '.ant-drawer-content-wrapper',
      ) as HTMLElement | null;
      expect(outerDrawer.style.width).toBe('');
      expect(outerWrapper?.style.width).toBe('440px');
    });
  });

  it('expands parent drawer size in default portal mode', async () => {
    render(
      <ProDrawer open title="外层抽屉" width={400}>
        <ProDrawer open title="内层抽屉" width={300} autoWidth={100}>
          内容
        </ProDrawer>
      </ProDrawer>,
    );

    await waitFor(() => {
      const drawers = document.body.querySelectorAll('.ant-drawer');
      expect(drawers.length).toBeGreaterThan(1);
      const outerDrawer = drawers[0] as HTMLElement;
      const outerWrapper = outerDrawer.querySelector(
        '.ant-drawer-content-wrapper',
      ) as HTMLElement | null;
      expect(outerDrawer.style.width).toBe('');
      expect(outerWrapper?.style.width).toBe('500px');
    });
  });

  it('preserves semantic units when parent drawer uses percentage size and increment uses px', async () => {
    render(
      <ProDrawer open title="外层抽屉" width="60%" getContainer={false}>
        <ProDrawer open title="内层抽屉" width={300} autoWidth={100} getContainer={false}>
          内容
        </ProDrawer>
      </ProDrawer>,
    );

    const drawers = document.querySelectorAll('.ant-drawer');
    expect(drawers.length).toBeGreaterThan(1);

    await waitFor(() => {
      const outerDrawer = drawers[0] as HTMLElement;
      const outerWrapper = outerDrawer.querySelector(
        '.ant-drawer-content-wrapper',
      ) as HTMLElement | null;
      expect(outerDrawer.style.width).toBe('');
      expect(outerWrapper?.style.width).toBe('calc(60% + 100px)');
    });
  });

  it('ignores legacy drawerVisible prop when injected at runtime', () => {
    render(
      <ProDrawer
        title="抽屉标题"
        getContainer={false}
        {...({ drawerVisible: true } as Record<string, unknown>)}
      />,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
