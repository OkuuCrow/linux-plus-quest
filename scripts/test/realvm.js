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
  const gr = (out.match(/^GRADED (.*)$/m) || [])[1] || '', wb = (out.match(/^WORKBENCH (.*)$/m) || [])[1] || '';
  if (!/^\[true,true\]/.test(gr)) fail('the graded fstab lab did not pass through the app: ' + gr);
  if (!/^\[true,true,true\]/.test(wb)) fail('the workbench did not pass the getopts model answer through the app: ' + wb);
  const rh = (out.match(/^RHCSA (.*)$/m) || [])[1] || ''; if (!/"n1":true,"first":true,"n":15/.test(rh)) fail('RHCSA exam node1 did not grade through the app: ' + rh);
  if (!/REMOUNT true/.test(out)) fail('the terminal was lost after leaving and returning to the view'); console.log('  ' + st.split('|')[0] + ' ' + (out.match(/after (\d+s)/) || [])[1] + ', commands ran in the guest'); }
out.split('\n').filter(l => /^CONSOLE/.test(l)).forEach(l => fail(l));
done('realvm');
