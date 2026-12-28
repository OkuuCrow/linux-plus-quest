#!/usr/bin/env node
// Serves dist/pages on localhost and checks that the PWA registers its service worker, caches the app shell
// and ships a valid manifest with iOS Home Screen tags. Skipped if dist/pages has not been built (npm run pages).
const C = require('./common'), { fail, done } = C, path = require('path'), fs = require('fs');
const dir = path.join(C.ROOT, 'dist', 'pages');
if (!fs.existsSync(path.join(dir, 'sw.js'))) { console.log('  SKIP: run npm run pages first'); done('pwa (skipped)'); }
// the server runs in a child process, because electron-run waits synchronously
const { spawn } = require('child_process');
const srv = spawn(process.execPath, ['-e', `
const fs=require('fs'),path=require('path'),http=require('http');const dir=${JSON.stringify(dir)};
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.css':'text/css','.wasm':'application/wasm'};
const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(dir,p);
  if(!f.startsWith(dir)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
s.listen(0,'127.0.0.1',()=>console.log('PORT '+s.address().port));`]);
srv.stdout.once('data', d => {
  const url = `http://localhost:${String(d).match(/PORT (\d+)/)[1]}/`;
  const out = require('./electron-run')(path.join(__dirname, 'pwa-app.js'), { URL: url }, 120);
  srv.kill();
  if (out === null) done('pwa (skipped)');
  const m = out.match(/^PWA (.*)$/m); if (!m) { fail('no result:\n' + out.slice(-800)); done('pwa'); }
  const r = JSON.parse(m[1]);
  if (!r.sw) fail('the service worker did not register');
  if (!r.shell.includes('index.html')) fail('index.html is not in the offline cache: ' + r.shell.join(','));
  if (r.name !== 'Linux+ Quest' || r.icons < 2) fail('manifest is incomplete');
  if (!r.meta || !r.ios) fail('PWA or iOS tags missing');
  if (r.app !== 'function') fail('the app did not start');
  if (r.sw) console.log(`  service worker active, ${r.shell.length} files cached offline, manifest with ${r.icons} icons`);
  done('pwa');
});
