// Copies the built web app (dist/web/index.html and, if present, the Real Linux vm/ files) into www/ for Capacitor.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), web = path.join(root, 'dist', 'web'), www = path.join(__dirname, 'www');
if (!fs.existsSync(path.join(web, 'index.html'))) { console.error('Build the web app first: node scripts/build.js'); process.exit(1); }
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(www, { recursive: true });
let html = fs.readFileSync(path.join(web, 'index.html'), 'utf8');
// Google Fonts need the network; the app has system-font fallbacks, so the APK works offline either way.
html = html.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">');
fs.writeFileSync(path.join(www, 'index.html'), html);
if (fs.existsSync(path.join(web, 'vm'))) { fs.mkdirSync(path.join(www, 'vm')); for (const f of fs.readdirSync(path.join(web, 'vm'))) fs.copyFileSync(path.join(web, 'vm', f), path.join(www, 'vm', f)); }
console.log('www ready:', fs.readdirSync(www).join(' '));
