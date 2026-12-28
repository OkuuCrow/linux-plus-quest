#!/usr/bin/env node
// Every helpdesk ticket must fail before its model answer and pass after it.
// Also checks that the RHCSA track and campaign only point at labs that exist.
const C = require('./common');
const { fail, done } = C;
const files = [...C.ENGINE_FILES, '68a_six_data.js'];
const X = C.loadContext(files, ['LABS', 'TICKETS', 'RH_TRACK', 'CAMPAIGN', 'FLAGS', 'BUILDS', 'KITS', 'newSys', 'runLine']);
for (const t of X.TICKETS) {
  const s = X.newSys(t.setup);
  if (t.ok(s)) { fail(`ticket ${t.id} passes before the answer`); continue; }
  const out = X.runLine(s, t.ans);
  if (!t.ok(s)) fail(`ticket ${t.id} fails with its model answer\n${out}`);
}
const labIds = new Set(X.LABS.map(l => l.id));
for (const c of X.RH_TRACK) for (const id of c.labs) if (!labIds.has(id)) fail('RHCSA track points at missing lab ' + id);
for (const d of X.CAMPAIGN) for (const t of d.tasks) if (t.k === 'lab' && !labIds.has(t.id)) fail('campaign points at missing lab ' + t.id);
console.log(`  ${X.TICKETS.length} tickets, ${X.FLAGS.length} flag drills, ${X.BUILDS.length} command builds, ${X.KITS.length} kits`);
done('tickets');
