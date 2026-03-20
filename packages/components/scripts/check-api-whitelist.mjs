#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const cwd = process.cwd();
const whitelistPath = path.join(cwd, 'etc', 'api-compat-whitelist.json');

function fail(message) {
  console.error(`[api-whitelist] ${message}`);
  process.exit(1);
}

if (!fs.existsSync(whitelistPath)) {
  fail(`Whitelist file is missing: ${whitelistPath}`);
}

const content = fs.readFileSync(whitelistPath, 'utf8');
let parsed;
try {
  parsed = JSON.parse(content);
} catch (error) {
  fail(`Invalid JSON in whitelist: ${error.message}`);
}

if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.entries)) {
  fail('Whitelist must be an object with `entries` array.');
}

const now = new Date();
const issues = [];

parsed.entries.forEach((entry, index) => {
  const prefix = `entries[${index}]`;
  if (!entry || typeof entry !== 'object') {
    issues.push(`${prefix} must be an object.`);
    return;
  }

  const requiredFields = ['id', 'reason', 'owner', 'pr', 'milestone', 'expiresAt'];
  for (const field of requiredFields) {
    if (!entry[field] || typeof entry[field] !== 'string') {
      issues.push(`${prefix}.${field} is required and must be a non-empty string.`);
    }
  }

  if (typeof entry.expiresAt === 'string') {
    const expiresAt = new Date(entry.expiresAt);
    if (Number.isNaN(expiresAt.getTime())) {
      issues.push(`${prefix}.expiresAt must be a valid date string.`);
    } else if (expiresAt < now) {
      issues.push(`${prefix}.expiresAt is expired (${entry.expiresAt}).`);
    }
  }
});

if (issues.length > 0) {
  fail(`Found ${issues.length} issue(s):\n- ${issues.join('\n- ')}`);
}

console.log(`[api-whitelist] OK (${parsed.entries.length} active entries)`);
