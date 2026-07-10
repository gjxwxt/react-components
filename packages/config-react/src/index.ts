import path from 'node:path';

export interface WorkspaceAliasOptions {
  workspaceRoot: string;
}

// Vite/Storybook 在 resolve.alias 数组模式下统一使用的别名条目结构。
type WorkspaceAliasEntry = {
  find: string | RegExp;
  replacement: string;
};

// Vite 的 alias 同时支持数组条目和键值对象两种写法。
type WorkspaceAliasRecord = Record<string, string>;
type WorkspaceAliasLike = WorkspaceAliasEntry[] | WorkspaceAliasRecord;
type WorkspaceResolveLike = {
  alias?: WorkspaceAliasLike;
};

// 仅声明当前逻辑真实会读取到的最小配置子集，避免扩散 any 断言。
type WorkspaceConfigLike = Record<string, unknown> & {
  resolve?: WorkspaceResolveLike;
};

export function createWorkspaceAliases(options: WorkspaceAliasOptions): Record<string, string> {
  const { workspaceRoot } = options;
  return {
    '@cvicse/react-utils': path.resolve(workspaceRoot, 'packages/utils/src/index.ts'),
    '@cvicse/react-style-base': path.resolve(workspaceRoot, 'packages/style-base/index.css'),
  };
}

function createWorkspaceRegexAliases(options: WorkspaceAliasOptions): WorkspaceAliasEntry[] {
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
  const baseConfigLike = baseConfig as WorkspaceConfigLike;
  const workspaceAliases = createWorkspaceAliases(options);
  const workspaceRegexAliases = createWorkspaceRegexAliases(options);
  const baseResolve = baseConfigLike.resolve ?? {};
  const baseAlias = baseResolve.alias;

  const aliasEntries: WorkspaceAliasEntry[] = [
    ...workspaceRegexAliases,
    ...Object.entries(workspaceAliases).map(([find, replacement]) => ({ find, replacement })),
  ];

  const mergedAlias = Array.isArray(baseAlias)
    ? [...baseAlias, ...aliasEntries]
    : [
        ...(baseAlias && !Array.isArray(baseAlias)
          ? Object.entries(baseAlias).map(([find, replacement]) => ({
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
