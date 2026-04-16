import React from 'react';
import * as ReactDOM from 'react-dom';
import { version as antdVersion } from 'antd';

const WARNING_PREFIX = '[cvicse/react-components]';
const warnedKeys = new Set<string>();
const MINIMUM_REACT_MAJOR = 16;
const REQUIRED_ANTD_MAJOR = 5;
const STYLE_BASE_SIGNAL_TOKEN = '--cvicse-color-primary-light-3';

type GetCssVariableValue = (name: string) => string;

export function resolveMajorVersion(version: string | undefined): number | null {
  if (!version) {
    return null;
  }

  const [majorPart] = version.split('.');
  const major = Number.parseInt(majorPart ?? '', 10);

  return Number.isNaN(major) ? null : major;
}

export function collectVersionWarnings({
  reactVersion,
  reactDomVersion,
  antdVersion,
}: {
  reactVersion: string | undefined;
  reactDomVersion: string | undefined;
  antdVersion: string | undefined;
}): string[] {
  const warnings: string[] = [];
  const reactMajor = resolveMajorVersion(reactVersion);
  const reactDomMajor = resolveMajorVersion(reactDomVersion);
  const antdMajor = resolveMajorVersion(antdVersion);

  if (reactVersion && reactMajor !== null && reactMajor < MINIMUM_REACT_MAJOR) {
    warnings.push(
      `${WARNING_PREFIX} Detected React ${reactVersion}. This library requires React ${MINIMUM_REACT_MAJOR}+. Please upgrade React before integrating.`,
    );
  }

  if (reactDomVersion && reactDomMajor !== null && reactDomMajor < MINIMUM_REACT_MAJOR) {
    warnings.push(
      `${WARNING_PREFIX} Detected ReactDOM ${reactDomVersion}. This library requires ReactDOM ${MINIMUM_REACT_MAJOR}+. Please upgrade ReactDOM before integrating.`,
    );
  }

  if (reactMajor !== null && reactDomMajor !== null && reactMajor !== reactDomMajor) {
    warnings.push(
      `${WARNING_PREFIX} Detected React ${reactVersion} and ReactDOM ${reactDomVersion} with different major versions. Keep them aligned before integrating this library.`,
    );
  }

  if (antdVersion && antdMajor !== REQUIRED_ANTD_MAJOR) {
    warnings.push(
      `${WARNING_PREFIX} Detected antd ${antdVersion}. This library currently requires antd ${REQUIRED_ANTD_MAJOR}.x.`,
    );
  }

  return warnings;
}

export function hasStyleBaseStylesApplied({
  getCssVariableValue,
}: {
  getCssVariableValue: GetCssVariableValue;
}): boolean {
  return getCssVariableValue(STYLE_BASE_SIGNAL_TOKEN).trim().length > 0;
}

function shouldSuppressWarnings(): boolean {
  if (typeof process === 'undefined' || !process.env) {
    return false;
  }

  if (process.env.CVICSE_PREFLIGHT_FORCE === 'true') {
    return false;
  }

  return (
    process.env.NODE_ENV === 'production' ||
    process.env.NODE_ENV === 'test' ||
    process.env.VITEST === 'true'
  );
}

function canUseDom(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function warnOnce(key: string, message: string): void {
  if (shouldSuppressWarnings() || warnedKeys.has(key)) {
    return;
  }

  warnedKeys.add(key);
  console.warn(message);
}

export function warnIfMissingProvider(): void {
  warnOnce(
    'missing-provider',
    `${WARNING_PREFIX} ProConfigProvider is recommended at the app root. Without it, locale/theme/component-registry features will fall back to defaults.`,
  );
}

export function runProviderPreflightChecks(): void {
  collectVersionWarnings({
    reactVersion: React.version,
    reactDomVersion: 'version' in ReactDOM ? ReactDOM.version : undefined,
    antdVersion,
  }).forEach((message, index) => {
    warnOnce(`version-${index}-${message}`, message);
  });

  if (!canUseDom()) {
    return;
  }

  const rootStyle = window.getComputedStyle(document.documentElement);

  if (
    !hasStyleBaseStylesApplied({
      getCssVariableValue: (name) => rootStyle.getPropertyValue(name),
    })
  ) {
    warnOnce(
      'missing-style-base',
      `${WARNING_PREFIX} @cvicse/react-style-base/index.css was not detected. Import it once in your app entry to ensure normalize, fonts and design tokens are applied.`,
    );
  }
}

export function __resetPreflightWarningsForTest(): void {
  warnedKeys.clear();
}
