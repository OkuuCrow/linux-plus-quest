#!/usr/bin/env node
// The RHCSA track: data shape, every node2 exam task on the simulator (fails before, passes after the model
// answer), and a full exam attempt in the built app (node2 only, since there is no VM here).
const C = require('./common');
const { fail, done } = C;
const X = C.loadContext(C.ENGINE_FILES.concat(C.JS_ORDER.filter(f => /^(19v|19w|19z_)/.test(f) || f === '68a_six_data.js').filter(f => !C.ENGINE_FILES.includes(f))), ['RHX_N2', 'RHX_N1', 'rhxSys', 'runLine', 'RH_TRACK', 'RH_QS', 'RH_LESSONS', 'RH_OBJ', 'LABS', 'VMLABS']);
const ids = new Set();
for (const t of [...X.RHX_N2, ...X.RHX_N1]) { if (ids.has(t.id)) fail('duplicate task ' + t.id); ids.add(t.id);
  for (const k of ['t', 'how', 'check']) if (!t[k]) fail(`${t.id}: missing ${k}`); if (!(t.g >= 1 && t.g <= 10)) fail(`${t.id}: objective group ${t.g}`);
  if (t.id.startsWith('n1') && !t.solve) fail(`${t.id}: node1 tasks need a runnable solve`); }
if (X.RH_OBJ.length !== 10) fail('RH_OBJ should have the 10 RHCSA objective groups');
for (const c of X.RH_TRACK) { for (const id of c.ls) if (!X.RH_LESSONS.find(l => l.id === id)) fail(`track ${c.g}: lesson ${id} missing`);
  for (const id of c.labs) if (!X.LABS.find(l => l.id === id)) fail(`track ${c.g}: lab ${id} missing`);
  for (const id of c.vml || []) if (!X.VMLABS.find(l => l.id === id)) fail(`track ${c.g}: Real Linux lab ${id} missing`);
  const n = X.RH_QS.filter(q => q.g === c.g).length; if (n < 5) fail(`objective ${c.g} has only ${n} questions`); }
for (const l of X.RH_LESSONS) { if (!X.RH_TRACK.some(c => c.ls.includes(l.id))) fail(`lesson ${l.id} is not in the track`); if (!l.pts || l.pts.length < 4 || !l.cmds || !l.cmds.length) fail(`lesson ${l.id} is thin`); }
const qs = new Set(); for (const q of X.RH_QS) { if (qs.has(q.q)) fail('duplicate RHCSA question: ' + q.q); qs.add(q.q); if (!q.e || q.o.length !== 4 || new Set(q.o).size !== 4) fail('bad RHCSA question: ' + q.q); }
let n2 = 0;
for (const t of X.RHX_N2) { const s = X.rhxSys(); if (t.pre) t.pre(s); if (t.check(s)) fail(`${t.id}: passes before any work`);
  for (const l of (t.solve || t.how).split('\n')) if (l.trim() && !l.startsWith('  ')) X.runLine(s, l);
  if (!t.check(s)) fail(`${t.id}: fails after the model answer`); else n2++; }
console.log(`  ${X.RH_LESSONS.length} lessons, ${X.RH_QS.length} questions over ${X.RH_OBJ.length} objectives; ${n2}/${X.RHX_N2.length} node2 tasks pass on the simulator`);
// the exam in the app
const { JSDOM } = C.req('jsdom');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const errs = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://lpq.test/', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    w.HTMLCanvasElement.prototype.getContext = () => null; w.addEventListener('error', e => errs.push(e.message)); } });
const w = dom.window, $ = s => w.document.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, ms));
setTimeout(async () => {
  try {
    w.eval("go('rhcsa')"); if (!$('[data-go=rhexam]')) fail('track has no practice exam button');
    if (w.document.querySelectorAll('.rhch').length !== 10) fail('track does not show 10 objective groups');
    w.eval("go('rhexam')"); $('#rhxn1').checked = false; $('[data-act=px-rhxgo]').click(); await wait(50);
    if (!w.eval('RHX.on')) fail('exam did not start'); if (w.eval('RHX.t2.length') !== 12 || w.eval('RHX.t1.length') !== 0) fail('node2-only exam should have 12 tasks');
    if (!$('#cmd') || !$('#rhxclock')) fail('no node2 terminal or clock');
    // solve the first task through the terminal
    const t0 = w.eval('RHX.t2[0]'); const lines = w.eval('(RHX.t2[0].solve||RHX.t2[0].how)').split('\n').filter(l => l.trim() && !l.startsWith('  '));
    for (const l of lines) { const c = $('#cmd'); c.value = l; c.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }
    if (!/root@/.test($('#term').textContent) && !/#/.test($('#term').textContent)) fail('terminal shows no commands');
    $('[data-act=px-rhxgrade]').click(); $('[data-act=px-rhxyes]').click(); await wait(50);
    const res = w.eval('RHX.res'); if (!res) fail('no result after grading');
    else { if (!res.res[0].ok) fail(`task ${t0.id} solved in the terminal was marked wrong`); if (res.rec.ok < 1 || res.rec.score !== Math.round(300 * res.rec.ok / res.rec.n)) fail('score is wrong');
      if (!/\/ 300/.test($('#app').textContent)) fail('result page missing the score'); if (!w.eval('(S6().rhxHist||[]).length')) fail('attempt not saved'); }
    console.log(`  exam attempt: ${res && res.rec.ok}/${res && res.rec.n} after solving one task in the terminal`);
  } catch (e) { fail(e.message); }
  errs.forEach(e => fail(e)); w.close(); done('rhcsa');
}, 600);
