import React from 'react';

import type { DeepPartial, ProComponentsLocale } from '../locale/types.js';

export type ProComponentRegistry = Record<string, React.ComponentType<Record<string, unknown>>>;

export interface ProComponentsConfig {
  componentRegistry?: ProComponentRegistry;
  locale?: DeepPartial<ProComponentsLocale>;
}

export const ProComponentsConfigContext = React.createContext<ProComponentsConfig>({
  componentRegistry: undefined,
  locale: undefined,
});
