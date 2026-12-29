#!/usr/bin/env node
// npm test: runs every check in order and stops at the first failure.
// --fast skips the Electron crawler.
const { spawnSync } = require('child_process'), path = require('path');
const fast = process.argv.includes('--fast');
const tests = ['syntax', 'validate-data', 'labs', 'tickets', 'pbq', 'examday', 'features', 'native', 'packs', 'i18n', 'rhcsa', 'retro', 'smoke', ...(fast ? [] : ['vmlabs', 'crawl', 'realvm', 'pwa'])];
for (const t of tests) {
  const r = spawnSync(process.execPath, [path.join(__dirname, t + '.js')], { stdio: 'inherit' });
  if (r.status !== 0) { console.log(`\nnpm test stopped: ${t} failed`); process.exit(1); }
}
console.log(`\nAll ${tests.length} checks passed.`);
