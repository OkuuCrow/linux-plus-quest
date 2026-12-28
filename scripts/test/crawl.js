#!/usr/bin/env node
// Clicks every button on every main screen in the desktop build and fails on any script error.
const C = require('./common'), { fail, done } = C, path = require('path');
const out = require('./electron-run')(path.join(__dirname, 'crawl-app.js'));
if (out === null) done('crawl (skipped)');
const lines = out.split('\n');
const sum = lines.find(l => l.startsWith('LOG clicked'));
lines.filter(l => /^(BUG|ERR|CONSOLE)/.test(l)).forEach(l => fail(l.slice(0, 400)));
if (!sum) fail('the crawler did not finish:\n' + out.slice(-1500));
else { const m = sum.match(/clicked (\d+) remaining errors (.*)$/); console.log(`  clicked ${m[1]} buttons`); if (m[2].trim() !== '[]') fail('errors: ' + m[2]); }
done('crawl');
