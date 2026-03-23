import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const reportDir = path.join(root, 'docs', 'reports');
const latestReportPath = path.join(reportDir, 'nonfunctional-latest.json');
const thresholdPath = path.join(reportDir, 'nonfunctional-thresholds.json');
const dateTag = new Date().toISOString().slice(0, 10);
const checkMdPath = path.join(reportDir, `${dateTag}-nonfunctional-check.md`);

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, {
    cwd,
    shell: process.platform === 'win32',
    encoding: 'utf-8',
  });

  const stdout = result.stdout ?? '';
  const stderr = result.stderr ?? '';
  return { status: result.status ?? 1, output: `${stdout}\n${stderr}`.trim() };
}

function ensureFile(filePath, tip) {
  if (!fs.existsSync(filePath)) {
    console.error(`${tip}: ${filePath}`);
    process.exit(1);
  }
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function formatKB(value) {
  return `${Number(value).toFixed(2)} KB`;
}

function main() {
  ensureFile(thresholdPath, 'Missing threshold file');

  console.log('==> Refreshing latest non-functional report...');
  const observeRun = run('node', ['./scripts/observe-nonfunctional.mjs']);
  if (observeRun.status !== 0) {
    console.error(observeRun.output);
    process.exit(observeRun.status);
  }

  ensureFile(latestReportPath, 'Missing latest report file');

  const report = readJson(latestReportPath);
  const thresholds = readJson(thresholdPath);

  const checks = [
    {
      key: 'bundle.totalJsKB',
      label: 'JS 总体积',
      actual: report.bundle.totalJsKB,
      limit: thresholds.bundle.maxTotalJsKB,
    },
    {
      key: 'bundle.entryJsKB',
      label: 'Entry JS 体积',
      actual: report.bundle.entryJsKB,
      limit: thresholds.bundle.maxEntryJsKB,
    },
    {
      key: 'bundle.largestAsset.kb',
      label: '最大资源体积',
      actual: report.bundle.largestAsset?.kb ?? 0,
      limit: thresholds.bundle.maxLargestAssetKB,
    },
    {
      key: 'a11y.warningCount',
      label: 'a11y warning 计数',
      actual: report.a11y.warningCount,
      limit: thresholds.a11y.maxWarningCount,
    },
  ];

  const failed = checks.filter((item) => item.actual > item.limit);

  const lines = [
    '# 非功能阈值检查报告',
    '',
    `- 检查时间：${new Date().toISOString()}`,
    `- 报告来源：\`${path.relative(root, latestReportPath)}\``,
    `- 阈值来源：\`${path.relative(root, thresholdPath)}\``,
    '',
    '| 检查项 | 实际值 | 阈值 | 结果 |',
    '| --- | ---: | ---: | --- |',
    ...checks.map((item) => {
      const isWarning = item.key === 'a11y.warningCount';
      const actual = isWarning ? String(item.actual) : formatKB(item.actual);
      const limit = isWarning ? String(item.limit) : formatKB(item.limit);
      const status = item.actual > item.limit ? 'FAIL' : 'PASS';
      return `| ${item.label} | ${actual} | ${limit} | ${status} |`;
    }),
    '',
    report.bundle.largestAsset
      ? `- 当前最大资源：\`${report.bundle.largestAsset.file}\` (${formatKB(report.bundle.largestAsset.kb)})`
      : '- 当前最大资源：N/A',
    '',
  ];

  fs.writeFileSync(checkMdPath, `${lines.join('\n')}\n`, 'utf-8');

  if (failed.length > 0) {
    console.error('Non-functional check failed:\n');
    failed.forEach((item) => {
      const isWarning = item.key === 'a11y.warningCount';
      const actual = isWarning ? String(item.actual) : formatKB(item.actual);
      const limit = isWarning ? String(item.limit) : formatKB(item.limit);
      console.error(`- ${item.label}: actual=${actual}, limit=${limit}`);
    });
    console.error(`\nDetailed report: ${checkMdPath}`);
    process.exit(2);
  }

  console.log(`Non-functional check passed.\nDetailed report: ${checkMdPath}`);
}

main();
