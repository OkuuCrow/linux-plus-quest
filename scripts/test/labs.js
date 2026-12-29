#!/usr/bin/env node
// Every lab: each step must not pass before its model answer, must not pass after a wrong command,
// and must pass after the model answer. Set V=<labid> to print one lab's transcript.
const C = require('./common');
const { fail, done } = C;
const X = C.loadContext(C.ENGINE_FILES, ['LABS', 'newSys', 'runLine', 'famDef']);
let n = 0;
const ALL = X.LABS.flatMap(L => L.fam ? [Object.assign(X.famDef(L, 'rhel'), { id: L.id + '@rhel' }), Object.assign(X.famDef(L, 'debian'), { id: L.id + '@debian' })] : [L]);
for (const L of ALL) {
  const s = X.newSys(L.setup);
  L.steps.forEach((st, i) => {
    if (st.ok(s)) return fail(`${L.id} step ${i + 1} already passes before the answer`);
    X.runLine(s, 'echo wrong-answer');
    if (st.ok(s)) return fail(`${L.id} step ${i + 1} passes after a wrong command`);
    const out = st.ans.split('\n').map(l => X.runLine(s, l)).join('');
    if (process.env.V === L.id || process.env.V === L.id.split('@')[0]) console.log('$ ' + st.ans + '\n' + out);
    if (!st.ok(s)) fail(`${L.id} step ${i + 1} FAILS with its model answer: ${st.ans}\n${out}`);
  });
  n++;
}
console.log(`  ${n} labs checked`);
done('labs');
