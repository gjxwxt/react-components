import path from 'node:path';

export interface WorkspaceAliasOptions {
  workspaceRoot: string;
}

export function createWorkspaceAliases(options: WorkspaceAliasOptions): Record<string, string> {
  const { workspaceRoot } = options;
  return {
    '@cvicse/utils': path.resolve(workspaceRoot, 'packages/utils/src/index.ts'),
    '@cvicse/icons': path.resolve(workspaceRoot, 'packages/icons/src/index.ts'),
    '@cvicse/style-base': path.resolve(workspaceRoot, 'packages/style-base/index.css'),
  };
}

export function withWorkspaceAliasesForVite(
  options: WorkspaceAliasOptions,
  baseConfig: Record<string, unknown> = {},
): Record<string, unknown> {
  const workspaceAliases = createWorkspaceAliases(options);
  const baseResolve = (baseConfig.resolve as Record<string, unknown>) ?? {};
  const baseAlias = (baseResolve.alias ?? null) as unknown;

  const mergedAlias = Array.isArray(baseAlias)
    ? [
        ...baseAlias,
        ...Object.entries(workspaceAliases).map(([find, replacement]) => ({ find, replacement })),
      ]
    : {
        ...(typeof baseAlias === 'object' && baseAlias !== null ? (baseAlias as Record<string, string>) : {}),
        ...workspaceAliases,
      };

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
