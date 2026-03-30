import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const reportDir = path.join(root, 'docs', 'reports');
const dateTag = new Date().toISOString().slice(0, 10);
const jsonPath = path.join(reportDir, `${dateTag}-nonfunctional-baseline.json`);
const mdPath = path.join(reportDir, `${dateTag}-nonfunctional-baseline.md`);
const latestJsonPath = path.join(reportDir, 'nonfunctional-latest.json');
const latestMdPath = path.join(reportDir, 'nonfunctional-latest.md');
const a11yWarningToken = "Can't perform a React state update on an unmounted component";

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, {
    cwd,
    shell: process.platform === 'win32',
    encoding: 'utf-8',
  });

  const stdout = result.stdout ?? '';
  const stderr = result.stderr ?? '';

  return {
    status: result.status ?? 1,
    output: `${stdout}\n${stderr}`.trim(),
  };
}

function stripAnsi(input) {
  return input.replace(/\u001b\[[0-9;]*m/g, '');
}

function toKB(bytes) {
  return Number((bytes / 1024).toFixed(2));
}

function toKBText(bytes) {
  return `${toKB(bytes).toFixed(2)} KB`;
}

function collectAssetMetrics(distAssetsDir) {
  if (!fs.existsSync(distAssetsDir)) {
    return {
      totalJsBytes: 0,
      totalCssBytes: 0,
      entryJsBytes: 0,
      asyncJsBytes: 0,
      largestAsset: null,
      assets: [],
    };
  }

  const files = fs
    .readdirSync(distAssetsDir)
    .filter((name) => name.endsWith('.js') || name.endsWith('.css'))
    .sort();

  const assets = files.map((name) => {
    const abs = path.join(distAssetsDir, name);
    const raw = fs.readFileSync(abs);
    const type = name.endsWith('.js') ? 'js' : 'css';
    const isEntryJs = type === 'js' && /^index-.*\.js$/.test(name);
    const isAsyncJs = type === 'js' && !isEntryJs;

    return {
      file: name,
      type,
      isEntryJs,
      isAsyncJs,
      bytes: raw.length,
      gzipBytes: zlib.gzipSync(raw).length,
    };
  });

  const totalJsBytes = assets.filter((x) => x.type === 'js').reduce((sum, x) => sum + x.bytes, 0);
  const totalCssBytes = assets.filter((x) => x.type === 'css').reduce((sum, x) => sum + x.bytes, 0);
  const entryJsBytes = assets.filter((x) => x.isEntryJs).reduce((sum, x) => sum + x.bytes, 0);
  const asyncJsBytes = assets.filter((x) => x.isAsyncJs).reduce((sum, x) => sum + x.bytes, 0);
  const largestAsset = assets.reduce(
    (prev, curr) => (curr.bytes > prev.bytes ? curr : prev),
    assets[0] ?? null,
  );

  return { totalJsBytes, totalCssBytes, entryJsBytes, asyncJsBytes, largestAsset, assets };
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeUtf8(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf-8');
}

function main() {
  console.log('==> Building demo for non-functional baseline...');
  const demoBuild = run('pnpm', ['--filter', '@cvicse/demo-react', 'build']);
  if (demoBuild.status !== 0) {
    console.error(demoBuild.output);
    process.exit(demoBuild.status);
  }

  const demoDistAssetsDir = path.join(root, 'apps', 'demo-react', 'dist', 'assets');
  const bundleMetrics = collectAssetMetrics(demoDistAssetsDir);

  console.log('==> Running components tests for a11y warning baseline...');
  const componentTest = run('pnpm', ['--filter', '@cvicse/react-components', 'test']);
  if (componentTest.status !== 0) {
    console.error(componentTest.output);
    process.exit(componentTest.status);
  }

  const normalizedOutput = stripAnsi(componentTest.output);
  const a11yWarningCount = normalizedOutput.split(a11yWarningToken).length - 1;

  const report = {
    generatedAt: new Date().toISOString(),
    source: {
      demoBuildCommand: 'pnpm --filter @cvicse/demo-react build',
      componentTestCommand: 'pnpm --filter @cvicse/react-components test',
    },
    bundle: {
      totalJsBytes: bundleMetrics.totalJsBytes,
      totalCssBytes: bundleMetrics.totalCssBytes,
      entryJsBytes: bundleMetrics.entryJsBytes,
      asyncJsBytes: bundleMetrics.asyncJsBytes,
      totalJsKB: toKB(bundleMetrics.totalJsBytes),
      totalCssKB: toKB(bundleMetrics.totalCssBytes),
      entryJsKB: toKB(bundleMetrics.entryJsBytes),
      asyncJsKB: toKB(bundleMetrics.asyncJsBytes),
      largestAsset: bundleMetrics.largestAsset
        ? {
            file: bundleMetrics.largestAsset.file,
            type: bundleMetrics.largestAsset.type,
            bytes: bundleMetrics.largestAsset.bytes,
            kb: toKB(bundleMetrics.largestAsset.bytes),
            gzipBytes: bundleMetrics.largestAsset.gzipBytes,
            gzipKB: toKB(bundleMetrics.largestAsset.gzipBytes),
          }
        : null,
      assets: bundleMetrics.assets,
    },
    a11y: {
      warningToken: a11yWarningToken,
      warningCount: a11yWarningCount,
      note: 'warningCount is tracked as a baseline metric and is not a hard CI blocker by default.',
    },
  };

  ensureDir(reportDir);
  writeUtf8(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
  writeUtf8(latestJsonPath, `${JSON.stringify(report, null, 2)}\n`);

  const topAssets = [...bundleMetrics.assets].sort((a, b) => b.bytes - a.bytes).slice(0, 10);
  const md = [
    '# 非功能观测基线报告',
    '',
    `- 生成时间：${report.generatedAt}`,
    `- 基线 JSON：\`${path.relative(root, jsonPath)}\``,
    `- Latest JSON：\`${path.relative(root, latestJsonPath)}\``,
    '',
    '## 1. Bundle 基线',
    '',
    `- JS 总体积：${toKBText(bundleMetrics.totalJsBytes)}`,
    `- CSS 总体积：${toKBText(bundleMetrics.totalCssBytes)}`,
    `- Entry JS 体积：${toKBText(bundleMetrics.entryJsBytes)}`,
    `- Async JS 体积：${toKBText(bundleMetrics.asyncJsBytes)}`,
    report.bundle.largestAsset
      ? `- 最大资源：${report.bundle.largestAsset.file} (${report.bundle.largestAsset.kb.toFixed(2)} KB)`
      : '- 最大资源：N/A',
    '',
    'Top 10 资源（按原始体积）：',
    '',
    '| 文件 | 类型 | Entry | 原始体积 | gzip 体积 |',
    '| --- | --- | --- | ---: | ---: |',
    ...topAssets.map((asset) => {
      const entryTag = asset.isEntryJs ? 'Y' : '-';
      return `| ${asset.file} | ${asset.type} | ${entryTag} | ${toKBText(asset.bytes)} | ${toKBText(asset.gzipBytes)} |`;
    }),
    '',
    '## 2. a11y 相关 warning 基线',
    '',
    `- 统计口径：\`${a11yWarningToken}\``,
    `- 当前计数：${a11yWarningCount}`,
    '',
    '说明：该报告用于趋势追踪，是否阻断以阈值检查脚本为准。',
    '',
  ].join('\n');

  writeUtf8(mdPath, md);
  writeUtf8(latestMdPath, md);

  console.log(
    `Non-functional baseline generated:\n- ${jsonPath}\n- ${mdPath}\n- ${latestJsonPath}\n- ${latestMdPath}`,
  );
}

main();
