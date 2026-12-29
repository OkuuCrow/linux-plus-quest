/* ==== 7.0 Phase 2: Real Linux mode ====
   Boots a real Linux kernel (Alpine x86, BusyBox, Bash) in the v86 emulator, with an xterm.js terminal on the
   serial port. Everything runs locally; the VM has no network and cannot touch the computer. The files live in
   vm/ next to the app (built by scripts/vm/fetch.js). If they are missing or the page blocks WebAssembly,
   the simulator labs are offered instead. */
const RVM={state:'off',pct:0,err:'',emu:null,term:null,host:null,ready:false,booted:0,agent:false,c1:'',seq:0,wait:new Map(),onAgent:[]};
const RVM_FILES=[['bios','seabios.bin'],['vga','vgabios.bin'],['wasm','v86.wasm'],['kernel','bzimage'],['initrd','initrd.img']];
const RVM_TASKS=[
 ['Look around',['uname -a','cat /etc/os-release','cat /proc/cpuinfo | head','free -m','df -h']],
 ['Files and permissions',['mkdir -p /srv/team && cd /srv/team','touch report.txt && chmod 640 report.txt && ls -l','ln -s report.txt latest && ls -l','find / -perm -4000 2>/dev/null | head','umask 027; touch private.txt; ls -l private.txt']],
 ['Users and groups',['addgroup devs','adduser -D -G devs alice','id alice','grep alice /etc/passwd /etc/group','chown alice:devs /srv/team/report.txt']],
 ['Text tools',['cat /var/log/app/app.log','grep -i error /var/log/app/app.log','awk \'{print $5}\' /var/log/app/app.log | sort | uniq -c','sed -n \'2p\' /var/log/app/app.log','wc -l /var/log/app/app.log']],
 ['Processes and the kernel',['sleep 300 &','jobs; ps','kill %1','cat /proc/meminfo | head -3','ls /sys/class/net','dmesg | tail -5']],
 ['Archives and scripts',['tar czf /tmp/www.tgz /srv/www && tar tzf /tmp/www.tgz','printf \'#!/bin/bash\\nfor f in /etc/*.conf; do echo "$f"; done\\n\' > /root/list.sh','bash /root/list.sh | head -3','crontab -l']]];
function rvmLoad(url,onp){return new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('GET',url,true);x.responseType='arraybuffer';x.onprogress=e=>onp&&onp(e.loaded,e.total||0);
  x.onload=()=>(x.status===200||x.status===0)&&x.response&&x.response.byteLength?ok(x.response):no(new Error(url+': '+(x.status||'not found')));x.onerror=()=>no(new Error(url+': could not be loaded'));x.send()})}
