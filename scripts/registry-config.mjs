const PUBLIC_REGISTRY_HOSTS = new Set([
  'registry.npmjs.org',
  'registry.npmmirror.com',
  'registry.yarnpkg.com',
  'r.cnpmjs.org',
  'registry.npm.taobao.org',
]);

export const PUBLIC_NPM_REGISTRY_URL = 'https://registry.npmjs.org/';
export const DEFAULT_INTERNAL_INSTALL_REGISTRY_URL =
  'http://192.168.55.3:8081/repository/npm-zjj-group/';
export const DEFAULT_INTERNAL_PUBLISH_REGISTRY_URL = 'http://192.168.55.3:8081/repository/npm-zjj/';

export function fail(message, prefix = 'registry') {
  console.error(`[${prefix}] ${message}`);
  process.exit(1);
}

export function normalizeRegistry(value) {
  return String(value || '')
    .trim()
    .replace(/\/+$/, '');
}

function parseRegistryUrl(registry, prefix = 'registry') {
  try {
    return new URL(registry);
  } catch {
    fail(`Invalid registry URL: ${registry}`, prefix);
  }
}

export function isPublicRegistry(registry) {
  const registryUrl = parseRegistryUrl(registry);
  return PUBLIC_REGISTRY_HOSTS.has(registryUrl.hostname);
}

export function assertInternalRegistry(registry, prefix = 'release') {
  if (!registry || registry === 'undefined' || registry === 'null') {
    fail('No registry configured. Set NPM_PUBLISH_REGISTRY_URL or NPM_REGISTRY_URL first.', prefix);
  }

  if (isPublicRegistry(registry)) {
    fail(
      `Refusing to publish to public registry ${registry}. Configure your internal registry first.`,
      prefix,
    );
  }
}

export function assertPublicRegistry(registry, prefix = 'public-registry') {
  if (!registry || registry === 'undefined' || registry === 'null') {
    fail('No public registry configured. Set NPM_PUBLISH_REGISTRY_URL first.', prefix);
  }

  if (!isPublicRegistry(registry)) {
    fail(`Registry ${registry} is not a supported public npm registry.`, prefix);
  }
}

export function resolveInstallRegistry(profile = 'internal') {
  const defaultRegistry =
    profile === 'public' ? PUBLIC_NPM_REGISTRY_URL : DEFAULT_INTERNAL_INSTALL_REGISTRY_URL;

  return normalizeRegistry(process.env.NPM_INSTALL_REGISTRY_URL || defaultRegistry);
}

export function resolvePublishRegistry(profile = 'internal') {
  const defaultRegistry =
    profile === 'public' ? PUBLIC_NPM_REGISTRY_URL : DEFAULT_INTERNAL_PUBLISH_REGISTRY_URL;
  const configuredRegistry =
    process.env.NPM_PUBLISH_REGISTRY_URL ||
    (profile === 'internal' ? process.env.NPM_REGISTRY_URL : undefined) ||
    defaultRegistry;

  return normalizeRegistry(configuredRegistry);
}

export function buildRegistryEnv(profile = 'internal') {
  const installRegistry = resolveInstallRegistry(profile);
  const publishRegistry = resolvePublishRegistry(profile);
  const installToken = process.env.NPM_INSTALL_TOKEN || process.env.NPM_TOKEN;
  const installUsername = process.env.NPM_INSTALL_USERNAME || process.env.NPM_USERNAME;
  const installPassword = process.env.NPM_INSTALL_PASSWORD || process.env.NPM_PASSWORD;

  const env = {
    COREPACK_ENABLE_DOWNLOAD_PROMPT: '0',
    COREPACK_NPM_REGISTRY: installRegistry,
    NPM_CONFIG_REGISTRY: installRegistry,
    NPM_INSTALL_REGISTRY_URL: installRegistry,
    NPM_PUBLISH_REGISTRY_URL: publishRegistry,
    npm_config_registry: installRegistry,
  };

  if (installToken) {
    env.COREPACK_NPM_TOKEN = installToken;
  }

  if (installUsername && installPassword) {
    env.COREPACK_NPM_USERNAME = installUsername;
    env.COREPACK_NPM_PASSWORD = installPassword;
  }

  return {
    env,
    installRegistry,
    publishRegistry,
  };
}

export function getRegistryAuthLines(registry, options = {}) {
  const registryUrl = parseRegistryUrl(registry, 'registry-auth');
  let registryPath = registryUrl.host + registryUrl.pathname;
  const kind = options.kind || 'publish';

  if (!registryPath.endsWith('/')) {
    registryPath += '/';
  }

  const token =
    options.token ||
    (kind === 'install'
      ? process.env.NPM_INSTALL_TOKEN || process.env.NPM_TOKEN
      : process.env.NPM_TOKEN);
  const username =
    options.username ||
    (kind === 'install'
      ? process.env.NPM_INSTALL_USERNAME || process.env.NPM_USERNAME
      : process.env.NPM_PUBLISH_USERNAME || process.env.NPM_USERNAME);
  const password =
    options.password ||
    (kind === 'install'
      ? process.env.NPM_INSTALL_PASSWORD || process.env.NPM_PASSWORD
      : process.env.NPM_PUBLISH_PASSWORD || process.env.NPM_PASSWORD);
  const email =
    options.email ||
    (kind === 'install'
      ? process.env.NPM_INSTALL_EMAIL || process.env.NPM_EMAIL || 'ci@inforbus.com'
      : process.env.NPM_PUBLISH_EMAIL || process.env.NPM_EMAIL || 'ci@inforbus.com');

  if (token) {
    return [`//${registryPath}:_authToken=${token}`, `//${registryPath}:always-auth=true`];
  }

  if (username && password) {
    return [
      `//${registryPath}:username=${username}`,
      `//${registryPath}:_password=${Buffer.from(password, 'utf8').toString('base64')}`,
      `//${registryPath}:email=${email}`,
      `//${registryPath}:always-auth=true`,
    ];
  }

  return [];
}
