import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProConfigProvider } from '..';
import { useLocale } from '../../locale/useLocale';
import { ProComponentsConfigContext } from '../context';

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
});


