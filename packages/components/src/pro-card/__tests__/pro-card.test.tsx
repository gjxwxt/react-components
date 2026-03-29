import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProCard } from '..';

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
    render(<ProCard showActions actions={[]}>Body</ProCard>);
    expect(screen.queryByTestId('pro-card-dropdown-trigger--button')).toBeNull();
  });

  it('shows actions and triggers command callback', () => {
    const onActionClick = vi.fn();

    render(
      <ProCard
        showActions
        dataTestid="asset-card"
        actions={[{ label: 'Edit', command: 'edit' }]}
        onActionClick={onActionClick}
      >
        Body
      </ProCard>,
    );

    const trigger = screen.getByTestId('asset-card-dropdown-trigger--button');
    expect(trigger).toHaveClass('ant-btn');
    fireEvent.click(trigger);
    fireEvent.click(screen.getByTestId('asset-card--dropdown-item-0'));

    expect(onActionClick).toHaveBeenCalledWith('edit');
  });

  it('exposes a stable root test id', () => {
    render(<ProCard dataTestid="asset-card">Body</ProCard>);
    expect(screen.getByTestId('asset-card--card')).toBeInTheDocument();
  });
});


