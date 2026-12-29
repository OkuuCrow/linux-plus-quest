// Shared helpers for the test scripts.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const { JS_ORDER } = require('../order');
const src = f => fs.readFileSync(path.join(ROOT, 'src', f), 'utf8').split('\n').filter(l => !l.startsWith('if(typeof module')).join('\n');

// Data files: everything in the 1x range, plus the 6.0 data tables.
const DATA_FILES = JS_ORDER.filter(f => /^1\d/.test(f) || f === '68a_six_data.js');
// The simulator and its labs (the lessons are loaded too because some labs read them).
const ENGINE_FILES = JS_ORDER.filter(f => /^(1[0-5]_lessons|17_ent|2\d[a-z]?_|3\d_)/.test(f));

// Run files in one shared context and return it. Top-level const/let become visible through `expose`.
function loadContext(files, expose, extra = '') {
  const ctx = { console, Math, Date, JSON, Set, Map, Object, Array, String, Number, RegExp, Error, parseInt, parseFloat, isNaN, Buffer, btoa, atob, escape, unescape, encodeURIComponent, decodeURIComponent };
  vm.createContext(ctx);
  const code = files.map(src).join('\n') + '\n' + extra + '\n;globalThis.__X={' + expose.map(n => `${n}:typeof ${n}!=='undefined'?${n}:undefined`).join(',') + '};';
  vm.runInContext(code, ctx, { filename: 'bundle.js' });
  return ctx.__X;
}

// The objective resolver from 68_six.js (between the OBJ-RESOLVE markers).
function objResolver() {
  const s = fs.readFileSync(path.join(ROOT, 'src', '68_six.js'), 'utf8');
  const a = s.indexOf('/*OBJ-RESOLVE-START*/'), b = s.indexOf('/*OBJ-RESOLVE-END*/');
  if (a < 0 || b < 0) throw new Error('OBJ-RESOLVE markers missing in 68_six.js');
  return s.slice(a, b);
}

let failures = 0;
const fail = msg => { failures++; console.log('  FAIL ' + msg); };
const done = name => { console.log((failures ? 'FAILED ' : 'passed ') + name + (failures ? ` (${failures} problem${failures > 1 ? 's' : ''})` : '')); process.exit(failures ? 1 : 0); };

function builtHtml(which = 'web') {
  const p = which === 'web' ? path.join(ROOT, 'dist', 'web', 'index.html') : path.join(ROOT, 'desktop', 'app', 'index.html');
  if (!fs.existsSync(p)) throw new Error('Run node scripts/build.js first (' + p + ' is missing)');
  return fs.readFileSync(p, 'utf8');
}
function findElectron() {
  const tries = [process.env.ELECTRON, path.join(ROOT, 'desktop', 'node_modules', 'electron', 'dist', 'electron'), path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron')].filter(Boolean);
  return tries.find(p => fs.existsSync(p));
}
function req(name) { // resolve a dev dependency from the root or desktop folder
  for (const base of [ROOT, path.join(ROOT, 'desktop')]) { try { return require(require.resolve(name, { paths: [base] })); } catch (e) {} }
  return require(name);
}
module.exports = { ROOT, JS_ORDER, DATA_FILES, ENGINE_FILES, src, loadContext, objResolver, fail, done, builtHtml, findElectron, req, get failures() { return failures; } };
