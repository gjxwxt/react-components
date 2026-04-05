import React from 'react';

import type { DeepPartial, ProComponentsLocale } from '../locale/types.js';

export type ProComponentRegistry = Record<string, React.ComponentType<Record<string, unknown>>>;

export interface ProComponentsConfig {
  hasProvider?: boolean;
  componentRegistry?: ProComponentRegistry;
  locale?: DeepPartial<ProComponentsLocale>;
}

export const ProComponentsConfigContext = React.createContext<ProComponentsConfig>({
  hasProvider: false,
  componentRegistry: undefined,
  locale: undefined,
});
