import { assertInternalRegistry, resolvePublishRegistry } from './registry-config.mjs';

const configuredRegistry = resolvePublishRegistry('internal');

assertInternalRegistry(configuredRegistry);

console.log(`[release] publish registry: ${configuredRegistry}`);
