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
    await js("go('realvm');sixAct('px-vml',{id:'vm-fstab'},null)");let g='';for(let i=0;i<40;i++){await sl(500);g=await js('VMG.busy?"busy":VMG.msg');if(g!=='busy'&&/Ready/.test(g))break}
    await js("rvmRun(VMLABS.find(x=>x.id==='vm-fstab').solve).then(()=>sixAct('px-vmlcheck',{},null))");for(let i=0;i<40;i++){await sl(500);g=await js('JSON.stringify(VMG.res)');if(g&&g!=='null')break}
    console.log('GRADED',g,await js('VMG.msg'));
    await js("go('workbench');sixAct('px-wb',{id:'wb-flags'},null)");await sl(300);await js("document.getElementById('wbcode').value=WBENCH.find(x=>x.id==='wb-flags').solve;sixAct('px-wbrun',{},null)");
    for(let i=0;i<60;i++){await sl(500);g=await js('WBG.busy?"busy":JSON.stringify((WBG.res||[]).map(r=>r.ok))');if(g!=='busy'&&g!=='[]')break}console.log('WORKBENCH',g,await js('WBG.msg'));
    // RHCSA exam with node1: start, solve one node1 task in the VM, grade
    await js("V.rhxN1=true;go('rhexam');rhxStart(60,true)");for(let i=0;i<60;i++){await sl(500);g=await js('RHX.on?"on":RHX.starting?"starting":"off"');if(g!=='starting')break}
    await js("rvmRun(RHX.t1[0].solve,30000).then(()=>rhxGrade())");for(let i=0;i<60;i++){await sl(500);g=await js('RHX.res?JSON.stringify({n1:RHX.res.rec.n1,first:RHX.res.res.find(r=>r.node===1).ok,n:RHX.res.rec.n}):""');if(g)break}console.log('RHCSA',g);
    await js("go('realvm')");await sl(500);
    const img=await w.webContents.capturePage();require('fs').writeFileSync(process.env.SHOT||'/tmp/realvm.png',img.toPNG())}
  app.quit()});
