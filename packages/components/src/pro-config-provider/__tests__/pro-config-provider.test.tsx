import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProConfigProvider } from '..';
import { useLocale } from '../../locale/useLocale.js';
import { ProComponentsConfigContext } from '../context.js';

function LocaleProbe() {
  const locale = useLocale('ProForm');
  return <div>{locale.okText}</div>;
}

function RegistryProbe() {
  const { componentRegistry } = React.useContext(ProComponentsConfigContext);
  return <div>{componentRegistry?.Input ? 'has-registry' : 'no-registry'}</div>;
}

describe('ProConfigProvider', () => {
  afterEach(cleanup);

  it('renders children', () => {
    render(
      <ProConfigProvider>
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    expect(screen.getByText('provider-content')).toBeInTheDocument();
  });

  it('switches built-in locale by locale key', () => {
    render(
      <ProConfigProvider locale="en-US">
        <LocaleProbe />
      </ProConfigProvider>,
    );

    expect(screen.getByText('OK')).toBeInTheDocument();
  });

  it('supports partial locale override', () => {
    render(
      <ProConfigProvider locale={{ ProForm: { okText: '保存' } }}>
        <LocaleProbe />
      </ProConfigProvider>,
    );

    expect(screen.getByText('保存')).toBeInTheDocument();
  });

  it('provides component registry through context', () => {
    render(
      <ProConfigProvider componentRegistry={{ Input: () => <div>input</div> }}>
        <RegistryProbe />
      </ProConfigProvider>,
    );

    expect(screen.getByText('has-registry')).toBeInTheDocument();
  });

  it('injects global css variables through the provider theme entry', () => {
    render(
      <ProConfigProvider
        cssVariables={{ '--cvicse-color-primary': '#0052cc', '--cvicse-border-radius-lg': '18px' }}
      >
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    const themeStyle = document.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle).not.toBeNull();
    expect(themeStyle?.textContent).toContain('--cvicse-color-primary: #0052cc;');
    expect(themeStyle?.textContent).toContain('--cvicse-border-radius-lg: 18px;');
  });

  it('applies built-in preset variables by themeKey', () => {
    render(
      <ProConfigProvider themeKey="dark">
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    const themeStyle = document.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-color-primary: #69acff;');
    expect(themeStyle?.textContent).toContain('--cvicse-text-color-primary: #f3f4f6;');
    expect(themeStyle?.textContent).toContain('--cvicse-theme-sidebar-bg: #171f2d;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-theme-sidebar-menu-disabled-text: #c5cacf;',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-theme-sidebar-footer-toggle-hover-bg: rgba(255, 255, 255, 0.16);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-theme-sidebar-footer-toggle-hover-text: #ffffff;',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-theme-navigation-bg: #1d2129;');
    expect(themeStyle?.textContent).toContain('--cvicse-theme-navigation-text: #ffffff;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-theme-navigation-menu-hover-text: #69acff;',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-theme-navigation-action-hover-bg: transparent;',
    );
  });

  it('allows cssVariables to override preset variables', () => {
    render(
      <ProConfigProvider themeKey="brand" cssVariables={{ '--cvicse-color-primary': '#123456' }}>
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    const themeStyle = document.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-color-primary: #123456;');
  });

  it('injects built-in size preset variables by sizePreset', () => {
    render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    const themeStyle = document.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-font-size-md: 1.4rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-control-height-md: 3.2rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-button-height-md: 3.2rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-select-option-height: 3.2rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-card-body-padding: 1.6rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-dialog-top: 10rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-dialog-close-button-size: 3.2rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-sidebar-width: 22rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-sidebar-menu-item-height: 4rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-search-form-field-min-width: 16rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-search-form-row-gap: 2.4rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-form-label-width: 14rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-form-row-gap: 0.8rem;');
  });

  it('merges theme preset, size preset, and user cssVariables in priority order', () => {
    render(
      <ProConfigProvider
        themeKey="brand"
        sizePreset="adaptive-rem"
        cssVariables={{
          '--cvicse-color-primary': '#123456',
          '--cvicse-sidebar-width': '30rem',
        }}
      >
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    const themeStyle = document.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-theme-sidebar-bg: #1171ff;');
    expect(themeStyle?.textContent).toContain('--cvicse-color-primary: #123456;');
    expect(themeStyle?.textContent).toContain('--cvicse-sidebar-width: 30rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-search-form-field-min-width: 16rem;');
  });

  it('allows custom size presets', () => {
    render(
      <ProConfigProvider
        sizePreset="compact"
        sizePresets={{
          compact: {
            cssVariables: {
              '--cvicse-sidebar-width': '18rem',
              '--cvicse-search-form-field-min-width': '12rem',
            },
          },
        }}
      >
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    const themeStyle = document.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-sidebar-width: 18rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-search-form-field-min-width: 12rem;');
  });
});
