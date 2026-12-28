#!/usr/bin/env node
// Boots the web build with a pretend Capacitor bridge, as inside the Android app, and checks the back button
// and that save files go through Filesystem + Share instead of a browser download.
const C = require('./common'), { fail, done } = C;
const { JSDOM } = C.req('jsdom');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const calls = []; let back = null;
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://localhost/', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} }); w.HTMLCanvasElement.prototype.getContext = () => null;
    w.Capacitor = { isNativePlatform: () => true, Plugins: {
      App: { addListener: (ev, fn) => { if (ev === 'backButton') back = fn; return { remove() {} }; }, minimizeApp: () => calls.push('minimize') },
      Filesystem: { writeFile: async o => { calls.push('write:' + o.path + ':' + o.directory); return { uri: 'file:///cache/' + o.path }; } },
      Share: { share: async o => { calls.push('share:' + o.url); return {}; } } } }; } });
const w = dom.window;
setTimeout(async () => {
  try {
    if (!w.document.documentElement.classList.contains('native')) fail('native mode was not detected');
    if (typeof back !== 'function') fail('no back button handler was registered');
    w.eval("go('home');go('library');go('cheat')"); back(); if (w.eval('V.view') !== 'library') fail('back did not go to the previous screen');
    back(); back(); if (w.eval('V.view') !== 'home') fail('back did not reach camp'); back(); if (!calls.includes('minimize')) fail('back on camp should minimise the app');
    w.eval("rhRead('rh-boot')"); back(); if (w.document.getElementById('modal')) fail('back did not close the dialog');
    await w.eval('saveFile()');
    if (!calls.some(c => /^write:linux-plus-quest-save-.*\.json:CACHE$/.test(c)) || !calls.some(c => /^share:file:\/\/\/cache\//.test(c))) fail('save file did not use Filesystem and Share: ' + calls.join(' '));
    await w.eval('cheatDownload(3)'); if (!calls.some(c => /cheat-sheet-domain-3\.html/.test(c))) fail('cheat sheet did not use Filesystem');
    console.log(`  back button, dialogs and ${calls.filter(c => c.startsWith('write')).length} native file saves checked`);
  } catch (e) { fail(e.message); }
  w.close(); done('native');
}, 700);
