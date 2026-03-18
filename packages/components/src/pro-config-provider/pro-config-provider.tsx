import React, { ComponentProps } from 'react';
import { ConfigProvider } from 'antd';
import type { ConfigProviderProps } from 'antd';
import { StyleProvider } from 'antd-style';

import { GlobalStyle } from '../style/global';

export interface ProConfigProviderProps extends ConfigProviderProps {
  styleProviderProps?: Omit<ComponentProps<typeof StyleProvider>, 'children'>;
}

export const ProConfigProvider: React.FC<ProConfigProviderProps> = ({
  children,
  styleProviderProps,
  ...rest
}) => {
  return (
    <ConfigProvider {...rest}>
      <StyleProvider {...styleProviderProps}>
        <GlobalStyle />
        {children}
      </StyleProvider>
    </ConfigProvider>
  );
};

