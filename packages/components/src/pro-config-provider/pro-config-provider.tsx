import React, { ComponentProps } from 'react';
import { ConfigProvider } from 'antd';
import type { ConfigProviderProps } from 'antd';
import { StyleProvider } from 'antd-style';

import { GlobalStyle } from '../style/global';
import { ProComponentsConfigContext, type ProComponentRegistry } from './context';

export interface ProConfigProviderProps extends ConfigProviderProps {
  styleProviderProps?: Omit<ComponentProps<typeof StyleProvider>, 'children'>;
  componentRegistry?: ProComponentRegistry;
}

export const ProConfigProvider: React.FC<ProConfigProviderProps> = ({
  children,
  styleProviderProps,
  componentRegistry,
  ...rest
}) => {
  return (
    <ProComponentsConfigContext.Provider value={{ componentRegistry }}>
      <ConfigProvider {...rest}>
        <StyleProvider {...styleProviderProps}>
          <GlobalStyle />
          {children}
        </StyleProvider>
      </ConfigProvider>
    </ProComponentsConfigContext.Provider>
  );
};
