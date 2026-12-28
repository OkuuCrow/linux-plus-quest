#!/usr/bin/env node
// Sits a full Exam day attempt in the built app: starts form A, answers through the navigator, flags and crosses out,
// closes the app mid-exam and checks it resumes at the same item with the same answers, then submits and checks the score.
const C = require('./common');
const { fail, done } = C;
const { JSDOM } = C.req('jsdom');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function boot(save) {
  const errs = [];
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://lpq.test/', pretendToBeVisual: true,
    beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
      if (save) w.localStorage.setItem('linuxplus-quest-v2', save); w.HTMLCanvasElement.prototype.getContext = () => null; w.addEventListener('error', e => errs.push(e.message)); } });
  await sleep(600); return { w: dom.window, errs };
}
const click = (w, sel) => { const b = w.document.querySelector(sel); if (!b) throw new Error('missing button ' + sel); b.click(); };
(async () => {
  let { w, errs } = await boot();
  try {
    w.eval("go('practice')"); click(w, '[data-act=px-e7-open]'); click(w, '[data-act=px-e7-start][data-f=A]');
    const n = w.eval('ex7().items.length'), kinds = w.eval("ex7().items.map(x=>x.t).join('')");
    if (n !== 90) fail(`form A has ${n} items, expected 90`);
    if (!/^p{3}q+$/.test(kinds)) fail('hands-on tasks should come first');
    // a hands-on answer: move one order step, if the first task starts with an order part
    click(w, '[data-act=px-e7-nav]'); click(w, '[data-act=px-e7-go][data-i="3"]');
    for (let i = 3; i < 60; i++) { w.eval(`(()=>{const it=ex7().items[ex7().i],q=ex7Q(it.k);it.pick=${i}%2?q.a:(q.a+1)%4})()`); click(w, `[data-act=px-e7-go][data-i="${i + 1}"]`); }
    click(w, '[data-act=px-e7-flag]'); click(w, '[data-act=px-e7-strike][data-k="1"]');
    const before = w.eval("JSON.stringify({i:ex7().i,picks:ex7().items.map(x=>x.pick),f:ex7().items[60].f,x:ex7().items[60].x})");
    click(w, '[data-act=px-e7-pause]');
    const save = w.localStorage.getItem('linuxplus-quest-v2'); w.close(); errs.forEach(e => fail('first session: ' + e));
    ({ w, errs } = await boot(save));
    w.eval("go('practice')"); click(w, '[data-act=px-e7-open]');
    const after = w.eval("JSON.stringify({i:ex7().i,picks:ex7().items.map(x=>x.pick),f:ex7().items[60].f,x:ex7().items[60].x})");
    if (before !== after) fail('the exam did not resume exactly where it was left');
    if (!w.document.getElementById('ex7t')) fail('no timer on the resumed exam');
    click(w, '[data-act=px-e7-review]');
    if (!/not answered/.test(w.document.body.textContent)) fail('review screen does not count unanswered items');
    click(w, '[data-act=px-e7-confirm]'); click(w, '[data-act=px-e7-submit]');
    const sc = w.eval('S6().ex7hist[0].scaled'), raw = w.eval('S6().ex7hist[0].raw');
    // 28 or 29 of 87 right (half of items 3..59), blank hands-on tasks score 0
    if (!(raw >= 28 && raw <= 29)) fail(`raw score ${raw}, expected 28 or 29`);
    if (!(sc > 100 && sc < 450)) fail(`scaled score ${sc} out of the expected range`);
    if (w.eval('S6().ex7') !== null) fail('the finished exam was not cleared');
    if (!w.document.querySelector('.ex7score')) fail('no result screen');
    for (const f of ['B', 'C', 'R']) { w.eval("V.ex7view='intro';go('examday')"); click(w, `[data-act=px-e7-start][data-f=${f}]`); for (let i = 0; i < 4; i++) click(w, '[data-act=px-e7-go][data-i="' + (i + 1) + '"]'); }
    console.log(`  form A: 90 items, resumed after closing, scored ${sc} (${raw} points); forms B, C and mixed opened`);
  } catch (e) { fail(e.message); }
  errs.forEach(e => fail(e)); w.close(); done('examday');
})();
