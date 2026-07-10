import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProPageHeader } from '..';
import { ProConfigProvider } from '../../pro-config-provider/index.js';

describe('ProPageHeader', () => {
  afterEach(cleanup);

  it('renders title and subtitle', () => {
    render(<ProPageHeader title="资产中心" subTitle="总览页面" />);

    expect(screen.getByText('资产中心')).toBeInTheDocument();
    expect(screen.getByText('总览页面')).toBeInTheDocument();
  });

  it('calls back handler', () => {
    const onBack = vi.fn();
    render(<ProPageHeader title="资产中心" onBack={onBack} />);

    const backButton = screen.getByLabelText('返回');
    expect(backButton).toHaveClass('ant-btn');
    fireEvent.click(backButton);
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('supports extra area and explicit data-testid', () => {
    render(
      <ProPageHeader title="资产中心" extra={<span>操作区</span>} data-testid="asset-header" />,
    );

    expect(screen.getByTestId('asset-header')).toBeInTheDocument();
    expect(screen.getByTestId('pro-page-header--extra')).toHaveTextContent('操作区');
  });

  it('forwards className and style to the root container', () => {
    render(
      <ProPageHeader
        title="资产中心"
        className="custom-page-header"
        style={{ marginBottom: 24 }}
      />,
    );

    expect(screen.getByTestId('pro-page-header--page-header')).toHaveClass('custom-page-header');
    expect(screen.getByTestId('pro-page-header--page-header')).toHaveStyle({
      marginBottom: '24px',
    });
  });

  it('supports title and subtitle style customization', () => {
    render(
      <ProPageHeader
        title="资产中心"
        titleClassName="custom-title"
        titleStyle={{ color: 'rgb(255, 0, 0)' }}
        subTitle="总览页面"
        subTitleClassName="custom-sub-title"
        subTitleStyle={{ fontSize: 18 }}
      />,
    );

    const titleNode = screen.getByTestId('pro-page-header--title');
    const subTitleNode = screen.getByTestId('pro-page-header--sub-title');

    expect(titleNode).toHaveClass('custom-title');
    expect(titleNode).toHaveStyle({ color: 'rgb(255, 0, 0)' });
    expect(subTitleNode).toHaveClass('custom-sub-title');
    expect(subTitleNode).toHaveStyle({ fontSize: '18px' });
  });

  it('consumes size token variables for header geometry', () => {
    render(<ProPageHeader title="资产中心" subTitle="总览页面" />);

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((styleElement) => styleElement.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('var(--cvicse-pro-page-header-min-height');
    expect(styleText).toContain('var(--cvicse-pro-page-header-gap');
    expect(styleText).toContain('var(--cvicse-pro-page-header-sub-title-font-size');
  });

  it('applies adaptive-rem page-header variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProPageHeader title="资产中心" subTitle="总览页面" />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-page-header-min-height: 4.4rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-page-header-gap: 1rem;');
  });
});
