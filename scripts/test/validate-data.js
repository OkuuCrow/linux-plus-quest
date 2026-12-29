#!/usr/bin/env node
// Checks every lesson, question, deep dive, drill, hands-on task and exam form for mistakes
// that would show up as wrong or broken content in the app.
const C = require('./common');
const { fail, done } = C;
const X = C.loadContext(C.DATA_FILES, ['LESSONS', 'QS', 'DEEP', 'OBJ', 'WHY_BASE', 'WHY_WILDS', 'PBQS', 'OUTDRILLS', 'EXAM_FORMS', 'TICKETS', 'RH_QS', 'RH_LESSONS', 'CASES', 'VMLABS', 'WBENCH'], C.objResolver());
const { LESSONS, QS, DEEP, OBJ } = X;
const objIds = new Set(OBJ.map(o => o[0]));
const lessonIds = new Set();
const ctx = C.loadContext(C.DATA_FILES, ['qObj', 'lObj'], C.objResolver());
const { qObj, lObj } = ctx;

/* lessons */
for (const l of LESSONS) {
  if (lessonIds.has(l.id)) fail('duplicate lesson id ' + l.id);
  lessonIds.add(l.id);
  for (const f of ['id', 'd', 't', 'what', 'pts', 'cmds', 'why', 'trap']) if (l[f] === undefined || l[f] === '') fail(`lesson ${l.id} has no ${f}`);
  if (l.o && !objIds.has(l.o)) fail(`lesson ${l.id} has unknown objective ${l.o}`);
}
/* deep dives */
const rhIds = new Set((X.RH_LESSONS || []).map(l => l.id));
for (const [id, D] of Object.entries(DEEP)) {
  if (!lessonIds.has(id) && !rhIds.has(id)) fail('deep dive for missing lesson ' + id);
  if (D.o && !objIds.has(D.o)) fail(`deep dive ${id} has unknown objective ${D.o}`);
  for (const f of ['how', 'ex', 'tbl', 'traps', 'real', 'check']) if (!D[f]) fail(`deep dive ${id} is missing ${f}`);
  if (D.ex && (!D.ex.t || !Array.isArray(D.ex.s) || D.ex.s.length < 3)) fail(`deep dive ${id}: worked example needs a title and at least 3 steps`);
  if (D.tbl) for (const r of D.tbl.r) if (r.length !== D.tbl.h.length) fail(`deep dive ${id}: table row width ${r.length} != header ${D.tbl.h.length}: ${r[0]}`);
  if (D.check && D.check.length < 3) fail(`deep dive ${id}: fewer than 3 check cards`);
}
for (const l of LESSONS) if (!DEEP[l.id]) fail('lesson without a deep dive: ' + l.id);
for (const id of rhIds) if (!DEEP[id]) fail('RHCSA lesson without a deep dive: ' + id);

/* questions */
const checkQ = (q, where) => {
  if (!Array.isArray(q.o) || q.o.length !== 4) fail(`${where}: needs exactly 4 options: ${q.q}`);
  else if (new Set(q.o).size !== 4) fail(`${where}: duplicate options: ${q.q}`);
  if (typeof q.a !== 'number' || q.a < 0 || q.a > 3) fail(`${where}: bad answer index: ${q.q}`);
  if (!q.e) fail(`${where}: no explanation: ${q.q}`);
  if (q.l && !lessonIds.has(q.l)) fail(`${where}: links to missing lesson ${q.l}: ${q.q}`);
  if (q.ob && !objIds.has(q.ob)) fail(`${where}: unknown objective ${q.ob}: ${q.q}`);
  if (q.w) {
    if (q.w.length !== q.o.length) fail(`${where}: why-notes length ${q.w.length} != options: ${q.q}`);
    if (q.w[q.a] !== null) fail(`${where}: why-note at the correct answer should be null: ${q.q}`);
    q.w.forEach((w, i) => { if (i !== q.a && !w) fail(`${where}: empty why-note ${i}: ${q.q}`); });
  }
};
const seen = new Set();
for (const q of QS) { if (seen.has(q.q)) fail('duplicate question text: ' + q.q); seen.add(q.q); checkQ(q, 'question'); }
for (const q of QS) if (q.d <= 6 && !q.w) fail('exam or Wilds question without why-notes: ' + q.q);

