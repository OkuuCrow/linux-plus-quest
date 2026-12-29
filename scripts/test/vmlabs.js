#!/usr/bin/env node
// Plays every graded Real Linux lab in a real booted VM: after setup at least one task must fail,
// and after the model answer every task must pass. Also checks the data shape. Skipped without VM files.
const C = require('./common'), { fail, done } = C, vm = require('./vm-node');
const X = C.loadContext(C.DATA_FILES, ['VMLABS', 'WBENCH', 'wbScript', 'wbJudge', 'RHX_N1']);
const ids = new Set();
for (const L of X.VMLABS) { if (ids.has(L.id)) fail('duplicate vm lab ' + L.id); ids.add(L.id);
  for (const k of ['t', 'd', 'story', 'setup', 'solve', 'learned']) if (!L[k]) fail(`${L.id}: missing ${k}`);
  if (!L.tasks || !L.tasks.length) fail(`${L.id}: no tasks`); for (const t of L.tasks || []) if (!t.t || !t.h || !t.check) fail(`${L.id}: incomplete task`); }
if (!vm.available()) { console.log('  SKIP running: no VM files (npm run vm)'); done('vmlabs'); }
(async () => {
  const V = await vm.boot(); const t0 = Date.now();
  const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
  for (const L of X.VMLABS) { if (only && !only.includes(L.id)) continue;
    const s = await V.run(L.setup); if (s.rc && s.rc !== 0 && process.env.V) console.log(L.id, 'setup rc', s.rc, s.out);
    const before = []; for (const t of L.tasks) before.push((await V.run(t.check)).rc === 0);
    if (before.every(Boolean)) fail(`${L.id}: every task already passes after setup`);
    const sv = await V.run(L.solve); if (process.env.V) console.log(L.id, 'solve:', sv.rc, sv.out.slice(0, 200));
    for (const [i, t] of L.tasks.entries()) { const r = await V.run(t.check); if (r.rc !== 0) fail(`${L.id} task ${i + 1} fails after the model answer: ${r.out.slice(0, 200)}`); }
  }
  for (const W of (X.WBENCH || [])) { if (only && !only.includes(W.id)) continue;
    const good = X.wbJudge(W, (await V.run(X.wbScript(W, W.solve))).out), bad = good.map((r, i) => r.ok ? null : `test ${i + 1} (${r.why}: ${JSON.stringify(r.out.slice(0, 80))} ${r.err.slice(0, 80)})`).filter(Boolean);
    if (bad.length) fail(`workbench ${W.id}: the model answer fails ${bad.join('; ')}`);
    const st = X.wbJudge(W, (await V.run(X.wbScript(W, W.starter || '#!/bin/bash\n'))).out);
    if (st.every(r => r.ok)) fail(`workbench ${W.id}: the starter already passes every test`);
    for (const k of ['t', 'task', 'solve', 'tests']) if (!W[k]) fail(`workbench ${W.id}: missing ${k}`); }
  for (const T of (X.RHX_N1 || [])) { if (only && !only.includes(T.id)) continue;
    await V.run(T.pre); if ((await V.run(T.check)).rc === 0) fail(`RHCSA ${T.id}: passes before any work`);
    await V.run(T.solve); const r = await V.run(T.check); if (r.rc !== 0) fail(`RHCSA ${T.id}: fails after the model answer ${r.out.slice(0, 200)}`); }
  console.log(`  ${X.VMLABS.length} graded labs and ${(X.WBENCH || []).length} workbench challenges and ${(X.RHX_N1 || []).length} RHCSA node1 tasks played in a real VM (${Math.round((Date.now() - t0) / 1000)}s)`);
  V.destroy(); done('vmlabs');
})().catch(e => { fail(e.message); done('vmlabs'); });
