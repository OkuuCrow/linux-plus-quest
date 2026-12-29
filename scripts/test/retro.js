#!/usr/bin/env node
// 8.1 retro interface: migration of old saves, every window style on every screen, the title screen,
// arrow-key menus, the window colour sliders, text speed and switching back to parchment.
const C = require('./common');
const { fail, done } = C;
const { JSDOM } = C.req('jsdom');
const fs = require('fs'), path = require('path');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const make = (save) => { const errs = []; const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://lpq.test/', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} }); w.HTMLCanvasElement.prototype.getContext = () => null;
    w.addEventListener('error', e => errs.push(e.message)); if (save) w.localStorage.setItem('linuxplus-quest-v2', save); } }); return { w: dom.window, errs }; };
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  try {
    // a fresh start: 16-bit, era font, title screen first
    let { w, errs } = make(); await wait(700);
    const root = w.document.documentElement;
    if (root.getAttribute('data-skin') !== 's16') fail('new players should get the 16-bit style');
    if (w.eval('P.set.font') !== 'era') fail('new players should get the era font');
    if (w.eval('V.view') !== 'title' || !w.document.querySelector('.rw-title')) fail('the title screen did not open first');
    if (!/url\("data:image\/svg/.test(root.style.getPropertyValue('--cursor'))) fail('no pixel cursor was made');
    w.document.querySelector('[data-act=px-rwstart]').click(); if (w.eval('V.view') !== 'home') fail('Continue did not go to camp');
    w.eval("go('library')"); w.eval('lpqBack()'); if (w.eval('V.view') !== 'home') fail('back went to the title screen instead of camp');
    // every style on every screen
    const views = w.eval('Object.keys(VIEWS)');
    for (const sk of ['s16', 's8', 'pastel', 'stone', 'term', 'parch']) { w.eval(`P.set.skin='${sk}';applySet()`);
      const want = sk === 'parch' ? null : sk; if (root.getAttribute('data-skin') !== want) fail(`style ${sk} not applied`);
      for (const v of views) { try { w.eval(`V.quiz=null;go('${v}')`); } catch (e) { fail(`${sk} ${v}: ${e.message}`); } } }
    w.eval("P.set.skin='s16';applySet();startQuiz('quiz',1,5);go('practice',1)");
    if (!w.document.querySelector('.rwband .rwparty')) fail('battle has no party status window in 16-bit');
    w.eval("P.set.skin='parch';applySet();render()"); if (w.document.querySelector('.rwband')) fail('parchment should not show the retro battle windows');
    // arrow keys
    w.eval("P.set.skin='s16';applySet();go('library')"); const btns = [...w.document.querySelectorAll('#app button')]; btns[0].focus();
    w.document.activeElement.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    if (w.document.activeElement === btns[0] || !w.document.activeElement.closest('#app')) fail('ArrowDown did not move the cursor');
    // window colour, text speed
    w.eval("go('settings')"); const r = w.document.querySelector('[data-rgb="0"]'); if (!r) fail('no window colour sliders');
    else { r.value = '200'; r.dispatchEvent(new w.Event('input', { bubbles: true })); if (!/^#c8/.test(w.eval('P.set.wc'))) fail('red slider did not change the window colour'); if (!/#c8/.test(root.style.getPropertyValue('--wc'))) fail('window colour not applied'); }
    if (!w.document.querySelector('[data-k=skin][data-v=term]') || !w.document.querySelector('[data-k=font][data-v=era]')) fail('Options missing the window style or era font');
    w.eval("P.set.tspeed='instant';go('home')"); await wait(50); const t = w.document.querySelector('#app .tw'); if (t && !t.textContent.trim()) fail('instant text speed left the message empty');
    errs.forEach(e => fail(e)); w.close();
    // an 8.0 save: parchment-era font becomes the era font, an accessibility font stays
    const old = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'save-6.3.0.json'), 'utf8'));
    const pr = old.progress || old; pr.set = Object.assign({}, pr.set, { font: 'odf', fontV: 2 }); delete pr.set.skinV;
    ({ w, errs } = make(JSON.stringify(pr))); await wait(700);
    if (w.eval('P.set.font') !== 'odf') fail('an OpenDyslexic choice was replaced');
    if (w.eval('P.set.skin') !== 's16') fail('an 8.0 save did not move to the 16-bit style');
    if (!/OpenDyslexic/.test(w.document.documentElement.style.getPropertyValue('--body'))) fail('OpenDyslexic is not used for text in the retro style');
    errs.forEach(e => fail(e)); w.close();
    console.log(`  6 window styles on ${views.length} screens, title screen, arrow keys, window colour, text speed and an 8.0 save checked`);
  } catch (e) { fail(e.message); }
  done('retro');
})();
