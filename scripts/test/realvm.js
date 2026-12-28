#!/usr/bin/env node
// Boots the Real Linux VM inside the desktop build and checks that a command runs in a real kernel.
// Skipped when the VM files have not been fetched (npm run vm).
const C = require('./common'), { fail, done } = C, path = require('path'), fs = require('fs');
if (!fs.existsSync(path.join(C.ROOT, 'desktop', 'app', 'vm', 'bzimage'))) { console.log('  SKIP: no VM files (run npm run vm)'); done('realvm (skipped)'); }
const out = require('./electron-run')(path.join(__dirname, 'realvm-app.js'), {}, 400);
if (out === null) done('realvm (skipped)');
const st = (out.match(/^STATE (.*)$/m) || [])[1] || '', term = (out.match(/^TERM (.*)$/m) || [])[1] || '';
if (!st.startsWith('run')) fail('the VM did not boot: ' + st + '\n' + out.slice(-800));
else { if (!/6\.\d+\.\d+/.test(term) || !/SUM=42/.test(term) || !/index\.html/.test(term)) fail('commands did not run in the VM: ' + term);
  if (!/REMOUNT true/.test(out)) fail('the terminal was lost after leaving and returning to the view'); console.log('  ' + st.split('|')[0] + ' ' + (out.match(/after (\d+s)/) || [])[1] + ', commands ran in the guest'); }
out.split('\n').filter(l => /^CONSOLE/.test(l)).forEach(l => fail(l));
done('realvm');
