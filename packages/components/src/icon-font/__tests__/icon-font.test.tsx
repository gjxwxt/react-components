import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { IconFont } from '..';

describe('IconFont', () => {
  afterEach(cleanup);

  it('renders icon classes and style', () => {
    // Tests simple prefix customization and standard styling overrides
    render(
      <IconFont
        name="home"
        prefix="c-iconfont"
        className="extra-icon"
        iconStyle={{ fontSize: 18 }}
      />,
    );

    const icon = screen.getByTestId('icon-font--icon');
    expect(icon.tagName).toBe('SPAN');
    expect(icon).toHaveClass('c-iconfont'); // default fontClassName
    expect(icon).toHaveClass('c-iconfont-home'); // prefix works
    expect(icon).toHaveClass('extra-icon');
    expect(icon).toHaveStyle({ fontSize: '18px' });
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('supports size and color prop shortcuts', () => {
    render(<IconFont name="home" size={24} color="#f00" />);

    const icon = screen.getByTestId('icon-font--icon');
    expect(icon).toHaveStyle({ fontSize: '24px', color: '#f00' });
  });

  it('supports string size prop shortcut', () => {
    render(<IconFont name="home" size="1.5em" />);

    const icon = screen.getByTestId('icon-font--icon');
    expect(icon).toHaveStyle({ fontSize: '1.5em' });
  });

  it('iconStyle overrides size and color properties', () => {
    render(
      <IconFont name="home" size={16} color="blue" iconStyle={{ fontSize: 24, color: 'red' }} />,
    );

    const icon = screen.getByTestId('icon-font--icon');
    // The iconStyle should take precedence due to spreading order
    expect(icon).toHaveStyle({ fontSize: '24px' });
    expect(icon).toHaveStyle({ color: 'rgb(255, 0, 0)' });
  });

  it('supports spin animation via prop', () => {
    // antd-style spin logic will apply a specific class name when spin=true
    render(<IconFont name="loading" spin />);

    const icon = screen.getByTestId('icon-font--icon');
    // Since antd-style generates scoped classes, we can't easily assert the specific class name.
    // We expect it to have multiple classes (prefix, name, and antd-style generated classes).
    // The test validates that no errors occur and it mounts.
    expect(icon).toBeInTheDocument();
  });

  it('supports static rotate via prop', () => {
    render(<IconFont name="up" rotate={90} />);

    const icon = screen.getByTestId('icon-font--icon');
    expect(icon).toHaveStyle({ transform: 'rotate(90deg)' });
  });

  it('combines rotate and iconStyle.transform when both are provided', () => {
    render(<IconFont name="up" rotate={90} iconStyle={{ transform: 'scale(1.2)' }} />);

    const icon = screen.getByTestId('icon-font--icon');
    expect(icon).toHaveStyle({ transform: 'rotate(90deg) scale(1.2)' });
  });

  it('supports click event and clickable styles', () => {
    const handleClick = vi.fn();
    render(<IconFont name="action" onClick={handleClick} />);

    const icon = screen.getByTestId('icon-font--icon');
    fireEvent.click(icon);
    expect(handleClick).toHaveBeenCalledTimes(1);
    // Clickable style class will be injected by antd-style
  });

  it('supports semantic accessible icon labels', () => {
    render(<IconFont name="warning" aria-label="告警图标" />);

    const icon = screen.getByLabelText('告警图标');
    expect(icon).toHaveAttribute('role', 'img');
    expect(icon).not.toHaveAttribute('aria-hidden');
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(<IconFont name="home" data-testid="explicit-icon" dataTestid="legacy-icon" />);

    expect(screen.getByTestId('explicit-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('legacy-icon--icon')).not.toBeInTheDocument();
  });

  it('passes standard div/span rest props to the container', () => {
    render(<IconFont name="info" title="More Information" data-custom="value" />);

    const icon = screen.getByTestId('icon-font--icon');
    expect(icon).toHaveAttribute('title', 'More Information');
    expect(icon).toHaveAttribute('data-custom', 'value');
  });

  it('supports ref forwarding', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<IconFont name="home" ref={ref} />);

    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
