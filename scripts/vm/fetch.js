#!/usr/bin/env node
// Downloads the pinned v86 emulator, xterm.js and the Alpine guest from npm, builds the slim practice image
// and copies everything the app's "Real Linux" mode needs into dist/web/vm/ and desktop/app/vm/.
// Needs node, npm, tar and python3. The files are build outputs and are not kept in git.
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..', '..');
const PKGS = { v86: '0.5.530', '@xterm/xterm': '5.5.0', 'external-sandbox-v86': '0.4.0' };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lpq-vm-'));
const unpack = (name, ver) => { const out = execFileSync('npm', ['pack', `${name}@${ver}`, '--silent'], { cwd: tmp }).toString().trim().split('\n').pop();
  const dir = path.join(tmp, name.replace(/[@/]/g, '_')); fs.mkdirSync(dir); execFileSync('tar', ['xzf', path.join(tmp, out), '-C', dir]); return path.join(dir, 'package'); };
const v86 = unpack('v86', PKGS.v86), xterm = unpack('@xterm/xterm', PKGS['@xterm/xterm']), guest = unpack('external-sandbox-v86', PKGS['external-sandbox-v86']);
const img = path.join(tmp, 'img');
execFileSync('python3', [path.join(__dirname, 'build-image.py'), guest, img], { stdio: 'inherit' });
const files = { 'libv86.js': path.join(v86, 'build/libv86.js'), 'v86.wasm': path.join(v86, 'build/v86.wasm'), 'xterm.js': path.join(xterm, 'lib/xterm.js'), 'xterm.css': path.join(xterm, 'css/xterm.css'),
  'bzimage': path.join(img, 'bzimage'), 'initrd.img': path.join(img, 'initrd.img'), 'seabios.bin': path.join(img, 'seabios.bin'), 'vgabios.bin': path.join(img, 'vgabios.bin'), 'NOTICE.txt': path.join(img, 'NOTICE.txt'),
  'V86-LICENSE.txt': path.join(v86, 'LICENSE'), 'XTERM-LICENSE.txt': path.join(xterm, 'LICENSE') };
const lock = { packages: PKGS, files: {} };
for (const dest of [path.join(ROOT, 'dist', 'web', 'vm'), path.join(ROOT, 'desktop', 'app', 'vm')]) {
  fs.mkdirSync(dest, { recursive: true });
  for (const [k, f] of Object.entries(files)) { fs.copyFileSync(f, path.join(dest, k)); lock.files[k] = { size: fs.statSync(f).size, sha256: crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex') }; }
}
fs.writeFileSync(path.join(__dirname, 'vm.lock.json'), JSON.stringify(lock, null, 1) + '\n');
fs.rmSync(tmp, { recursive: true, force: true });
console.log('vm files:', Object.entries(lock.files).map(([k, v]) => `${k} ${(v.size / 1048576).toFixed(1)}M`).join(', '));
