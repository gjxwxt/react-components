import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const reportDir = path.join(root, 'docs', 'reports');
const dateTag = new Date().toISOString().slice(0, 10);
const jsonPath = path.join(reportDir, `${dateTag}-nonfunctional-baseline.json`);
const mdPath = path.join(reportDir, `${dateTag}-nonfunctional-baseline.md`);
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

function collectAssetMetrics(distAssetsDir) {
  if (!fs.existsSync(distAssetsDir)) {
    return { totalJsBytes: 0, totalCssBytes: 0, assets: [] };
  }

  const files = fs
    .readdirSync(distAssetsDir)
    .filter((name) => name.endsWith('.js') || name.endsWith('.css'))
    .sort();

  const assets = files.map((name) => {
    const abs = path.join(distAssetsDir, name);
    const raw = fs.readFileSync(abs);
    return {
      file: name,
      type: name.endsWith('.js') ? 'js' : 'css',
      bytes: raw.length,
      gzipBytes: zlib.gzipSync(raw).length,
    };
  });

  const totalJsBytes = assets.filter((x) => x.type === 'js').reduce((sum, x) => sum + x.bytes, 0);
  const totalCssBytes = assets.filter((x) => x.type === 'css').reduce((sum, x) => sum + x.bytes, 0);

  return { totalJsBytes, totalCssBytes, assets };
}

function toKB(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function main() {
  console.log('==> Building demo for bundle baseline...');
  const demoBuild = run('pnpm', ['--filter', '@cvicse/demo-react', 'build']);
  if (demoBuild.status !== 0) {
    console.error(demoBuild.output);
    process.exit(demoBuild.status);
  }

  const demoDistAssetsDir = path.join(root, 'apps', 'demo-react', 'dist', 'assets');
  const bundleMetrics = collectAssetMetrics(demoDistAssetsDir);

  console.log('==> Running components test for a11y warning baseline...');
  const componentTest = run('pnpm', ['--filter', '@cvicse/components', 'test']);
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
      componentTestCommand: 'pnpm --filter @cvicse/components test',
    },
    bundle: {
      totalJsBytes: bundleMetrics.totalJsBytes,
      totalCssBytes: bundleMetrics.totalCssBytes,
      totalJsKB: Number((bundleMetrics.totalJsBytes / 1024).toFixed(2)),
      totalCssKB: Number((bundleMetrics.totalCssBytes / 1024).toFixed(2)),
      assets: bundleMetrics.assets,
    },
    a11y: {
      warningToken: a11yWarningToken,
      warningCount: a11yWarningCount,
      note: 'warningCount 用于基线跟踪，首轮不作为阻断阈值。',
    },
  };

  ensureDir(reportDir);
  fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`, 'utf-8');

  const topAssets = [...bundleMetrics.assets].sort((a, b) => b.bytes - a.bytes).slice(0, 10);
  const md = [
    '# 非功能观测基线报告',
    '',
    `- 生成时间: ${report.generatedAt}`,
    `- 报告文件: \`${path.relative(root, jsonPath)}\``,
    '',
    '## 1. Bundle 基线',
    '',
    `- JS 总体积: ${toKB(bundleMetrics.totalJsBytes)}`,
    `- CSS 总体积: ${toKB(bundleMetrics.totalCssBytes)}`,
    '',
    'Top 10 资源（按原始体积）:',
    '',
    '| 文件 | 类型 | 原始体积 | gzip 体积 |',
    '| --- | --- | ---: | ---: |',
    ...topAssets.map((asset) => `| ${asset.file} | ${asset.type} | ${toKB(asset.bytes)} | ${toKB(asset.gzipBytes)} |`),
    '',
    '## 2. a11y 相关警告基线',
    '',
    `- 统计口径: \`${a11yWarningToken}\``,
    `- 本次计数: ${a11yWarningCount}`,
    '',
    '说明: 当前仅做基线观测，不作为 CI 阻断阈值。',
    '',
  ].join('\n');

  fs.writeFileSync(mdPath, md, 'utf-8');

  console.log(`Non-functional baseline generated:\n- ${jsonPath}\n- ${mdPath}`);
}

main();
