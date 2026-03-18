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
  return {
    ...baseConfig,
    resolve: {
      ...(baseConfig.resolve as Record<string, unknown>),
      alias: {
        ...((baseConfig.resolve as { alias?: Record<string, string> })?.alias ?? {}),
        ...createWorkspaceAliases(options),
      },
    },
  };
}

export async function withWorkspaceAliasesForStorybook(
  baseConfig: Record<string, unknown>,
  options: WorkspaceAliasOptions,
): Promise<Record<string, unknown>> {
  return withWorkspaceAliasesForVite(options, baseConfig);
}
