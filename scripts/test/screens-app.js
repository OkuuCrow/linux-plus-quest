// Electron main script for screens.js: takes README screenshots from a shot list.
const { app, BrowserWindow } = require('electron'); const fs = require('fs'), path = require('path');
app.commandLine.appendSwitch('enable-unsafe-swiftshader');
const W = +process.env.W || 1440, H = +process.env.H || 900, PFX = process.env.PFX || '';
const OUT = process.env.OUT || path.join(__dirname, '..', '..', 'docs', 'screenshots');
const SHOTS = JSON.parse(fs.readFileSync(process.env.SHOTS || path.join(__dirname, 'shots.json'), 'utf8'));
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
app.whenReady().then(async () => {
  const w = new BrowserWindow({ width: W, height: H, show: true });
  w.webContents.on('console-message', (e, l, m) => { if (l >= 2 && !/GPU stall|Driver|WebGL|Autofill/.test(m)) console.log('CONSOLE', m.slice(0, 300)); });
  await w.loadFile(path.join(__dirname, '..', '..', 'desktop', 'app', 'index.html'));
  const sl = ms => new Promise(r => setTimeout(r, ms));
  const js = c => w.webContents.executeJavaScript(c).catch(e => console.log('ERR', String(e).slice(0, 300), c.slice(0, 80)));
  await sl(500); await js('localStorage.clear()'); await w.reload(); await sl(1200);
  // a believable mid-progress learner
  await js(`window.__errs=[];window.addEventListener('error',e=>__errs.push(e.message));P.name='Jacob';P.xp=1450;P.ev={winter:{n:30,got:1}};LESSONS.slice(0,30).forEach(l=>P.lessons[l.id]=1);
    QS.filter(q=>q.d<=5).slice(0,160).forEach((q,i)=>{P.q[q.q]={s:i%3?1:0,m:i%3?0:1,ok:i%3?1:0};srUpdate(q,i%3!==0)});save();go('home')`);
  fs.mkdirSync(OUT, { recursive: true });
  for (const s of SHOTS) {
    if (ONLY && !ONLY.has(s.name)) continue;
    await js(s.js); await sl(s.wait || 1200);
    if (s.el) await js(`(()=>{const e=document.querySelector(${JSON.stringify(s.el)});if(e){scrollTo(0,e.getBoundingClientRect().top+scrollY-${s.off || 70})}})()`);
    await sl(600); await js(`try{closeModal()}catch(e){};document.querySelectorAll('.toast').forEach(x=>x.remove())`);
    fs.writeFileSync(path.join(OUT, PFX + s.name + '.png'), (await w.webContents.capturePage()).toPNG()); console.log('OK', s.name);
  }
  console.log('LOG errs', JSON.stringify(await js('window.__errs'))); app.quit();
});
