// Electron main script: boots the Real Linux VM in the desktop build and runs a command in it. Run through realvm.js.
const {app,BrowserWindow}=require('electron');app.commandLine.appendSwitch('enable-unsafe-swiftshader');
app.whenReady().then(async()=>{const w=new BrowserWindow({width:1280,height:900,show:true,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
  w.webContents.on('console-message',(e,l,m)=>{if(l>=2&&!/GPU stall|Driver|WebGL/.test(m))console.log('CONSOLE',m.slice(0,300))});
  await w.loadFile(process.env.APP_HTML||require('path').join(__dirname,'..','..','desktop','app','index.html'));const sl=ms=>new Promise(r=>setTimeout(r,ms));await sl(800);
  const js=c=>w.webContents.executeJavaScript(c).catch(e=>'ERR '+String(e).slice(0,300));await js('localStorage.clear()');await w.reload();await sl(1000);await js("P.set.fx='simple';P.set.quiet=true;save();applySet()");
  await js("go('realvm');document.querySelector('[data-act=px-rvmstart]').click()");const t0=Date.now();let st='';
  while(Date.now()-t0<240000){st=await js('RVM.state+"|"+RVM.err+"|"+RVM.pct');if(/^(run|err)/.test(st))break;await sl(1000)}
  console.log('STATE',st,'after',Math.round((Date.now()-t0)/1000)+'s');
  if(st.startsWith('run')){await js("rvmType('uname -r; echo SUM=$((6*7)); ls /srv/www')");await sl(4000);
    const txt=await js("(()=>{const b=RVM.term.buffer.active;let s='';for(let i=0;i<b.length;i++){const l=b.getLine(i);if(l)s+=l.translateToString(true)+'\\n'}return s})()");
    console.log('TERM',JSON.stringify(txt.slice(-600)));
    await js("go('home');go('realvm')");await sl(500);console.log('REMOUNT',await js("!!document.querySelector('#rvmslot .xterm')"));
    const img=await w.webContents.capturePage();require('fs').writeFileSync(process.env.SHOT||'/tmp/realvm.png',img.toPNG())}
  app.quit()});
