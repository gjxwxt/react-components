import React from 'react';
import { cleanup, render, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocale } from '../../locale/useLocale.js';
import { ProConfigProvider } from '../pro-config-provider.js';
import {
  __resetPreflightWarningsForTest,
  collectVersionWarnings,
  hasStyleBaseStylesApplied,
  resolveMajorVersion,
} from '../preflight.js';

function LocaleProbe() {
  const locale = useLocale('ProForm');
  return <div>{locale.okText}</div>;
}

describe('preflight', () => {
  const originalGetComputedStyle = window.getComputedStyle;
  const originalNodeEnv = process.env.NODE_ENV;
  const originalForceFlag = process.env.CVICSE_PREFLIGHT_FORCE;

  beforeEach(() => {
    vi.restoreAllMocks();
    __resetPreflightWarningsForTest();
    window.getComputedStyle = originalGetComputedStyle;
  });

  afterEach(cleanup);

  afterEach(() => {
    window.getComputedStyle = originalGetComputedStyle;
    process.env.NODE_ENV = originalNodeEnv;
    process.env.CVICSE_PREFLIGHT_FORCE = originalForceFlag;
  });

  it('parses runtime major versions safely', () => {
    expect(resolveMajorVersion('16.14.0')).toBe(16);
    expect(resolveMajorVersion('5.29.2')).toBe(5);
    expect(resolveMajorVersion('invalid')).toBeNull();
    expect(resolveMajorVersion(undefined)).toBeNull();
  });

  it('does not warn for React/ReactDOM versions above the minimum', () => {
    const warnings = collectVersionWarnings({
      reactVersion: '18.2.0',
      reactDomVersion: '18.2.0',
      antdVersion: '5.29.2',
    });

    // React 18 高于最低要求，不应触发 React/ReactDOM warning
    expect(warnings.every((w) => !w.includes('React 18.2.0'))).toBe(true);
    expect(warnings.every((w) => !w.includes('ReactDOM 18.2.0'))).toBe(true);
    // antd 5 满足要求，不触发 warning
    expect(warnings).toHaveLength(0);
  });

  it('warns for React/ReactDOM versions below the minimum', () => {
    const warnings = collectVersionWarnings({
      reactVersion: '15.6.0',
      reactDomVersion: '15.6.0',
      antdVersion: '5.29.2',
    });

    expect(warnings).toEqual(
      expect.arrayContaining([
        expect.stringContaining('React 15.6.0'),
        expect.stringContaining('ReactDOM 15.6.0'),
      ]),
    );
  });

  it('warns for unsupported antd major version', () => {
    const warnings = collectVersionWarnings({
      reactVersion: '16.14.0',
      reactDomVersion: '16.14.0',
      antdVersion: '4.24.16',
    });

    expect(warnings).toEqual(expect.arrayContaining([expect.stringContaining('antd 4.24.16')]));
  });

  it('detects whether style-base tokens are present', () => {
    expect(
      hasStyleBaseStylesApplied({
        getCssVariableValue: () => '#3688ff',
      }),
    ).toBe(true);

    expect(
      hasStyleBaseStylesApplied({
        getCssVariableValue: () => '   ',
      }),
    ).toBe(false);
  });

  it('warns once when locale is consumed without ProConfigProvider', () => {
    process.env.NODE_ENV = 'development';
    process.env.CVICSE_PREFLIGHT_FORCE = 'true';
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const { rerender } = render(<LocaleProbe />);
    rerender(<LocaleProbe />);

    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy.mock.calls[0]?.[0]).toContain('ProConfigProvider');
  });

  it('warns once when ProConfigProvider does not detect style-base', async () => {
    process.env.NODE_ENV = 'development';
    process.env.CVICSE_PREFLIGHT_FORCE = 'true';
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const cssDeclaration = {
      getPropertyValue: vi.fn(() => ''),
    } as unknown as CSSStyleDeclaration;

    window.getComputedStyle = vi.fn(() => cssDeclaration) as typeof window.getComputedStyle;

    const { rerender } = render(
      <ProConfigProvider>
        <div>provider-content</div>
      </ProConfigProvider>,
    );
    rerender(
      <ProConfigProvider>
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    await waitFor(() => {
      expect(warnSpy).toHaveBeenCalledTimes(1);
    });

    expect(warnSpy.mock.calls[0]?.[0]).toContain('@cvicse/react-style-base/index.css');
  });
});
