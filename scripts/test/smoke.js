#!/usr/bin/env node
// Boots the built web app in jsdom twice (an empty save, then a real 6.3.0 save) and opens every view.
// Fails on any script error.
const C = require('./common');
const { fail, done } = C;
const fs = require('fs'), path = require('path');
const { JSDOM } = C.req('jsdom');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const fixture = fs.readFileSync(path.join(__dirname, 'fixtures', 'save-6.3.0.json'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function boot(label, save) {
  const errs = [];
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://lpq.test/', pretendToBeVisual: true,
    beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
      if (save) w.localStorage.setItem('linuxplus-quest-v2', save);
      w.addEventListener('error', e => errs.push(e.message)); w.HTMLCanvasElement.prototype.getContext = () => null; } });
  const w = dom.window; await sleep(600);
  const views = w.eval('Object.keys(VIEWS)');
  for (const v of views) { try { w.eval(`go(${JSON.stringify(v)})`); } catch (e) { errs.push(`${v}: ${e.message}`); } }
  // lessons with and without deep dives, a battle and the mock exam
  for (const js of ["go('learn','lvm')", "go('learn','quadlet')", "startQuiz('quiz',1,5);go('practice',1)", "startQuiz('exam',0,90);go('practice',1)"]) { try { w.eval(js); } catch (e) { errs.push(`${js}: ${e.message}`); } }
  if (save) { const p = w.eval('({lessons:Object.keys(P.lessons).length,q:Object.keys(P.q).length,name:P.name})'); if (p.lessons < 50 || p.q < 200 || p.name !== 'Fixture') fail(`${label}: the old save did not load correctly ${JSON.stringify(p)}`); }
  errs.filter(e => !/getContext|WebGL/.test(e)).forEach(e => fail(`${label}: ${e}`));
  console.log(`  ${label}: opened ${views.length} views`);
  w.close();
}
(async () => { await boot('empty save'); await boot('6.3.0 save', fixture); done('smoke'); })();
