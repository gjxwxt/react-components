import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProAlert } from '../../src/pro-alert';

describe('ProAlert', () => {
  afterEach(cleanup);

  it('renders and emits close callback', () => {
    const onClose = vi.fn();
    render(<ProAlert message="提示" closable onClose={onClose} />);

    fireEvent.click(screen.getByLabelText(/close/i));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
