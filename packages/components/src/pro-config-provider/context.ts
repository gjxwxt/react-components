import React from 'react';

import type { ProComponentsLocale } from '../locale/types';

export type ProComponentRegistry = Record<string, React.ComponentType<Record<string, unknown>>>;

export interface ProComponentsConfig {
  componentRegistry?: ProComponentRegistry;
  locale?: Partial<ProComponentsLocale>;
}

export const ProComponentsConfigContext = React.createContext<ProComponentsConfig>({
  componentRegistry: undefined,
  locale: undefined,
});