function rvmScript(src){return new Promise((ok,no)=>{if(document.querySelector(`script[data-rvm="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.dataset.rvm=src;s.onload=ok;s.onerror=()=>no(new Error(src+' was blocked or missing'));document.head.append(s)})}
function rvmCss(href){if(document.querySelector(`link[data-rvm="${href}"]`))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.dataset.rvm=href;document.head.append(l)}
function rvmPaint(){const st=document.getElementById('rvmstate');if(st)st.innerHTML=rvmStatus();const b=document.getElementById('rvmbar');if(b)b.style.width=RVM.pct+'%'}
function rvmStatus(){return RVM.state==='off'?'Not started.':RVM.state==='loading'?`Loading the Linux files… ${RVM.pct}%`:RVM.state==='boot'?'Booting a real Linux kernel. This takes about 15 to 40 seconds, depending on your computer…':RVM.state==='run'?`Running. Linux booted in ${RVM.booted}s. Click the terminal and type.`:`Could not start: ${esc(RVM.err)}`}
async function rvmStart(){if(RVM.state==='loading'||RVM.state==='boot'||RVM.state==='run')return;RVM.state='loading';RVM.pct=0;RVM.err='';rvmPaint();const t0=Date.now();
  try{if(typeof WebAssembly!=='object')throw new Error('this browser has no WebAssembly');rvmCss('vm/xterm.css');await rvmScript('vm/xterm.js');await rvmScript('vm/libv86.js');
    if(typeof window.V86!=='function'||typeof window.Terminal!=='function')throw new Error('the emulator scripts did not load');
    const got={},sizes={bios:131072,vga:36352,wasm:2e6,kernel:7.7e6,initrd:5e6},tot=Object.values(sizes).reduce((a,b)=>a+b,0),done={};
    for(const [k,f] of RVM_FILES){got[k]=await rvmLoad('vm/'+f,(l)=>{done[k]=l;RVM.pct=Math.min(99,Math.round(Object.values(done).reduce((a,b)=>a+b,0)*100/tot));rvmPaint()});done[k]=got[k].byteLength}
    RVM.state='boot';rvmPaint();
    const host=RVM.host||document.createElement('div');host.className='rvmhost';RVM.host=host;rvmMount();
    const term=RVM.term||new window.Terminal({convertEol:false,cursorBlink:true,fontFamily:"'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace",fontSize:14,rows:24,cols:90,theme:{background:'#11131a',foreground:'#d9e1ea'}});
    if(!RVM.term){term.open(host);RVM.term=term;rvmFit()}term.write('\x1b[2m[Linux+ Quest] starting the emulator…\x1b[0m\r\n');
    const emu=new window.V86({wasm_fn:async env=>(await WebAssembly.instantiate(got.wasm,env)).instance.exports,memory_size:192*1024*1024,vga_memory_size:2*1024*1024,
      bios:{buffer:got.bios},vga_bios:{buffer:got.vga},bzimage:{buffer:got.kernel},initrd:{buffer:got.initrd},cmdline:'console=ttyS0 quiet loglevel=3 tsc=reliable mitigations=off random.trust_cpu=on',
      autostart:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true,uart1:true});
    RVM.emu=emu;let buf='',q=[];const flush=()=>{if(q.length){term.write(new Uint8Array(q));q=[]}};let tm=null;
    emu.add_listener('serial0-output-byte',b=>{q.push(b);if(!RVM.ready){buf+=String.fromCharCode(b);if(buf.length>4000)buf=buf.slice(-2000);if(buf.includes('LPQ_VM_READY')){RVM.ready=true;RVM.state='run';RVM.booted=Math.round((Date.now()-t0)/1000);rvmPaint();
          const S=S6();S.rvm=S.rvm||{boots:0};S.rvm.boots++;save()}}if(!tm)tm=setTimeout(()=>{tm=null;flush()},16)});
    term.onData(d=>{if(RVM.emu)RVM.emu.serial0_send(d)});
    emu.add_listener('serial1-output-byte',b=>{RVM.c1+=String.fromCharCode(b);
      if(!RVM.agent&&RVM.c1.includes('@@LPQ 0 READY')){RVM.agent=true;RVM.c1='';const w=RVM.onAgent.splice(0);w.forEach(f=>f());return}
      let m;while((m=RVM.c1.match(/@@LPQ (\d+) BEGIN\n([A-Za-z0-9+/=]*)\n@@LPQ \1 END (\d+)\n/))){RVM.c1=RVM.c1.slice(m.index+m[0].length);const f=RVM.wait.get(+m[1]);if(f){RVM.wait.delete(+m[1]);f({out:wbUnB64(m[2]),rc:+m[3]})}}});
  }catch(e){RVM.state='err';RVM.err=e.message||String(e);rvmPaint()}}
function rvmStop(){try{RVM.emu&&RVM.emu.destroy()}catch(e){}RVM.emu=null;RVM.ready=false;RVM.agent=false;RVM.c1='';for(const f of RVM.wait.values())f({out:'The VM was switched off.',rc:255});RVM.wait.clear();RVM.state='off';if(RVM.term){RVM.term.reset()}rvmPaint()}
function rvmFit(){const slot=document.getElementById('rvmslot');if(!slot||!RVM.term)return;const cw=(RVM.term.options.fontSize||14)*0.602,cols=Math.max(40,Math.min(160,Math.floor((slot.clientWidth-24)/cw)));if(cols!==RVM.term.cols)RVM.term.resize(cols,RVM.term.rows)}
function rvmMount(){const slot=document.getElementById('rvmslot');if(slot&&RVM.host&&RVM.host.parentNode!==slot){slot.innerHTML='';slot.append(RVM.host);setTimeout(()=>{rvmFit();RVM.term&&RVM.term.focus()},0)}}
window.addEventListener('resize',()=>{if(V.view==='realvm')rvmFit()});
function rvmType(cmd){if(!RVM.emu||!RVM.ready){toast('Start the VM first.');return}RVM.emu.serial0_send(cmd+'\n');RVM.term&&RVM.term.focus()}
function vRealVM(){const S=S6();return `<div class="row between rise"><button class="btn alt" data-go="labs">${px('back',16)} Dungeons</button><span class="tag">Real Linux (beta)</span></div><h1 class="rise">Real Linux</h1>
${say(4,'This is not a simulation: a real Linux kernel boots right here, inside the app. Break anything you like. A reload gives you a fresh machine.','idle')}
<div class="card rise"><div class="row between"><span id="rvmstate" class="small" aria-live="polite">${rvmStatus()}</span><span class="row" style="gap:6px">${RVM.state==='run'||RVM.state==='boot'?`<button class="btn alt small" data-act="px-rvmstop">Power off</button>`:`<button class="btn" data-act="px-rvmstart">Start the VM</button>`}</span></div>
<div class="bar" style="margin-top:6px"><i id="rvmbar" style="width:${RVM.pct}%"></i></div>
<div id="rvmslot" class="rvmslot">${RVM.host?'':`<p class="small muted" style="padding:12px">The terminal appears here. About 15 MB is loaded the first time.</p>`}</div>
${RVM.state==='err'?`<div class="box trap"><b class="l">Real Linux is not available here</b>Some pages block the WebAssembly emulator, and some builds leave the Linux files out. The simulator labs teach the same commands.<div class="row" style="margin-top:6px"><button class="btn" data-go="sandbox">Open the sandbox server</button><button class="btn alt" data-go="labs">Dungeons</button></div></div>`:''}</div>
<div class="card rise"><h2 style="margin-top:0">Things to try</h2><p class="small muted" style="margin-top:0">Tap a command to type it into the VM, or type your own. This VM runs Alpine Linux with BusyBox: there is no systemd, dnf or apt here, and some tools have fewer options than on RHEL or Ubuntu. Use the simulator labs for systemd, firewalld, SELinux and LVM.</p>
${RVM_TASKS.map(([h,cs])=>`<details class="dsec"><summary>${esc(h)}</summary><div class="rvmcmds">${cs.map(c=>`<button class="rvmcmd" data-act="px-rvmtype" data-c="${esc(c)}"><code>${esc(c)}</code></button>`).join('')}</div></details>`).join('')}
<p class="small muted" style="margin-bottom:0">Booted ${S.rvm?S.rvm.boots:0} time${S.rvm&&S.rvm.boots===1?'':'s'} on this device. Licences: see vm/NOTICE.txt (Linux, BusyBox, Bash and Alpine are free software; v86 is BSD-2-Clause; xterm.js is MIT).</p></div>`}
const _render7=render;render=function(){_render7.apply(this,arguments);if(V.view==='realvm')rvmMount()};
const _vSandbox7=vSandbox;vSandbox=function(){return `<div class="card rise rvmad"><b>New: Real Linux (beta).</b> Boot a real Linux kernel inside the app and practise on the real thing. <button class="btn small" data-go="realvm">Open Real Linux</button></div>`+_vSandbox7()};
const _vLabs7=vLabs;vLabs=function(){const h=_vLabs7();return h.replace(/(<\/h1>)/,`$1<div class="card rise rvmad"><b>Real Linux (beta):</b> a real kernel and shell, running inside the app, for free practice. <button class="btn small" data-go="realvm">Open</button></div>`)};
const _sixAct7v=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-rvmstart':rvmStart().then(()=>render());render();return;
  case 'px-rvmstop':rvmStop();render();return;
  case 'px-rvmtype':rvmType(d.c);return;
}return _sixAct7v(a,d,b)};

/* control channel: run a script as root in the VM without showing it in the terminal (graded labs, workbench) */
function rvmAgent(){return new Promise((ok,no)=>{if(RVM.agent)return ok();if(RVM.state==='err')return no(new Error(RVM.err));RVM.onAgent.push(ok);if(RVM.state==='off')rvmStart().then(()=>{if(RVM.state==='err')no(new Error(RVM.err))})})}
function rvmRun(cmd,ms){return new Promise((ok,no)=>{if(!RVM.agent||!RVM.emu)return no(new Error('Real Linux is not running'));const id=++RVM.seq;const t=setTimeout(()=>{RVM.wait.delete(id);ok({out:'(no answer from the VM after '+Math.round((ms||40000)/1000)+' seconds)',rc:254})},ms||40000);
  RVM.wait.set(id,r=>{clearTimeout(t);ok(r)});const bytes=new TextEncoder().encode(id+' '+wbB64(cmd)+'\n');RVM.emu.serial_send_bytes(1,bytes)})}
