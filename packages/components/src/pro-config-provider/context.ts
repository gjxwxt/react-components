import React from 'react';

export type ProComponentRegistry = Record<string, React.ComponentType<Record<string, unknown>>>;

export interface ProComponentsConfig {
  componentRegistry?: ProComponentRegistry;
}

export const ProComponentsConfigContext = React.createContext<ProComponentsConfig>({});
