import { execSync } from 'node:child_process';

const PUBLIC_REGISTRY_HOSTS = new Set([
  'registry.npmjs.org',
  'registry.npmmirror.com',
  'registry.yarnpkg.com',
  'r.cnpmjs.org',
  'registry.npm.taobao.org',
]);

function fail(message) {
  console.error(`[release] ${message}`);
  process.exit(1);
}

function normalizeRegistry(value) {
  return value.trim().replace(/\/+$/, '');
}

const configuredRegistry = normalizeRegistry(
  process.env.NPM_REGISTRY_URL ||
    execSync('pnpm config get registry', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }),
);

if (!configuredRegistry || configuredRegistry === 'undefined' || configuredRegistry === 'null') {
  fail(
    'No registry configured. Set NPM_REGISTRY_URL or run `pnpm config set registry <your-internal-registry>` first.',
  );
}

let registryUrl;

try {
  registryUrl = new URL(configuredRegistry);
} catch {
  fail(`Invalid registry URL: ${configuredRegistry}`);
}

if (PUBLIC_REGISTRY_HOSTS.has(registryUrl.hostname)) {
  fail(
    `Refusing to publish to public registry ${configuredRegistry}. Configure your internal registry first.`,
  );
}

console.log(`[release] publish registry: ${configuredRegistry}`);
