import React from 'react';

import type { DeepPartial, ProComponentsLocale } from '../locale/types.js';

// Registry entries receive form/search props dynamically at runtime, so the prop surface must remain open.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ProRegistryComponent = React.ComponentType<any>;
export type ProComponentRegistry = Record<string, ProRegistryComponent>;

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
