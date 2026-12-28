#!/usr/bin/env node
// Regenerates screenshots from scripts/test/shots.json into docs/screenshots (or OUT=folder).
// W, H and PFX set the window size and a filename prefix, e.g. W=400 H=860 PFX=m- for phone shots.
// ONLY=name1,name2 takes just some of them.
const path = require('path');
const out = require('./electron-run')(path.join(__dirname, 'screens-app.js'), {}, 600);
if (out !== null) console.log(out.split('\n').filter(l => /^(OK|ERR|CONSOLE|LOG)/.test(l)).join('\n'));
