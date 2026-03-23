import React, { ComponentProps } from 'react';
import { ConfigProvider } from 'antd';
import type { ConfigProviderProps } from 'antd';
import { StyleProvider } from 'antd-style';

import { GlobalStyle } from '../style/global';
import { ProComponentsConfigContext, type ProComponentRegistry } from './context';

export interface ProConfigProviderProps extends ConfigProviderProps {
  /** 透传给 antd-style StyleProvider 的全局样式属性配置 */
  styleProviderProps?: Omit<ComponentProps<typeof StyleProvider>, 'children'>;
  /** 全局业务组件注册表，提供给 ProForm、SearchForm 等组件默认的渲染类型映射能力 */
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
