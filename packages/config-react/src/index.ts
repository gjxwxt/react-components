import path from 'node:path';

export interface WorkspaceAliasOptions {
  workspaceRoot: string;
}

export function createWorkspaceAliases(options: WorkspaceAliasOptions): Record<string, string> {
  const { workspaceRoot } = options;
  return {
    '@cvicse/react-utils': path.resolve(workspaceRoot, 'packages/utils/src/index.ts'),
    '@cvicse/react-style-base': path.resolve(workspaceRoot, 'packages/style-base/index.css'),
  };
}

function createWorkspaceRegexAliases(
  options: WorkspaceAliasOptions,
): Array<{ find: RegExp; replacement: string }> {
  const { workspaceRoot } = options;
  return [
    {
      find: /^@cvicse\/icons$/,
      replacement: path.resolve(workspaceRoot, 'packages/icons/src/index.ts'),
    },
  ];
}

export function withWorkspaceAliasesForVite(
  options: WorkspaceAliasOptions,
  baseConfig: Record<string, unknown> = {},
): Record<string, unknown> {
  const workspaceAliases = createWorkspaceAliases(options);
  const workspaceRegexAliases = createWorkspaceRegexAliases(options);
  const baseResolve = (baseConfig.resolve as Record<string, unknown>) ?? {};
  const baseAlias = (baseResolve.alias ?? null) as unknown;

  const aliasEntries = [
    ...workspaceRegexAliases,
    ...Object.entries(workspaceAliases).map(([find, replacement]) => ({ find, replacement })),
  ];

  const mergedAlias = Array.isArray(baseAlias)
    ? [...baseAlias, ...aliasEntries]
    : [
        ...(typeof baseAlias === 'object' && baseAlias !== null
          ? Object.entries(baseAlias as Record<string, string>).map(([find, replacement]) => ({
              find,
              replacement,
            }))
          : []),
        ...aliasEntries,
      ];

  return {
    ...baseConfig,
    resolve: {
      ...baseResolve,
      alias: mergedAlias,
    },
  };
}

export async function withWorkspaceAliasesForStorybook(
  baseConfig: Record<string, unknown>,
  options: WorkspaceAliasOptions,
): Promise<Record<string, unknown>> {
  return withWorkspaceAliasesForVite(options, baseConfig);
}
