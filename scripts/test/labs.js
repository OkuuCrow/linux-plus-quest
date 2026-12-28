#!/usr/bin/env node
// Every lab: each step must not pass before its model answer, must not pass after a wrong command,
// and must pass after the model answer. Set V=<labid> to print one lab's transcript.
const C = require('./common');
const { fail, done } = C;
const X = C.loadContext(C.ENGINE_FILES, ['LABS', 'newSys', 'runLine']);
let n = 0;
for (const L of X.LABS) {
  const s = X.newSys(L.setup);
  L.steps.forEach((st, i) => {
    if (st.ok(s)) return fail(`${L.id} step ${i + 1} already passes before the answer`);
    X.runLine(s, 'echo wrong-answer');
    if (st.ok(s)) return fail(`${L.id} step ${i + 1} passes after a wrong command`);
    const out = X.runLine(s, st.ans);
    if (process.env.V === L.id) console.log('$ ' + st.ans + '\n' + out);
    if (!st.ok(s)) fail(`${L.id} step ${i + 1} FAILS with its model answer: ${st.ans}\n${out}`);
  });
  n++;
}
console.log(`  ${n} labs checked`);
done('labs');
