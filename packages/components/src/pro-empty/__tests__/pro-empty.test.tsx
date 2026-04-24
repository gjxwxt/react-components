import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProEmpty } from '..';

describe('ProEmpty', () => {
  afterEach(cleanup);

  it('uses brand illustration by default', () => {
    render(<ProEmpty description="暂无数据" />);
    expect(screen.getByTestId('pro-empty--empty')).toBeInTheDocument();
    expect(screen.getByTestId('pro-empty--illustration-svg')).toBeInTheDocument();
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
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

  it('applies styles.image to default illustration', () => {
    render(<ProEmpty description="暂无数据" styles={{ image: { width: 222, height: 111 } }} />);
    const illustration = screen.getByTestId('pro-empty--illustration-svg');
    expect(illustration).toHaveStyle({ width: '222px', height: '111px' });
  });

  it('applies default styles.description when not provided', () => {
    render(<ProEmpty description="暂无数据" />);
    const descriptionWrap = screen.getByText('暂无数据').closest('.ant-empty-description');
    expect(descriptionWrap).toHaveStyle({
      position: 'absolute',
      top: '70%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
    });
  });

  it('respects styles.description override', () => {
    render(
      <ProEmpty
        description="暂无数据"
        styles={{
          description: {
            position: 'static',
            top: '10%',
            left: '10%',
            transform: 'none',
          },
        }}
      />,
    );
    const descriptionWrap = screen.getByText('暂无数据').closest('.ant-empty-description');
    expect(descriptionWrap).toHaveStyle({
      position: 'static',
      top: '10%',
      left: '10%',
      transform: 'none',
    });
  });

  it('supports placing description below illustration when overlay is disabled', () => {
    render(<ProEmpty overlayDescription={false} description="暂无数据" />);
    const descriptionWrap = screen.getByText('暂无数据').closest('.ant-empty-description');
    expect(descriptionWrap).not.toHaveStyle({
      position: 'absolute',
      top: '70%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
    });
  });
});
