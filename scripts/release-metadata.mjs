import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export const PACKAGE_RELEASE_CONFIGS = {
  icons: {
    changelogPath: 'packages/icons/CHANGELOG.md',
    internalName: '@cvicse/icons',
    manifestPath: 'packages/icons/package.json',
  },
  'react-style-base': {
    changelogPath: 'packages/style-base/CHANGELOG.md',
    internalName: '@cvicse/react-style-base',
    manifestPath: 'packages/style-base/package.json',
  },
  'react-utils': {
    changelogPath: 'packages/utils/CHANGELOG.md',
    internalName: '@cvicse/react-utils',
    manifestPath: 'packages/utils/package.json',
  },
  'config-react': {
    changelogPath: 'packages/config-react/CHANGELOG.md',
    internalName: '@cvicse/config-react',
    manifestPath: 'packages/config-react/package.json',
  },
  'react-components': {
    changelogPath: 'packages/components/CHANGELOG.md',
    internalName: '@cvicse/react-components',
    manifestPath: 'packages/components/package.json',
  },
};

export const TAG_PRIORITY = [
  'react-components',
  'react-style-base',
  'react-utils',
  'config-react',
  'icons',
];

export function extractBaseName(packageName) {
  const parts = String(packageName).split('/');
  return parts.length === 2 ? parts[1] : parts[0];
}

export function buildTagName(baseName, version) {
  return baseName === 'react-components' ? `v${version}` : `${baseName}-v${version}`;
}

export function extractChangelogSection(changelogPath, version) {
  if (!existsSync(changelogPath)) {
    return '';
  }

  const versionPattern = new RegExp(
    `^##\\s+\\[?${version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\]?\\s*$`,
  );
  const lines = readFileSync(changelogPath, 'utf8').split('\n');
  const startIndex = lines.findIndex((line) => versionPattern.test(line.trim()));

  if (startIndex === -1) {
    return '';
  }

  let endIndex = lines.length;

  for (let index = startIndex + 1; index < lines.length; index += 1) {
    if (/^##\s+/.test(lines[index])) {
      endIndex = index;
      break;
    }
  }

  return lines.slice(startIndex, endIndex).join('\n').trim();
}

export function buildReleaseBody(externalName, config, version, rootDir) {
  const changelogPath = path.join(rootDir, config.changelogPath);
  const changelogSection = extractChangelogSection(changelogPath, version);
  const summary = [
    `Published package: \`${externalName}\``,
    `Source package: \`${config.internalName}\``,
    `Version: \`${version}\``,
    '',
  ].join('\n');

  if (changelogSection) {
    return `${summary}${changelogSection}\n`;
  }

  return `${summary}No package-specific changelog section was found for this version.\n`;
}

function sortReleasePlan(plan) {
  return plan.sort(
    (left, right) => TAG_PRIORITY.indexOf(left.baseName) - TAG_PRIORITY.indexOf(right.baseName),
  );
}

function buildCurrentReleaseEntry(baseName, config, currentManifest, rootDir) {
  return {
    baseName,
    body: buildReleaseBody(config.internalName, config, currentManifest.version, rootDir),
    externalName: config.internalName,
    internalName: config.internalName,
    prerelease: currentManifest.version.includes('-'),
    tagName: buildTagName(baseName, currentManifest.version),
    version: currentManifest.version,
  };
}

export function normalizeReleasePlanFromPublishedPackages(publishedPackages, rootDir) {
  return sortReleasePlan(
    publishedPackages
      .map((entry) => {
        const baseName = extractBaseName(entry.name);
        const config = PACKAGE_RELEASE_CONFIGS[baseName];

        if (!config) {
          return null;
        }

        return {
          baseName,
          body: buildReleaseBody(entry.name, config, entry.version, rootDir),
          externalName: entry.name,
          internalName: config.internalName,
          prerelease: entry.version.includes('-'),
          tagName: buildTagName(baseName, entry.version),
          version: entry.version,
        };
      })
      .filter(Boolean),
  );
}

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

function readGitFile(ref, filePath) {
  return execFileSync('git', ['show', `${ref}:${filePath}`], {
    cwd: process.cwd(),
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

export function resolveReleasePlanFromWorktree(rootDir, options = {}) {
  const baseRef = options.baseRef || 'HEAD';

  return sortReleasePlan(
    Object.entries(PACKAGE_RELEASE_CONFIGS)
      .map(([baseName, config]) => {
        const manifestPath = path.join(rootDir, config.manifestPath);

        if (!existsSync(manifestPath)) {
          return null;
        }

        const currentManifest = readJson(manifestPath);
        let previousManifest;

        try {
          previousManifest = JSON.parse(readGitFile(baseRef, config.manifestPath));
        } catch {
          return null;
        }

        if (currentManifest.version === previousManifest.version) {
          return null;
        }

        return {
          ...buildCurrentReleaseEntry(baseName, config, currentManifest, rootDir),
          previousVersion: previousManifest.version,
        };
      })
      .filter(Boolean),
  );
}

function tagExists(rootDir, tagName) {
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', `refs/tags/${tagName}`], {
      cwd: rootDir,
      stdio: 'ignore',
    });
    return true;
  } catch {
    return false;
  }
}

export function resolveCurrentReleasePlanFromWorktree(rootDir) {
  return sortReleasePlan(
    Object.entries(PACKAGE_RELEASE_CONFIGS)
      .map(([baseName, config]) => {
        const manifestPath = path.join(rootDir, config.manifestPath);

        if (!existsSync(manifestPath)) {
          return null;
        }

        return buildCurrentReleaseEntry(baseName, config, readJson(manifestPath), rootDir);
      })
      .filter(Boolean),
  );
}

export function resolveUnreleasedReleasePlanFromWorktree(rootDir) {
  return resolveCurrentReleasePlanFromWorktree(rootDir).filter(
    (entry) => !tagExists(rootDir, entry.tagName),
  );
}
