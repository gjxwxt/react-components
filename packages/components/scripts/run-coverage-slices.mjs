import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, '..');
const srcRoot = path.resolve(packageRoot, 'src');
const coverageRoot = path.resolve(packageRoot, 'coverage');
const vitestEntrypoint = path.resolve(packageRoot, '../../node_modules/vitest/vitest.mjs');
const isolatedComponentNames = [
  'header-tags',
  'pro-alert',
  'pro-card',
  'pro-dialog',
  'pro-empty',
  'pro-select',
  'pro-steps',
  'pro-table',
  'pro-tree-select',
  'pro-upload',
  'search-form',
];
const isolatedComponentSet = new Set(isolatedComponentNames);
const requiredCoverageFiles = ['junit.xml', 'lcov.info', 'cobertura-coverage.xml'];

function toPosixPath(value) {
  return value.split(path.sep).join('/');
}

function walkDirectories(currentDir, onDirectory) {
  const entries = readdirSync(currentDir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const nextDir = path.join(currentDir, entry.name);
    onDirectory(nextDir, entry.name);
    walkDirectories(nextDir, onDirectory);
  }
}

function findTestTargets(rootDir) {
  const testTargets = [];

  walkDirectories(rootDir, (directoryPath, directoryName) => {
    if (directoryName === '__tests__') {
      testTargets.push(toPosixPath(path.relative(packageRoot, directoryPath)));
    }
  });

  return testTargets.sort();
}

function getComponentNameFromTestTarget(testTarget) {
  const matched = /^src\/([^/]+)\/__tests__$/.exec(testTarget);
  return matched?.[1] ?? null;
}

function buildBaseCoverageIncludes(rootDir) {
  const includes = ['src/*.ts', 'src/*.tsx'];
  const entries = readdirSync(rootDir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    if (entry.name === '__tests__' || entry.name === 'assets') {
      continue;
    }

    if (isolatedComponentSet.has(entry.name)) {
      continue;
    }

    includes.push(`src/${entry.name}/**/*.{ts,tsx}`);
  }

  return includes;
}

export function buildCoverageSlices(rootDir = srcRoot) {
  const testTargets = findTestTargets(rootDir);
  const baseTestTargets = testTargets.filter((testTarget) => {
    const componentName = getComponentNameFromTestTarget(testTarget);
    return !componentName || !isolatedComponentSet.has(componentName);
  });

  const slices = [
    {
      name: 'base',
      testTargets: baseTestTargets,
      coverageIncludes: buildBaseCoverageIncludes(rootDir),
    },
  ];

  for (const componentName of isolatedComponentNames) {
    const testTarget = `src/${componentName}/__tests__`;
    const sourceDirectory = path.resolve(rootDir, componentName);

    if (!existsSync(sourceDirectory) || !testTargets.includes(testTarget)) {
      continue;
    }

    slices.push({
      name: componentName,
      testTargets: [testTarget],
      coverageIncludes: [`src/${componentName}/**/*.{ts,tsx}`],
    });
  }

  return slices;
}

function buildVitestArgs(slice) {
  const args = [
    vitestEntrypoint,
    'run',
    '--dangerouslyIgnoreUnhandledErrors',
    '--environment',
    'jsdom',
    ...slice.testTargets,
    '--reporter=default',
    '--reporter=junit',
    `--outputFile.junit=coverage/${slice.name}/junit.xml`,
    '--coverage.enabled=true',
    '--coverage.provider=v8',
    '--coverage.exclude=**/__tests__/**',
    '--coverage.exclude=**/*.d.ts',
    '--coverage.reporter=text',
    '--coverage.reporter=lcov',
    '--coverage.reporter=cobertura',
    `--coverage.reportsDirectory=coverage/${slice.name}`,
  ];

  for (const includePattern of slice.coverageIncludes) {
    args.push(`--coverage.include=${includePattern}`);
  }

  return args;
}

function assertSliceArtifacts(sliceName) {
  const sliceCoverageDir = path.resolve(coverageRoot, sliceName);

  for (const fileName of requiredCoverageFiles) {
    const filePath = path.resolve(sliceCoverageDir, fileName);

    if (!existsSync(filePath)) {
      throw new Error(`coverage slice "${sliceName}" is missing ${fileName}`);
    }
  }
}

export function mergeLcovReports(reportPaths) {
  return (
    reportPaths
      .map((reportPath) => readFileSync(reportPath, 'utf8').trim())
      .filter(Boolean)
      .join('\n') + '\n'
  );
}

function runCoverageSlices() {
  if (!existsSync(vitestEntrypoint)) {
    throw new Error(`Cannot find Vitest entrypoint: ${vitestEntrypoint}`);
  }

  const slices = buildCoverageSlices();

  if (slices.length === 0) {
    throw new Error('No coverage slices were discovered under packages/components/src.');
  }

  rmSync(coverageRoot, { force: true, recursive: true });
  mkdirSync(coverageRoot, { recursive: true });

  const lcovReportPaths = [];

  for (const slice of slices) {
    if (slice.testTargets.length === 0) {
      continue;
    }

    console.log(`[coverage:slice] ${slice.name}`);
    console.log(`[coverage:slice] tests: ${slice.testTargets.join(', ')}`);

    const result = spawnSync(process.execPath, buildVitestArgs(slice), {
      cwd: packageRoot,
      env: process.env,
      stdio: 'inherit',
    });

    if (result.error) {
      throw result.error;
    }

    if (result.status !== 0) {
      process.exit(result.status ?? 1);
    }

    assertSliceArtifacts(slice.name);
    lcovReportPaths.push(path.resolve(coverageRoot, slice.name, 'lcov.info'));
  }

  const mergedLcov = mergeLcovReports(lcovReportPaths);
  writeFileSync(path.resolve(coverageRoot, 'lcov.info'), mergedLcov, 'utf8');
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectExecution) {
  try {
    runCoverageSlices();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[coverage:slice] ${message}`);
    process.exit(1);
  }
}
