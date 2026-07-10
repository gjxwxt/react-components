import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProEmpty } from '..';
import { ProConfigProvider } from '../../pro-config-provider';

describe('ProEmpty', () => {
  afterEach(cleanup);

  it('uses brand illustration by default', () => {
    render(<ProEmpty description="暂无数据" />);
    expect(screen.getByTestId('pro-empty--empty')).toBeInTheDocument();
    expect(screen.getByTestId('pro-empty--root')).toHaveClass('cvicse-pro-empty');
    expect(screen.getByTestId('pro-empty--illustration-svg')).toBeInTheDocument();
    expect(screen.getByTestId('pro-empty--overlay-description')).toHaveTextContent('暂无数据');
    expect(screen.queryByText('暂无数据')?.closest('.ant-empty-description')).toBeNull();
  });

  it('supports falling back to antd simple illustration', () => {
    render(<ProEmpty description="暂无数据" simpleImage />);
    expect(screen.getByTestId('pro-empty--empty')).toBeInTheDocument();
    expect(screen.queryByTestId('pro-empty--illustration-svg')).not.toBeInTheDocument();
  });

  it('supports explicit data-testid', () => {
    render(<ProEmpty description="暂无数据" data-testid="custom-empty" />);
    expect(screen.getByTestId('custom-empty')).toBeInTheDocument();
  });

  it('supports custom scope through dataTestid', () => {
    render(<ProEmpty description="暂无数据" dataTestid="custom-scope" />);
    expect(screen.getByTestId('custom-scope--root')).toBeInTheDocument();
    expect(screen.getByTestId('custom-scope--empty')).toBeInTheDocument();
    expect(screen.getByTestId('custom-scope--illustration-svg')).toBeInTheDocument();
  });

  it('uses custom image over simpleImage and default illustration', () => {
    render(
      <ProEmpty
        description="暂无数据"
        simpleImage
        image={<img alt="custom-empty-image" src="about:blank" />}
      />,
    );
    expect(screen.getByAltText('custom-empty-image')).toBeInTheDocument();
    expect(screen.queryByTestId('pro-empty--illustration-svg')).not.toBeInTheDocument();
  });

  it('applies imageStyle to the antd image container', () => {
    render(<ProEmpty description="暂无数据" imageStyle={{ width: 222, height: 111 }} />);
    const imageWrap = screen.getByTestId('pro-empty--empty').querySelector('.ant-empty-image');
    const illustration = screen.getByTestId('pro-empty--illustration-svg');
    expect(imageWrap).toHaveStyle({ width: '222px', height: '111px' });
    expect(illustration).toHaveStyle({ width: '100%', height: '100%' });
  });

  it('applies rootStyle to the empty root node', () => {
    render(<ProEmpty description="暂无数据" rootStyle={{ paddingTop: 64 }} />);
    expect(screen.getByTestId('pro-empty--empty')).toHaveStyle({ paddingTop: '64px' });
  });

  it('renders overlay description inside the image shell by default', () => {
    render(<ProEmpty description="暂无数据" />);
    const overlayDescription = screen.getByTestId('pro-empty--overlay-description');
    expect(overlayDescription).toHaveStyle({
      position: 'absolute',
      left: '0px',
      right: '0px',
      bottom: '12%',
      textAlign: 'center',
    });
    expect(screen.queryByText('暂无数据')?.closest('.ant-empty-description')).toBeNull();
  });

  it('respects styles.description override', () => {
    render(
      <ProEmpty
        description="暂无数据"
        descriptionStyle={{
          position: 'static',
          bottom: '20%',
          color: 'rgb(255, 77, 79)',
        }}
      />,
    );
    const overlayDescription = screen.getByTestId('pro-empty--overlay-description');
    expect(overlayDescription).toHaveStyle({
      position: 'static',
      bottom: '20%',
      color: 'rgb(255, 77, 79)',
    });
  });

  it('supports placing description below illustration when overlay is disabled', () => {
    render(
      <ProEmpty
        overlayDescription={false}
        description="暂无数据"
        descriptionStyle={{ color: 'rgb(255, 77, 79)' }}
      />,
    );
    const descriptionWrap = screen.getByText('暂无数据').closest('.ant-empty-description');
    expect(descriptionWrap).toBeInTheDocument();
    expect(descriptionWrap).toHaveStyle({ color: 'rgb(255, 77, 79)' });
    expect(screen.queryByTestId('pro-empty--overlay-description')).toBeNull();
  });

  it('does not force overlay mode when description is omitted', () => {
    render(<ProEmpty />);
    expect(screen.getByTestId('pro-empty--empty')).toBeInTheDocument();
    expect(screen.queryByTestId('pro-empty--overlay-description')).toBeNull();
  });

  it('supports overlay description with simpleImage without relying on ant-empty-description', () => {
    render(<ProEmpty simpleImage description="暂无数据" />);
    expect(screen.getByTestId('pro-empty--overlay-description')).toHaveTextContent('暂无数据');
    expect(screen.queryByText('暂无数据')?.closest('.ant-empty-description')).toBeNull();
  });

  it('consumes scoped image and description size token variables', () => {
    render(<ProEmpty description="暂无数据" />);

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('--cvicse-pro-empty-image-height');
    expect(styleText).toContain('--cvicse-pro-empty-description-font-size');
  });

  it('applies adaptive-rem empty variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProEmpty description="暂无数据" />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-empty-description-padding-inline: var(--cvicse-surface-padding-xs);',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-pro-empty-description-font-size: 1.4rem;');
  });
});
