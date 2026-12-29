#!/usr/bin/env node
// The Spanish interface: switching on translates menus, buttons and settings in every view, keeps lessons and
// questions in English, throws no errors, and switching back restores the English text.
const C = require('./common');
const { fail, done } = C;
const { JSDOM } = C.req('jsdom');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const errs = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://lpq.test/', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    w.HTMLCanvasElement.prototype.getContext = () => null; w.addEventListener('error', e => errs.push(e.message)); } });
const w = dom.window, $ = s => w.document.querySelector(s);
const tick = () => new Promise(r => setTimeout(r, 5));
const text = () => [...w.document.querySelectorAll('#app, nav, header, .toasts, #toasts')].map(e => e.textContent).join(' ') + ' ' + ([...w.document.body.children].filter(e => e.tagName !== 'SCRIPT').map(e => e.textContent).join(' '));
setTimeout(async () => {
  try {
    // English pass: which button labels have no Spanish yet
    const views = w.eval('Object.keys(VIEWS)'); let btn = 0, en = 0; const left = new Map();
    for (const v of views) { try { w.eval(`go('${v}')`); } catch (e) { fail(`view ${v} failed: ${e.message}`); } await tick();
      for (const b of w.document.querySelectorAll('#app button, nav button')) { if (b.closest('[translate=no],[data-act=pick],.trow')) continue; const tw = w.document.createTreeWalker(b, 4); let n; while ((n = tw.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (!t || !/[a-z]{3}/.test(t) || n.parentElement.closest('code,kbd,[translate=no]')) continue; btn++; if (w.eval(`trES(${JSON.stringify(t)})`) === null) { en++; left.set(t, (left.get(t) || 0) + 1) } } } }
    const top = [...left.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15).map(x => x[0]).join(' | ');
    console.log(`  ${btn - en} of ${btn} button texts have Spanish${top ? '; most common without: ' + top : ''}`);
    w.eval("go('settings')"); await tick();
    if (!$('[data-k=lang][data-v=es]')) fail('no language switch in Options');
    $('[data-k=lang][data-v=es]').click(); await tick();
    if (w.document.documentElement.lang !== 'es') fail('html lang is not es');
    for (const want of ['Tamaño del texto', 'Opciones', 'Biblioteca', 'Cristal de guardado']) if (!text().includes(want)) fail('Spanish missing in Options: ' + want);
    if (/Text size/.test(text())) fail('"Text size" was not translated');
    if (!text().includes('English')) fail('the English button was translated');
    w.eval("go('library')"); await tick(); if (!text().includes('Paquetes de la comunidad')) fail('Library cards not translated');
    // content stays English
    const L = w.eval('LESSONS[0]'); w.eval(`go('learn','${L.id}')`); await tick();
    if (!text().includes(L.t)) fail('lesson title was changed');
    w.eval("startQuiz('quiz',1,3);go('practice',1)"); await tick();
    const q = w.eval('V.quiz.list[0].q'); if (!text().includes(q.q)) fail('question text was changed');
    for (const o of q.o) if (!text().includes(o)) fail('an answer option was changed: ' + o);
    for (const v of views) { try { w.eval(`go('${v}')`); } catch (e) { fail(`view ${v} failed in Spanish: ${e.message}`); } await tick(); }
    console.log(`  ${views.length} views rendered in Spanish`);
    // toast
    w.eval("toast('Downloaded')"); await tick(); if (!/Descargado/.test(text())) fail('toast not translated');
    // back to English
    w.eval("go('settings')"); await tick(); $('[data-k=lang][data-v=en]').click(); await tick();
    if (!text().includes('Text size') || /Tamaño del texto/.test(text())) fail('switching back did not restore English');
    if (!$('nav').textContent.includes('Library')) fail('the menu stayed in Spanish');
    if (w.document.documentElement.lang !== 'en') fail('html lang did not go back to en');
  } catch (e) { fail(e.message); }
  errs.forEach(e => fail(e)); w.close(); done('i18n');
}, 600);
