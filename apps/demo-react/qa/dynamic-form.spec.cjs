const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test.setTimeout(120000);

test('dynamic-form demo qa report only', async ({ page }) => {
  const repoRoot = path.resolve(__dirname, '../../..');
  const reportDir = path.join(repoRoot, '.gstack/qa-reports');
  const shotDir = path.join(reportDir, 'screenshots');
  fs.mkdirSync(shotDir, { recursive: true });

  const baseUrl = process.env.QA_BASE_URL || 'http://localhost:5174';
  const targetUrl = `${baseUrl}/dynamic-form-lab`;

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => consoleErrors.push(String(err)));

  const checks = [];
  const issues = [];

  await page.goto(targetUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const initialShotName = `dynamic-form-initial-${stamp}.png`;
  const filledShotName = `dynamic-form-filled-${stamp}.png`;
  const validateShotName = `dynamic-form-validate-${stamp}.png`;

  await page.screenshot({ path: path.join(shotDir, initialShotName), fullPage: true });

  const rowBefore = await page.locator('[data-testid^="dynamic-form-lab--row-"]').count();
  await page.getByRole('button', { name: 'ref 新增默认行' }).click();
  await page.waitForTimeout(300);
  const rowAfter = await page.locator('[data-testid^="dynamic-form-lab--row-"]').count();
  checks.push({ name: 'add-row', pass: rowAfter === rowBefore + 1, detail: `${rowBefore}->${rowAfter}` });

  await page.getByRole('button', { name: 'ref 填充高复杂样例' }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(shotDir, filledShotName), fullPage: true });

  const advancedVisible = await page
    .getByPlaceholder('仅高级模式显示：可填写编排策略、风控阈值等')
    .first()
    .isVisible()
    .catch(() => false);
  checks.push({ name: 'advanced-field-visible', pass: advancedVisible, detail: String(advancedVisible) });

  const submitButton = page.locator('[data-testid="dynamic-form-lab-submit-button--button"]').first();
  const submitVisible = await submitButton.isVisible().catch(() => false);
  checks.push({ name: 'submit-button-visible', pass: submitVisible, detail: String(submitVisible) });
  if (submitVisible) {
    await submitButton.click();
    await page.waitForTimeout(800);
  }

  const summaryVisible = await page.locator('text=业务结果摘要').first().isVisible().catch(() => false);
  checks.push({ name: 'summary-visible-after-submit', pass: summaryVisible, detail: String(summaryVisible) });

  const readonlyVisible = await page.locator('text=只读态回放').first().isVisible().catch(() => false);
  checks.push({ name: 'readonly-section-visible', pass: readonlyVisible, detail: String(readonlyVisible) });

  await page.getByRole('button', { name: 'ref 触发校验' }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(shotDir, validateShotName), fullPage: true });

  const bodyText = await page.locator('body').innerText();
  const hasGarbled = ['鏄', '鍚', '浠', '璇', '���'].some((token) => bodyText.includes(token));
  checks.push({ name: 'garbled-text-check', pass: !hasGarbled, detail: hasGarbled ? 'detected' : 'clean' });

  if (hasGarbled) {
    issues.push({
      id: 'ISSUE-001',
      severity: 'high',
      category: 'content',
      title: 'garbled-text-detected-on-page',
      repro: ['进入 /dynamic-form-lab 页面', '观察按钮和提示文案'],
      evidence: `screenshots/${initialShotName}`,
    });
  }

  const columnWarning = consoleErrors.find((line) => line.includes('Descriptions') && line.includes('span'));
  if (columnWarning) {
    issues.push({
      id: 'ISSUE-002',
      severity: 'medium',
      category: 'console',
      title: 'descriptions-span-warning',
      repro: ['进入 /dynamic-form-lab 页面并提交一次', '查看控制台输出'],
      evidence: columnWarning,
    });
  }

  checks
    .filter((item) => !item.pass)
    .forEach((item, index) => {
      issues.push({
        id: `ISSUE-CHK-${index + 1}`,
        severity: 'medium',
        category: 'functional',
        title: `check-failed: ${item.name}`,
        repro: ['进入 /dynamic-form-lab 页面', '执行对应操作'],
        evidence: item.detail,
      });
    });

  const healthScore = Math.max(0, 100 - issues.length * 8 - (columnWarning ? 6 : 0));

  const report = {
    checkedAt: new Date().toISOString(),
    url: targetUrl,
    checks,
    consoleErrors,
    issues,
    healthScore,
    screenshots: [
      `screenshots/${initialShotName}`,
      `screenshots/${filledShotName}`,
      `screenshots/${validateShotName}`,
    ],
  };

  const jsonPath = path.join(reportDir, `dynamic-form-qa-${stamp}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf8');

  const mdPath = path.join(reportDir, `dynamic-form-qa-${stamp}.md`);
  const md = [
    '# DynamicForm Demo QA Report',
    '',
    `- Checked At: ${report.checkedAt}`,
    `- URL: ${targetUrl}`,
    `- Health Score: ${healthScore}/100`,
    '',
    '## Checks',
    ...checks.map((item) => `- [${item.pass ? 'x' : ' '}] ${item.name} (${item.detail})`),
    '',
    '## Issues',
    ...(issues.length
      ? issues.map((issue) => `- ${issue.id} | ${issue.severity} | ${issue.title}`)
      : ['- 无问题']),
    '',
    '## Console',
    ...(consoleErrors.length ? consoleErrors.map((line) => `- ${line}`) : ['- 无 console error/warning']),
    '',
    '## Screenshots',
    ...report.screenshots.map((file) => `- ${file}`),
    '',
    '## Raw',
    `- ${path.basename(jsonPath)}`,
  ].join('\n');
  fs.writeFileSync(mdPath, md, 'utf8');

  console.log(`QA report generated: ${mdPath}`);
});
