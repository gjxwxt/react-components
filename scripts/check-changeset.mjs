import { execFileSync } from 'node:child_process';

function runGit(args) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function getBaseRef() {
  const mrTarget = process.env.CI_MERGE_REQUEST_TARGET_BRANCH_NAME;
  if (mrTarget) {
    return `origin/${mrTarget}`;
  }

  const explicitBase = process.env.CHANGESET_BASE_REF;
  if (explicitBase) {
    return explicitBase;
  }

  return 'origin/main';
}

function listChangedFiles(baseRef) {
  const diffOutput = execFileSync(
    'git',
    [
      '-c',
      'core.quotepath=false',
      'diff',
      '--name-only',
      '--diff-filter=ACMR',
      '-z',
      `${baseRef}...HEAD`,
    ],
    {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  return diffOutput
    .split('\0')
    .map((line) => line.trim())
    .filter(Boolean);
}

function isNonReleaseChange(filePath) {
  const normalized = filePath.replace(/\\/g, '/');

  return (
    normalized === 'README.md' ||
    normalized === '.gitignore' ||
    normalized === '.gitlab-ci.yml' ||
    normalized === 'package.json' ||
    normalized === 'pnpm-lock.yaml' ||
    normalized === 'pnpm-workspace.yaml' ||
    normalized.startsWith('apps/template-react/') ||
    normalized.startsWith('docs/') ||
    normalized.startsWith('.github/') ||
    normalized.startsWith('scripts/') ||
    normalized.startsWith('test-results/') ||
    normalized.includes('/__tests__/') ||
    normalized.endsWith('.test.ts') ||
    normalized.endsWith('.test.tsx') ||
    normalized.endsWith('.stories.tsx') ||
    normalized.endsWith('.stories.ts') ||
    normalized.endsWith('.md') ||
    normalized.endsWith('.mdx')
  );
}

function hasChangeset(files) {
  return files.some((filePath) => filePath.replace(/\\/g, '/').startsWith('.changeset/'));
}

function main() {
  const baseRef = getBaseRef();
  let changedFiles = [];

  try {
    runGit(['rev-parse', '--verify', baseRef]);
    changedFiles = listChangedFiles(baseRef);
  } catch {
    console.log(
      `[changeset-check] Base ref "${baseRef}" not found, skipping strict changeset validation.`,
    );
    process.exit(0);
  }

  if (changedFiles.length === 0) {
    console.log('[changeset-check] No changed files detected.');
    process.exit(0);
  }

  if (hasChangeset(changedFiles)) {
    console.log('[changeset-check] Changeset file detected.');
    process.exit(0);
  }

  const releaseRelevantFiles = changedFiles.filter((filePath) => !isNonReleaseChange(filePath));

  if (releaseRelevantFiles.length === 0) {
    console.log(
      '[changeset-check] Only docs/tests/story/config changes detected, changeset is optional.',
    );
    process.exit(0);
  }

  console.error('[changeset-check] Missing changeset for release-relevant changes.');
  console.error(
    '[changeset-check] Add a file under .changeset/ or mark the MR as docs/tests-only.',
  );
  console.error('[changeset-check] Changed files requiring review:');
  for (const filePath of releaseRelevantFiles) {
    console.error(`- ${filePath}`);
  }
  process.exit(1);
}

main();
