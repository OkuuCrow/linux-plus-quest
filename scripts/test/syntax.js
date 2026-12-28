#!/usr/bin/env node
// Builds the app, checks the main script parses, and looks for duplicate top-level names
// (a duplicate function silently replaces the first one; a duplicate const breaks the whole app).
const C = require('./common');
const { fail, done } = C;
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
execFileSync(process.execPath, [path.join(C.ROOT, 'scripts', 'build.js')], { stdio: 'ignore' });
for (const which of ['web', 'desktop']) {
  const html = C.builtHtml(which);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).sort((a, b) => b.length - a.length);
  const tmp = path.join(os.tmpdir(), `lpq-${which}.js`); fs.writeFileSync(tmp, scripts[0]);
  try { execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); } catch (e) { fail(`${which} build does not parse:\n${String(e.stderr).slice(0, 800)}`); }
}
// duplicate top-level function names, file by file (duplicate const/let are already a parse error above)
const ALLOWED = new Set(['ctxOf']); // deliberate override, documented in 66_plus.js
const seen = new Map();
for (const f of C.JS_ORDER) {
  const s = C.src(f);
  for (const m of s.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/gm)) {
    const n = m[1];
    if (seen.has(n) && !ALLOWED.has(n)) fail(`top-level name "${n}" is defined in ${seen.get(n)} and ${f}`);
    else seen.set(n, f);
  }
}
console.log(`  ${seen.size} top-level names checked`);
done('syntax');
