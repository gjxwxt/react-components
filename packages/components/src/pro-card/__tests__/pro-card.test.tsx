import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProCard } from '..';
import { ProConfigProvider } from '../../pro-config-provider';

describe('ProCard', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders content and header', () => {
    render(<ProCard header={<span>Header</span>}>Body</ProCard>);

    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('hides actions when showActions is false', () => {
    render(<ProCard>Body</ProCard>);
    expect(screen.queryByTestId('pro-card-dropdown-trigger--button')).toBeNull();
  });

  it('hides actions when action list is empty', () => {
    render(
      <ProCard showActions actions={[]}>
        Body
      </ProCard>,
    );
    expect(screen.queryByTestId('pro-card-dropdown-trigger--button')).toBeNull();
  });

  it('triggers item-level onClick when provided', () => {
    const itemClick = vi.fn();
    render(
      <ProCard
        showActions
        dataTestid="card-item-click"
        actions={[{ label: 'Delete', onClick: itemClick }]}
      />,
    );

    const trigger = screen.getByTestId('card-item-click-dropdown-trigger--button');
    fireEvent.click(trigger);
    fireEvent.click(screen.getByTestId('card-item-click--dropdown-item-0'));

    expect(itemClick).toHaveBeenCalled();
  });

  it('renders actions using label node or render function', () => {
    render(
      <ProCard
        showActions
        dataTestid="render-test"
        actions={[
          { label: <span title="label-node">Node Label</span> },
          { render: () => <span title="render-func">Func Render</span> },
        ]}
      />,
    );

    const trigger = screen.getByTestId('render-test-dropdown-trigger--button');
    fireEvent.click(trigger);

    // We check for presence in document (Antd portal)
    expect(screen.getByTitle('label-node')).toBeInTheDocument();
    expect(screen.getByTitle('render-func')).toBeInTheDocument();
  });

  it('exposes a stable root test id', () => {
    render(<ProCard dataTestid="asset-card">Body</ProCard>);
    expect(screen.getByTestId('asset-card--card')).toBeInTheDocument();
  });

  it('uses semantic shadow variable when shadow is always', () => {
    render(
      <ProCard dataTestid="asset-card" shadow="always">
        Body
      </ProCard>,
    );

    const antCard = screen.getByTestId('asset-card--card').querySelector('.ant-card');
    expect(antCard?.getAttribute('style')).toContain(
      'box-shadow: var(--cvicse-card-shadow, 0 2px 8px rgba(0, 0, 0, 0.15));',
    );
  });

  it('forwards style to the inner Card instead of the wrapper', () => {
    render(
      <ProCard
        dataTestid="styled-card"
        style={{ border: '2px solid rgb(255, 77, 79)', borderRadius: 12 }}
        wrapperStyle={{ padding: 8 }}
      >
        Body
      </ProCard>,
    );

    const wrapper = screen.getByTestId('styled-card--card');
    const antCard = wrapper.querySelector('.ant-card');

    expect(wrapper).toHaveStyle({ padding: '8px' });
    expect(wrapper).not.toHaveStyle({ border: '2px solid rgb(255, 77, 79)' });
    expect(antCard).toHaveStyle({
      border: '2px solid rgb(255, 77, 79)',
      borderRadius: '12px',
    });
  });

  it('forwards className to the inner Card instead of the wrapper', () => {
    render(
      <ProCard dataTestid="classed-card" className="custom-card-class">
        Body
      </ProCard>,
    );

    const wrapper = screen.getByTestId('classed-card--card');
    const antCard = wrapper.querySelector('.ant-card');

    expect(wrapper).not.toHaveClass('custom-card-class');
    expect(antCard).toHaveClass('custom-card-class');
    expect(antCard).toHaveClass('cvicse-pro-card');
  });

  it('uses tokenized default body padding instead of inline bodyStyle', () => {
    render(<ProCard dataTestid="token-card">Body</ProCard>);

    const wrapper = screen.getByTestId('token-card--card');
    const body = wrapper.querySelector('.ant-card-body');
    expect(body?.getAttribute('style') ?? '').not.toContain('padding');

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('--cvicse-pro-card-body-padding');
    expect(styleText).toContain('--cvicse-pro-card-action-offset');
  });

  it('keeps explicit bodyStyle as an inline override', () => {
    render(
      <ProCard dataTestid="body-style-card" bodyStyle={{ padding: 28 }}>
        Body
      </ProCard>,
    );

    const body = screen.getByTestId('body-style-card--card').querySelector('.ant-card-body');
    expect(body).toHaveStyle({ padding: '28px' });
  });

  it('applies adaptive-rem card variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProCard dataTestid="preset-card">Body</ProCard>
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-card-body-padding: var(--cvicse-surface-padding-md);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-card-action-offset: var(--cvicse-surface-padding-md);',
    );
  });
});
