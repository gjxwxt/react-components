import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Form, Input } from 'antd';

import { ProSteps, useProSteps } from '..';
import { ProConfigProvider } from '../../pro-config-provider/index.js';
import type { ProStepsContextValue } from '..';

describe('ProSteps', () => {
  afterEach(cleanup);

  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }),
    });
  }

  const defaultItems = [
    { title: 'Step 1', panel: <div data-testid="panel-0">Content 0</div> },
    { title: 'Step 2', panel: <div data-testid="panel-1">Content 1</div> },
    { title: 'Step 3', panel: <div data-testid="panel-2">Content 2</div> },
  ];

  it('renders initial step and panel', () => {
    render(<ProSteps items={defaultItems} />);

    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByTestId('panel-0')).toBeInTheDocument();
    expect(screen.queryByTestId('panel-1')).not.toBeInTheDocument();
  });

  it('navigates forward and backward in uncontrolled mode', async () => {
    render(<ProSteps items={defaultItems} onFinish={vi.fn()} />);

    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('panel-1')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('pro-steps-prev-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('panel-0')).toBeInTheDocument();
    });
  });

  it('supports controlled mode current prop', async () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <ProSteps items={defaultItems} current={0} onChange={onChange} onFinish={vi.fn()} />,
    );

    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith(1);
    });
    expect(screen.getByTestId('panel-0')).toBeInTheDocument();

    rerender(<ProSteps items={defaultItems} current={1} onChange={onChange} onFinish={vi.fn()} />);
    expect(screen.getByTestId('panel-1')).toBeInTheDocument();
  });

  it('uses beforeNext to block the next transition until validation passes', async () => {
    const TestComponent = () => {
      const [form] = Form.useForm();

      return (
        <ProSteps
          items={[
            {
              title: 'Form Step',
              beforeNext: async () => {
                try {
                  await form.validateFields();
                  return true;
                } catch {
                  return false;
                }
              },
              panel: (
                <Form form={form}>
                  <Form.Item name="username" rules={[{ required: true }]}>
                    <Input data-testid="username-input" />
                  </Form.Item>
                </Form>
              ),
            },
            { title: 'Success', panel: <div data-testid="success-panel" /> },
          ]}
          onFinish={vi.fn()}
        />
      );
    };

    render(<TestComponent />);

    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.queryByTestId('success-panel')).not.toBeInTheDocument();
    });

    fireEvent.change(screen.getByTestId('username-input'), { target: { value: 'antigravity' } });
    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('success-panel')).toBeInTheDocument();
    });
  });

  it('validates the currently visible step content instead of reusing the previous step state', async () => {
    const TestComponent = () => {
      const [basicForm] = Form.useForm();
      const [teamForm] = Form.useForm();

      return (
        <ProSteps
          items={[
            {
              title: 'Basic',
              beforeNext: async () => {
                try {
                  await basicForm.validateFields();
                  return true;
                } catch {
                  return false;
                }
              },
              panel: (
                <Form form={basicForm} layout="vertical">
                  <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                </Form>
              ),
            },
            {
              title: 'Team',
              beforeNext: async () => {
                try {
                  await teamForm.validateFields();
                  return true;
                } catch {
                  return false;
                }
              },
              panel: (
                <Form form={teamForm} layout="vertical">
                  <Form.Item name="team" label="Team" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                </Form>
              ),
            },
            {
              title: 'Done',
              panel: <div data-testid="done-panel">Done</div>,
            },
          ]}
          onFinish={vi.fn()}
        />
      );
    };

    render(<TestComponent />);

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Alice' } });
    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.getByLabelText('Team')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.getByLabelText('Team')).toBeInTheDocument();
    });
    expect(screen.queryByTestId('done-panel')).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Team'), { target: { value: 'Platform' } });
    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('done-panel')).toBeInTheDocument();
    });
  });

  it('supports composite validation inside beforeNext', async () => {
    const TestComponent = () => {
      const [form] = Form.useForm();
      const [selected, setSelected] = React.useState<string[]>([]);

      return (
        <ProSteps
          items={[
            {
              title: 'Composite',
              beforeNext: async () => {
                try {
                  await form.validateFields();
                } catch {
                  return false;
                }

                return selected.length > 0;
              },
              panel: (
                <div>
                  <Form form={form}>
                    <Form.Item name="project" label="Project" rules={[{ required: true }]}>
                      <Input />
                    </Form.Item>
                  </Form>
                  <button
                    type="button"
                    data-testid="select-row"
                    onClick={() => setSelected(['row-1'])}
                  >
                    Select row
                  </button>
                </div>
              ),
            },
            { title: 'Done', panel: <div data-testid="composite-done">Done</div> },
          ]}
          onFinish={vi.fn()}
        />
      );
    };

    render(<TestComponent />);

    fireEvent.change(screen.getByLabelText('Project'), { target: { value: 'Wizard' } });
    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.queryByTestId('composite-done')).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('select-row'));
    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('composite-done')).toBeInTheDocument();
    });
  });

  it('consumes size token variables for panel and footer spacing', () => {
    render(<ProSteps items={defaultItems} onFinish={vi.fn()} />);

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((styleElement) => styleElement.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('var(--cvicse-pro-steps-panel-margin-top');
    expect(styleText).toContain('var(--cvicse-pro-steps-footer-margin-top');
    expect(styleText).toContain('var(--cvicse-pro-steps-footer-gap');
  });

  it('applies adaptive-rem steps variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProSteps items={defaultItems} onFinish={vi.fn()} />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-steps-panel-margin-top: var(--cvicse-surface-padding-lg);',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-pro-steps-footer-gap: var(--cvicse-list-action-gap);');
  });

  it('respects beforeLeave async interceptor', async () => {
    const beforeLeave = vi.fn().mockResolvedValue(false);

    render(
      <ProSteps
        items={[
          { title: 'Blocked', panel: <div />, beforeLeave },
          { title: 'Target', panel: <div data-testid="target" /> },
        ]}
        onFinish={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-steps-next-btn'));

    await waitFor(() => {
      expect(beforeLeave).toHaveBeenCalled();
    });

    expect(screen.queryByTestId('target')).not.toBeInTheDocument();
  });

  it('respects allowJump prop', async () => {
    const onChange = vi.fn();
    render(<ProSteps items={defaultItems} allowJump={false} onChange={onChange} />);

    fireEvent.click(screen.getByText('Step 2'));
    expect(onChange).not.toHaveBeenCalled();

    cleanup();

    const onChangeEnabled = vi.fn();
    render(<ProSteps items={defaultItems} allowJump onChange={onChangeEnabled} />);

    fireEvent.click(screen.getByText('Step 2'));

    await waitFor(() => {
      expect(onChangeEnabled).toHaveBeenCalledWith(1);
    });
  });

  it('triggers onFinish on last step', async () => {
    const onFinish = vi.fn();

    render(
      <ProSteps initialStep={2} items={defaultItems} onFinish={onFinish} finishText="SUBMIT" />,
    );

    fireEvent.click(screen.getByText('SUBMIT'));

    await waitFor(() => {
      expect(onFinish).toHaveBeenCalled();
    });
  });

  it('preserves custom class on root container', () => {
    render(<ProSteps className="custom-steps" items={defaultItems} />);

    expect(screen.getByTestId('pro-steps-root').className).toContain('custom-steps');
  });

  it('does not render panel container when current step panel is missing', () => {
    render(
      <ProSteps
        items={[
          { title: 'Step 1' },
          { title: 'Step 2', panel: <div data-testid="panel-1">Content 1</div> },
        ]}
      />,
    );

    expect(screen.queryByTestId('pro-steps-panel-container')).not.toBeInTheDocument();
  });

  it('uses locale defaults instead of hardcoded button text', () => {
    render(
      <ProConfigProvider locale="en-US">
        <ProSteps items={defaultItems} initialStep={1} onFinish={vi.fn()} />
      </ProConfigProvider>,
    );

    expect(screen.getByText('Previous')).toBeInTheDocument();
    expect(screen.getByText('Next')).toBeInTheDocument();
  });

  it('supports footer alignment for the default footer', () => {
    render(<ProSteps items={defaultItems} onFinish={vi.fn()} footerAlign="center" />);

    expect(screen.getByTestId('pro-steps-footer')).toHaveStyle({ justifyContent: 'center' });
  });

  it('supports footer className and style overrides', () => {
    render(
      <ProSteps
        items={defaultItems}
        onFinish={vi.fn()}
        footerClassName="custom-footer"
        footerStyle={{ backgroundColor: 'rgb(255, 0, 0)' }}
      />,
    );

    const footer = screen.getByTestId('pro-steps-footer');
    expect(footer.className).toContain('custom-footer');
    expect(footer).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' });
  });

  it('exposes navigation state in context', () => {
    let contextData: ProStepsContextValue | undefined;

    const TestChild = () => {
      contextData = useProSteps();
      return <div data-testid="child" />;
    };

    render(
      <ProSteps items={defaultItems} allowJump={false}>
        <TestChild />
      </ProSteps>,
    );

    expect(contextData?.current).toBe(0);
    expect(contextData?.total).toBe(3);
    expect(contextData?.isFirst).toBe(true);
    expect(contextData?.isLast).toBe(false);
    expect(typeof contextData?.next).toBe('function');
    expect(typeof contextData?.prev).toBe('function');
    expect(typeof contextData?.goTo).toBe('function');
  });
});
