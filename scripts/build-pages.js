#!/usr/bin/env node
// Builds the installable web app (PWA) for GitHub Pages into dist/pages/:
//   index.html with a web manifest, iOS Home Screen tags and a service worker, plus icons and the vm/ files.
// Run after scripts/build.js (and npm run vm if you want Real Linux on the site).
// The service worker is only registered by this build: the artifact and desktop builds never include it.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'dist', 'pages');
const version = require(path.join(root, 'desktop', 'package.json')).version;
fs.mkdirSync(path.join(out, 'icons'), { recursive: true });
let html = fs.readFileSync(path.join(root, 'dist', 'web', 'index.html'), 'utf8');
const head = `<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#10161d">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Linux+ Quest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png"><link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png"><meta name="lpq-pwa" content="${version}">`;
html = html.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">').replace('</title>', '</title>\n' + head);
const reg = `<script>/* Linux+ Quest PWA: only this GitHub Pages build registers a service worker */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&!window.claude)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>`;
const at = html.lastIndexOf('</body>'); html = html.slice(0, at) + reg + html.slice(at); // the last one: app code may contain the text too
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Linux+ Quest', short_name: 'Linux+ Quest', description: 'CompTIA Linux+ (XK0-006) study game with lessons, battles, labs and a full exam simulator.',
  id: './', start_url: './', scope: './', display: 'standalone', orientation: 'any', background_color: '#10161d', theme_color: '#10161d', categories: ['education'],
  icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
}, null, 1));
// icons: resize with sharp if available, otherwise copy the closest size
const src = path.join(root, 'desktop', 'build', 'icons');
const want = { 'icon-192.png': 192, 'icon-512.png': 512, 'icon-512-maskable.png': 512, 'apple-touch-icon.png': 180 };
let sharp = null; try { sharp = require('sharp'); } catch (e) {}
(async () => {
  for (const [name, size] of Object.entries(want)) {
    const dst = path.join(out, 'icons', name);
    if (sharp) {
      const pad = /maskable|apple/.test(name) ? Math.round(size * 0.1) : 0;
      let img = sharp(path.join(src, '512x512.png')).resize(size - 2 * pad, size - 2 * pad).extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#10161d' });
      if (/apple/.test(name)) img = img.flatten({ background: '#10161d' });
      await img.png().toFile(dst);
    } else fs.copyFileSync(path.join(src, size <= 256 ? '256x256.png' : '512x512.png'), dst);
  }
  // service worker: app shell cached on install; vm/ and fonts cached the first time they are used
  const sw = `/* Linux+ Quest service worker ${version} */
const CACHE='lpq-${version}',SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lpq-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const runtime=u.origin===location.origin&&u.pathname.includes('/vm/')||/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname);
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  if(u.origin!==location.origin&&!runtime)return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})))});
`;
  fs.writeFileSync(path.join(out, 'sw.js'), sw);
  const vm = path.join(root, 'dist', 'web', 'vm');
  if (fs.existsSync(vm)) { fs.mkdirSync(path.join(out, 'vm'), { recursive: true }); for (const f of fs.readdirSync(vm)) fs.copyFileSync(path.join(vm, f), path.join(out, 'vm', f)); }
  fs.writeFileSync(path.join(out, '.nojekyll'), '');
  console.log('dist/pages ready', fs.readdirSync(out).join(' '), sharp ? '(icons resized)' : '(icons copied)');
})();