/* prefix-matched why-notes must hit exactly one question */
const prefixCheck = (arr, name, pool) => { if (!arr) return; for (const w of arr) { const n = pool.filter(q => q.q.startsWith(w[0])).length; if (n !== 1) fail(`${name} entry "${w[0]}" matches ${n} questions`); } };
prefixCheck(X.WHY_BASE, 'WHY_BASE', QS.filter(q => q.d <= 5 && !q.ob));
prefixCheck(X.WHY_WILDS, 'WHY_WILDS', QS.filter(q => q.d === 6 && !(q.l && /^(quadlet|restic|immutable|fwupd|homedns|caddy|promgraf|svcsandbox|syncthing|meshvpn|power|pipewire|cups|seckeys|makefiles|githooks|ebpf|efiboot|thirdrepos|distrobox)$/.test(q.l))));

/* objective coverage */
for (const [o] of OBJ) {
  const nq = QS.filter(q => q.d >= 1 && q.d <= 5 && qObj(q) === o).length;
  const nl = LESSONS.filter(l => l.d <= 5 && lObj(l) === o).length;
  if (nq < 7) fail(`objective ${o} has only ${nq} questions (need 7)`);
  if (nl < 1) fail(`objective ${o} has no lesson`);
}

/* output drills */
if (X.OUTDRILLS) {
  const ids = new Set();
  for (const d of X.OUTDRILLS) {
    if (ids.has(d.id)) fail('duplicate drill id ' + d.id); ids.add(d.id);
    if (!objIds.has(d.ob)) fail(`drill ${d.id}: unknown objective ${d.ob}`);
    if (!d.cmd || !d.out) fail(`drill ${d.id}: needs cmd and out`);
    checkQ(d, 'drill ' + d.id);
    if (!d.w) fail(`drill ${d.id}: needs why-notes`);
    const lines = String(d.out).split('\n');
    if (d.ev) for (const i of [].concat(d.ev)) if (i < 0 || i >= lines.length) fail(`drill ${d.id}: evidence line ${i} is outside the output (${lines.length} lines)`);
    if (lines.some(l => l.length > 140) && !d.wrap) fail(`drill ${d.id}: an output line is over 140 characters and the drill is not marked wrap`);
  }
  const per = {}; for (const d of X.OUTDRILLS) per[d.ob] = (per[d.ob] || 0) + 1;
  for (const [o] of OBJ) if ((per[o] || 0) < 2) fail(`objective ${o} has ${per[o] || 0} output drills (need 2)`);
}

/* hands-on tasks */
if (X.PBQS) {
  const ids = new Set(), kinds = { order: 1, match: 1, fill: 1, multi: 1, fix: 1, build: 1, pair: 1 };
  for (const t of X.PBQS) {
    if (ids.has(t.id)) fail('duplicate PBQ id ' + t.id); ids.add(t.id);
    if (!t.parts || !t.parts.length) fail(`PBQ ${t.id} has no parts`);
    for (const p of t.parts || []) {
      if (!kinds[p.k]) fail(`PBQ ${t.id}: unknown part type ${p.k}`);
      if (!p.e) fail(`PBQ ${t.id}: a ${p.k} part has no explanation`);
      if (p.k === 'order' && (!p.s || p.s.length < 3)) fail(`PBQ ${t.id}: order part needs 3+ steps`);
      if ((p.k === 'match' || p.k === 'pair') && (!p.pairs || p.pairs.length < 3)) fail(`PBQ ${t.id}: ${p.k} part needs 3+ pairs`);
      if (p.k === 'fill') { const n = (p.code.match(/\{\d\}/g) || []).length; if (n !== p.a.length) fail(`PBQ ${t.id}: fill has ${n} blanks but ${p.a.length} answers`); }
      if (p.k === 'multi' && (!p.a.length || p.a.some(i => i >= p.o.length))) fail(`PBQ ${t.id}: multi answers out of range`);
      if (p.k === 'fix') { const L = p.file.split('\n'); for (const f of p.fix) { if (f.line >= L.length) { fail(`PBQ ${t.id}: fix line ${f.line} out of range`); continue; }
        if (f.del && !f.ok.some(r => r === '' || r === '\\s*')) fail(`PBQ ${t.id}: line ${f.line + 1} is marked for deletion but an empty line would not pass`);
        const res = f.ok.map(r => { try { return new RegExp('^\\s*(?:' + r + ')\\s*$'); } catch (e) { fail(`PBQ ${t.id}: bad pattern ${r}`); return /^$/; } });
        if (res.some(r => r.test(L[f.line]))) fail(`PBQ ${t.id}: line ${f.line + 1} already matches its fix pattern`);
        if (!f.del && !res.some(r => r.test(f.show))) fail(`PBQ ${t.id}: the shown answer for line ${f.line + 1} does not match its own pattern`); } }
      if (p.k === 'build') { for (const f of p.fields) if (!f.opts.includes(f.right)) fail(`PBQ ${t.id}: build field ${f.n} right answer not in options`); const n = (p.tpl.match(/\{\d\}/g) || []).length; if (n !== p.fields.length) fail(`PBQ ${t.id}: build template has ${n} gaps for ${p.fields.length} fields`); }
    }
  }
  const byD = {}; for (const t of X.PBQS) byD[t.d] = (byD[t.d] || 0) + 1;
  if (X.PBQS.length >= 40) for (const d of [1, 2, 3, 4, 5]) if ((byD[d] || 0) < 5) fail(`region ${d} has only ${byD[d] || 0} hands-on tasks`);
}

