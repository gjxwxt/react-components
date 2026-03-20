#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const srcRoot = path.join(projectRoot, 'src');
const todoPattern = /MIGRATION_TODO\[(.+?)\]\[(P0|P1|P2)\]\[(BLOCKER|WARN)\]:\s+(.+)/;
const allowedCategories = new Set([
  'slot',
  'directive',
  'side-effect',
  'compatibility',
  'a11y',
  'style-scope',
  'layering',
  'scroll-lock',
  'state-model',
]);

function walk(dir, result = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(filePath, result);
      continue;
    }
    if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
      result.push(filePath);
    }
  }
  return result;
}

const files = walk(srcRoot);
const issues = [];
let todoCount = 0;

for (const filePath of files) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, index) => {
    if (!line.includes('MIGRATION_TODO[')) return;

    todoCount += 1;
    const match = line.match(todoPattern);
    if (!match) {
      issues.push(`${path.relative(projectRoot, filePath)}:${index + 1} invalid TODO format`);
      return;
    }

    const [, category] = match;
    if (!allowedCategories.has(category)) {
      issues.push(
        `${path.relative(projectRoot, filePath)}:${index + 1} unknown category "${category}"`,
      );
    }
  });
}

if (issues.length > 0) {
  console.error(`[migration-todo] found ${issues.length} issue(s):`);
  issues.forEach((issue) => console.error(`- ${issue}`));
  process.exit(1);
}

console.log(`[migration-todo] OK, scanned ${files.length} files, found ${todoCount} TODO annotations.`);