/* exam forms */
if (X.EXAM_FORMS) {
  const all = new Map();
  for (const [name, F] of Object.entries(X.EXAM_FORMS)) {
    const items = F.items;
    if (new Set(items).size !== items.length) fail(`form ${name} repeats an item`);
    for (const id of items) { if (all.has(id)) fail(`item ${id} is in forms ${all.get(id)} and ${name}`); all.set(id, name); }
    const qByText = new Map(QS.map(q => [q.q, q])), per = {};
    for (const id of items) { const q = qByText.get(id); if (!q) { fail(`form ${name}: item not found: ${id.slice(0, 60)}`); continue; } if (!(q.d >= 1 && q.d <= 5)) fail(`form ${name}: item is not an exam-domain question`); per[q.d] = (per[q.d] || 0) + 1; }
    if (items.length !== 87) fail(`form ${name} has ${items.length} multiple-choice items, expected 87`);
    for (const d of [1, 2, 3, 4, 5]) { const want = 87 * X.QS.length && Math.round(87 * ({ 1: 23, 2: 20, 3: 18, 4: 17, 5: 22 })[d] / 100); if (Math.abs((per[d] || 0) - want) > 1) fail(`form ${name}: domain ${d} has ${per[d] || 0} items, expected about ${want}`); }
    if (!F.pbq || F.pbq.length !== 3) fail(`form ${name} needs 3 hands-on tasks`);
    for (const id of F.pbq || []) { if (!X.PBQS.find(t => t.id === id)) fail(`form ${name}: unknown hands-on task ${id}`); if (all.has('pbq:' + id)) fail(`hands-on task ${id} is in two forms`); all.set('pbq:' + id, name); }
  }
}
console.log(`  ${LESSONS.length} lessons, ${Object.keys(DEEP).length} deep dives, ${QS.length} questions` + (X.OUTDRILLS ? `, ${X.OUTDRILLS.length} drills` : '') + (X.PBQS ? `, ${X.PBQS.length} hands-on tasks` : ''));
// 8.0 log detective cases
for (const c of (X.CASES || [])) {
  if (!c.id || !c.t || !c.brief || !c.logs || !c.timeline || c.timeline.length < 3) fail(`case ${c.id}: incomplete`);
  const [f, l] = c.proof || []; if (!c.logs[f]) fail(`case ${c.id}: proof names a missing log`); else { const n = c.logs[f].split('\n').length; for (const x of [].concat(l)) if (!(x >= 0 && x < n)) fail(`case ${c.id}: proof line out of range`); }
  for (const k of ['cause', 'fix']) { const Q = c[k]; if (!Q || Q.o.length !== 4 || new Set(Q.o).size !== 4 || !Q.e) fail(`case ${c.id}: ${k} question is incomplete`); if (Q.w && (Q.w.length !== 4 || Q.w[0] !== null)) fail(`case ${c.id}: ${k} notes wrong`); }
}
done('validate-data');
