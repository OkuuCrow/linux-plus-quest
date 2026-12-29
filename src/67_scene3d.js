/* ==== 6.0: small 3D scenes (lab server rooms, the museum, the pet) built from the same toon parts as the characters ==== */
const SC3=(function(){
  if(typeof THREE==='undefined'||!C3D.ok)return {ok:false};
  const T=THREE,{S,M}=C3D;const LBL=new Map();
  function label(text,o={}){const k=text+'|'+(o.c||'')+'|'+(o.bg||'')+'|'+(o.s||'');let tex=LBL.get(k);
    if(!tex){const cv=document.createElement('canvas'),x=cv.getContext('2d'),fs=40;x.font=`600 ${fs}px "Pixelify Sans","JetBrains Mono",monospace`;const w=Math.ceil(x.measureText(text).width)+28;cv.width=w;cv.height=fs+22;
      x.font=`600 ${fs}px "Pixelify Sans","JetBrains Mono",monospace`;if(o.bg!==false){x.fillStyle=o.bg||'rgba(24,15,8,.86)';x.beginPath();x.roundRect?x.roundRect(2,2,w-4,fs+18,8):x.rect(2,2,w-4,fs+18);x.fill();x.strokeStyle='#c9a44c';x.lineWidth=3;x.stroke()}
      x.fillStyle=o.c||'#f3e6c6';x.textBaseline='middle';x.fillText(text,14,(fs+22)/2+1);tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.userData={w:cv.width,h:cv.height};LBL.set(k,tex)}
    const sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));const h=o.s||.13;sp.scale.set(h*tex.userData.w/tex.userData.h,h,1);sp.renderOrder=5;return sp}
  function mount(canvas,o={}){const soft=C3D.soft;let R;try{R=new T.WebGLRenderer({canvas,antialias:!soft,alpha:true,powerPreference:'low-power'})}catch(e){return null}
    R.outputColorSpace=T.SRGBColorSpace;R.setClearColor(0,0);R.setPixelRatio(window.C3DPX?Math.max(.5,window.C3DPX*1.2):soft?Math.min(1,devicePixelRatio||1):Math.min(2,devicePixelRatio||1));
    const scene=new T.Scene();scene.add(new T.HemisphereLight(0xfff3dc,0x6a5038,1.55));const key=new T.DirectionalLight(0xfff0d6,1.9);key.position.set(-3,5,4);scene.add(key);const rim=new T.DirectionalLight(0xd9b26a,.9);rim.position.set(3,2.5,-3);scene.add(rim);
    const cam=new T.PerspectiveCamera(o.fov||34,1,.1,80);const root=new T.Group();scene.add(root);
    const c={R,scene,cam,root,canvas,yaw:o.yaw||0,pitch:o.pitch||.42,dist:o.dist||7,target:new T.Vector3(...(o.target||[0,.6,0])),yawLim:o.yawLim??.75,picks:[],t0:performance.now(),last:0,dirty:true,dead:false,onTick:null,onPick:o.onPick||null,hover:null,soft};
    const ray=new T.Raycaster(),mv=new T.Vector2();
    function place(){const w=canvas.clientWidth||400,h=canvas.clientHeight||240;if(canvas.width!==Math.round(w*R.getPixelRatio())||canvas.height!==Math.round(h*R.getPixelRatio())){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
      cam.position.set(c.target.x+Math.sin(c.yaw)*c.dist*Math.cos(c.pitch),c.target.y+Math.sin(c.pitch)*c.dist,c.target.z+Math.cos(c.yaw)*c.dist*Math.cos(c.pitch));cam.lookAt(c.target)}
    function hit(ev){const r=canvas.getBoundingClientRect();mv.set((ev.clientX-r.left)/r.width*2-1,-((ev.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,cam);const hs=ray.intersectObjects(c.picks,true);
      for(const h of hs){let o=h.object;while(o&&!o.userData.info)o=o.parent;if(o)return o}return null}
    let drag=null;
    canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:c.yaw,pitch:c.pitch,moved:false};canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;c.yaw=Math.max(-c.yawLim,Math.min(c.yawLim,drag.yaw-dx*.008));c.pitch=Math.max(.12,Math.min(1.05,drag.pitch+dy*.005));c.dirty=true;return}
      const o=hit(e);if(o!==c.hover){if(c.hover)c.hover.scale.multiplyScalar(1/1.06);c.hover=o;if(o)o.scale.multiplyScalar(1.06);canvas.style.cursor=o?'pointer':'grab';c.dirty=true}});
    canvas.addEventListener('pointerup',e=>{const was=drag;drag=null;if(was&&!was.moved){const o=hit(e);if(c.onPick)c.onPick(o?o.userData.info:null,e,o)}});
    canvas.addEventListener('pointerleave',()=>{if(c.hover){c.hover.scale.multiplyScalar(1/1.06);c.hover=null;c.dirty=true}});
    function frame(now){if(c.dead)return;if(!canvas.isConnected){if(!c.keep){c.dispose();return}requestAnimationFrame(frame);return}
      const still=document.hidden||!motionOn();const fps=c.soft?10:still?0:30;
      if(c.dirty||(fps&&now-c.last>1000/fps)){c.last=now;place();if(c.onTick&&!still)c.onTick((now-c.t0)/1000);R.render(scene,cam);c.dirty=false}requestAnimationFrame(frame)}
    c.dispose=()=>{c.dead=true;try{R.dispose();R.forceContextLoss()}catch(e){}};requestAnimationFrame(frame);return c}
  return {ok:true,T,S,M,label,mount}})();

/* ---------- lab server room: built live from the lab's simulated system ---------- */
const LS={c:null,cv:null,sig:'',parts:{},lab:null,cur:0,msgs:[]};
const LS_HOST={1:1,2:2,3:3,4:4,5:5,6:6,7:7};
function lsSpot(s,L){const out=[];const seen=new Set();for(const line of (L&&L.h||[]).slice(-3).reverse())for(const tk of line.split(/\s+/)){if(!/^(\/|~\/)/.test(tk))continue;const pth=abs(s,tk.replace(/[;'"]+$/,''));if(seen.has(pth)||pth===s.cwd)continue;const n=lget(s,pth);if(n){seen.add(pth);out.push([pth,n.t,n.m&0o7777,n.o,n.g,!!n.imm])}}return out.slice(0,4)}
function lsSig(s,L){const sv=Object.entries(s.svc).map(([k,v])=>[k,v.state,!!v.enabled]),dk=[];for(const [d,v] of Object.entries(s.disks))for(const [p,q] of Object.entries(v.parts))dk.push([p,q.size,q.fs||'',q.mp||'']);
  const cwd=get(s,s.cwd),fl=cwd&&cwd.t==='d'?Object.keys(cwd.ch).sort().slice(0,14).map(k=>{const n=cwd.ch[k];return [k,n.t,n.m&0o7777,n.o,n.g,!!n.imm]}):[];
  const users=Object.entries(s.users).filter(([k,u])=>u.uid>=1000).map(([k])=>[k,Object.entries(s.groups).filter(([g,v])=>v.m.includes(k)).map(([g])=>g).join(',')]);
  const ns=((get(s,'/etc/resolv.conf')||{}).c||'').match(/^nameserver\s+\S+/gm)||[];const hot=s.procs.filter(p=>+p.cpu>50).map(p=>p.pid);
  return {spot:lsSpot(s,L),sv,dk,fw:[s.fw.rt.svc.join(','),s.fw.rt.ports.join(',')],se:s.se,ns,cwd:s.cwd,fl,users,hot,cron:(s.cron||'').split('\n').filter(Boolean).length}}
function lsDiff(a,b){if(!a)return [];const m=[];const sa=Object.fromEntries(a.sv.map(x=>[x[0],x])),sb=Object.fromEntries(b.sv.map(x=>[x[0],x]));
  for(const [k,v] of Object.entries(sb)){const o=sa[k];if(!o)m.push(`New service ${k} is ${v[1]}`);else{if(o[1]!==v[1])m.push(`${k} is now ${v[1]}`);if(o[2]!==v[2])m.push(`${k} ${v[2]?'will':'will no longer'} start at boot`)}}
  const da=Object.fromEntries(a.dk.map(x=>[x[0],x]));for(const d of b.dk){const o=da[d[0]];if(o){if(!o[2]&&d[2])m.push(`${d[0]} now has a ${d[2]} filesystem`);if(o[3]!==d[3])m.push(d[3]?`${d[0]} is mounted on ${d[3]}`:`${d[0]} was unmounted`)}}
  if(a.fw.join()!==b.fw.join())m.push('The firewall rules changed');if(a.se!==b.se)m.push(`SELinux is now ${b.se}`);if(a.ns.join()!==b.ns.join())m.push(b.ns.length?'A DNS server is set':'No DNS server is set any more');
  if(a.cwd!==b.cwd)m.push(`You moved to ${b.cwd}`);else{const fa=Object.fromEntries(a.fl.map(x=>[x[0],x]));for(const f of b.fl){const o=fa[f[0]];if(!o)m.push(`${f[0]} appeared`);else{if(o[2]!==f[2])m.push(`${f[0]} permissions are now ${modeStr({t:f[1],m:f[2]})}`);if(o[3]!==f[3]||o[4]!==f[4])m.push(`${f[0]} now belongs to ${f[3]}:${f[4]}`);if(o[5]!==f[5])m.push(`${f[0]} is ${f[5]?'now immutable':'editable again'}`)}}
    for(const f of a.fl)if(!b.fl.some(x=>x[0]===f[0]))m.push(`${f[0]} is gone`)}
  const ua=Object.fromEntries(a.users);for(const [u,g] of b.users){if(!(u in ua))m.push(`New user ${u}`);else if(ua[u]!==g)m.push(`${u} is now in: ${g||'(no extra groups)'}`)}
  if(a.hot.length&&!b.hot.length)m.push('The CPU has cooled down');if(b.cron>a.cron)m.push('A scheduled job was added');return m.slice(0,3)}
function lsBuild(c,L){const {S,M,label,T}=SC3;const r=c.root;r.clear();c.picks=[];const s=L.sys,sg=lsSig(s,L),add=(o,info)=>{if(info){o.userData.info=info;c.picks.push(o)}r.add(o);return o};
  /* the room */
  r.add(S.box(7.4,.14,4.6,0x5a4430,[0,-.07,0],null,null,false));for(let i=-3;i<=3;i++)r.add(S.box(.02,.005,4.6,0x2a2018,[i,.005,0],null,null,false));
  r.add(S.box(7.4,2.9,.14,0x4a3626,[0,1.45,-2.3],null,null,false));for(const x of[-3.6,-1.2,1.2,3.6])r.add(S.box(.18,2.9,.2,0x2e2117,[x,1.45,-2.2]));r.add(S.box(7.4,.16,.24,0x2e2117,[0,2.84,-2.2]));
  for(const x of[-2.4,2.4]){r.add(S.cyl(.05,.07,.25,0x2e2117,[x,2.05,-2.12]));r.add(S.sph(.07,M(0xffb347,{glow:1}),[x,2.25,-2.1],[1,1.4,1],null,false))}
  /* server rack: one unit per service */
  const sv=sg.sv.slice(0,9),rh=Math.max(1.3,sv.length*.2+.3);const rack=add(S.rbox(1.05,rh,.7,.04,0x262b33,[-2.4,rh/2,-1.45]),{t:'Server rack',l:[`${sg.sv.length} services on this machine`],cmd:'systemctl list-units'});
  sv.forEach(([k,st,en],i)=>{const y=.25+i*.2;const u=add(S.box(.92,.16,.06,0x353b45,[-2.4,y,-1.08]),{t:`${k}.service`,l:[`State: ${st}`,`Starts at boot: ${en?'yes':'no'}`,(s.svc[k]||{}).desc||''],cmd:`systemctl status ${k}`});
    const col=st==='active'?0x4dd17a:st==='failed'?0xff4a3a:0x6a6a6a;const led=S.sph(.032,M(col,{glow:st!=='inactive'}),[.36,0,.04],null,null,false);led.userData.blink=st==='failed';u.add(led);if(en)u.add(S.sph(.02,M(0xe6c24a,{glow:1}),[.28,0,.04],null,null,false));
    const lb=label(k,{s:.19});lb.position.set(-.12,0,.05);u.add(lb)});
  if(sg.hot.length){const fan=new T.Group();fan.position.set(-2.4,rh+.12,-1.45);fan.add(S.cyl(.22,.22,.06,0x1c1f25));for(let i=0;i<4;i++){const b=S.box(.18,.01,.06,0xff5a3a,[0,.04,0],null,[0,i*Math.PI/2,0]);b.position.set(Math.cos(i*Math.PI/2)*.09,.04,Math.sin(i*Math.PI/2)*.09);fan.add(b)}
    fan.userData.spin=1;r.add(fan);const heat=add(S.sph(.32,M(0xff5a3a,{glow:1,op:.25}),[-2.4,rh+.25,-1.45],[1,.5,1],null,false),{t:'CPU is overheating',l:s.procs.filter(p=>+p.cpu>50).map(p=>`PID ${p.pid}: ${p.cmd} (${p.cpu}% CPU)`),cmd:'ps aux'});heat.userData.pulse=1}
  /* disk cabinet */
  const dk=sg.dk.slice(0,6);add(S.rbox(1.2,1.25,.6,.04,0x5a4330,[-.9,.63,-1.6]),{t:'Disks',l:dk.map(d=>`${d[0]}: ${d[1]}${d[2]?' '+d[2]:''}${d[3]?' on '+d[3]:''}`),cmd:'lsblk'});
  dk.forEach(([p,sz,fs,mp],i)=>{const x=-1.2+(i%2)*.6,y=.3+Math.floor(i/2)*.36;const col=mp?0x4aa8ff:fs?0xe6a040:0x6a6a6a;const b=add(S.rbox(.5,.26,.08,.02,0x2c2f36,[x,y,-1.28]),{t:`/dev/${p}`,l:[`Size: ${sz}`,fs?`Filesystem: ${fs}`:'No filesystem yet',mp?`Mounted on ${mp}`:'Not mounted'],cmd:mp?`df -h ${mp}`:'lsblk'});
    b.add(S.sph(.028,M(col,{glow:!!(mp||fs)}),[.19,.07,.05],null,null,false));const lb=label(mp?`${p} ${mp}`:p,{s:.16});lb.position.set(-.04,-.04,.06);b.add(lb)});
  /* firewall gate */
  for(const x of[.55,1.95])add(S.rbox(.3,1.7,.3,.04,0x7a7068,[x,.85,-1.5]),{t:'Firewall gate',l:[`Allowed services: ${sg.fw[0]||'none'}`,`Allowed ports: ${sg.fw[1]||'none'}`],cmd:'firewall-cmd --list-all'});
  r.add(S.rbox(1.8,.24,.36,.04,0x6a6058,[1.25,1.78,-1.5]));const allow=[...sg.fw[0].split(','),...sg.fw[1].split(',')].filter(Boolean).slice(0,5);
  allow.forEach((a,i)=>{const lb=label(a,{s:.17,c:'#c8ffd8',bg:'rgba(20,50,30,.9)'});lb.position.set(1.25,1.5-i*.16,-1.3);r.add(lb)});const glab=label('FIREWALL',{s:.19});glab.position.set(1.25,1.78,-1.3);r.add(glab);
  /* SELinux shield and DNS globe */
  const se=add(S.cyl(.26,.2,.06,M(s.se==='Enforcing'?0x3f9c6e:s.se==='Permissive'?0xe0a03a:0x8a5a4a),[.3,2.3,-2.2],null,[Math.PI/2,0,0]),{t:'SELinux',l:[`Mode: ${s.se}`],cmd:'getenforce'});se.add(S.tor(.24,.025,0xc9a447,[0,0,0],null,[Math.PI/2,0,0]));const sl=label('SELinux',{s:.17});sl.position.set(0,-.3,.1);se.add(sl);
  const okdns=sg.ns.length>0;const gl=add(S.sph(.2,M(0x3a6a9a),[2.75,1.05,-1.5]),{t:'Name resolution (DNS)',l:okdns?sg.ns:['No DNS server set in /etc/resolv.conf'],cmd:'cat /etc/resolv.conf'});gl.add(S.tor(.24,.02,M(okdns?0x4dd17a:0xff4a3a,{glow:1}),[0,0,0],null,[Math.PI/2.4,0,0],false));r.add(S.cyl(.08,.14,.85,0x5a4330,[2.75,.43,-1.5]));
  const dl=label(okdns?'DNS ok':'DNS missing',{s:.16,c:okdns?'#c8ffd8':'#ffd0c8'});dl.position.set(2.75,1.38,-1.5);r.add(dl);
  /* clock: scheduled jobs */
  const ck=add(S.cyl(.22,.22,.05,0xe9dcc0,[-.9,2.2,-2.2],null,[Math.PI/2,0,0]),{t:'Scheduled jobs',l:sg.cron?(s.cron||'').split('\n').filter(Boolean).slice(0,4):['No cron jobs yet'],cmd:'crontab -l'});ck.add(S.tor(.22,.025,0xc9a447,[0,0,0],null,[Math.PI/2,0,0]));
  const hand=S.box(.02,.15,.01,0x2a1c12,[0,.06,.04],null,null,false);hand.userData.clock=1;ck.add(hand);if(sg.cron){const cb=label(`${sg.cron} job${sg.cron>1?'s':''}`,{s:.15});cb.position.set(0,-.3,.05);ck.add(cb)}
  /* files in the current folder, as crates */
  const fl=sg.fl,cols=7;const pl=label(sg.cwd==='/home/student'?'~ (your home folder)':sg.cwd,{s:.2,c:'#ffe9a8'});pl.position.set(-1.5,.62,.15);r.add(pl);
  fl.forEach(([k,t,m,o,g,imm],i)=>{const x=-2.3+(i%cols)*.5,z=.45+Math.floor(i/cols)*.55;const dir=t==='d',exe=!dir&&(m&0o111),none=(m&0o777)===0;
    const col=dir?0x8a6a42:none?0x5a5a5a:exe?0x4e8a52:k.startsWith('.')?0x8a8a9a:0xb08850;const sz=dir?.4:.3;
    const cr=add(S.rbox(sz,sz*.8,sz,.03,col,[x,sz*.4,z]),{t:(dir?'Folder ':'File ')+k,l:[`${modeStr({t,m})}  ${o}:${g}`,dir?'A folder':exe?'Executable (runs as a program)':none?'No permissions at all':'A regular file',imm?'Immutable: even root cannot change it':'',m&0o4000?'setuid: runs with its owner\'s powers':'',m&0o2000?'setgid: new files join its group':''].filter(Boolean),cmd:`ls -l${dir?'d':''} ${k}`});
    if(imm)for(const yy of[-.1,.1])cr.add(S.box(sz*1.05,.03,sz*1.05,0x9aa0aa,[0,yy*sz*2,0]));if(m&0o6000)cr.add(S.box(sz*1.04,.04,sz*.2,0xc0392b,[0,sz*.4,0]));if(none)cr.add(S.box(.08,.1,.02,0xd6b04a,[0,0,sz/2+.02]));
    const lb=label(k.length>12?k.slice(0,11)+'…':k,{s:.16});lb.position.set(0,sz*.4+.13,0);cr.add(lb)});
  if(!fl.length){const e=label('(empty)',{s:.15,bg:false,c:'#cbbd9c'});e.position.set(-1.2,.15,.7);r.add(e)}
  /* spotlight shelf: things your last commands pointed at */
  if(sg.spot.length){r.add(S.rbox(2.2,.12,.8,.03,0x7a5a3a,[1.0,.06,1.0]));const sl=label('Just used',{s:.15,c:'#ffe9a8'});sl.position.set(1.0,.95,1.0);r.add(sl);
    sg.spot.forEach(([pth,t,m,o,g,imm],i)=>{const x=.25+i*.5,dir=t==='d',sz=dir?.34:.26;const cr=add(S.rbox(sz,sz*.8,sz,.03,dir?0x8a6a42:(m&0o111)?0x4e8a52:0xb08850,[x,.12+sz*.4,1.0]),{t:pth,l:[`${modeStr({t,m})}  ${o}:${g}`,m&0o2000?'setgid: new files join its group':'',imm?'Immutable':''].filter(Boolean),cmd:`ls -l${dir?'d':''} ${pth}`});
      if(m&0o6000)cr.add(S.box(sz*1.04,.04,sz*.2,0xc0392b,[0,sz*.4,0]));const lb=label(pth.split('/').pop()||pth,{s:.14});lb.position.set(0,sz*.4+.14,0);cr.add(lb);const pm=label(modeStr({t,m}),{s:.11,c:'#c8ffd8'});pm.position.set(0,-.02,sz/2+.03);cr.add(pm)})}
  /* users as little pawns */
  sg.users.slice(0,5).forEach(([u,g],i)=>{const x=2.0+(i%3)*.42,z=.5+Math.floor(i/3)*.5;const p=add(new T.Group(),{t:`User ${u}`,l:[`UID ${s.users[u].uid}`,`Groups: ${g||'(only their own)'}`],cmd:`id ${u}`});p.position.set(x,0,z);
    p.add(S.cyl(.11,.14,.3,[0x6e1f26,0x2f6b5e,0x5a4a8a,0x7a5a2a,0x3a5a8a][i],[0,.15,0]));p.add(S.sph(.1,0xe8c9a0,[0,.38,0]));const lb=label(u,{s:.17});lb.position.set(0,.6,0);p.add(lb);p.userData.bob=i;r.add(p)});
  /* the dungeon's guardian */
  const d=L.def.d,host=LS_HOST[d]||0;try{const B=C3D.BUILD[host];if(B){const rig=B();rig.root.scale.setScalar(.55);rig.root.position.set(2.9,0,.2);rig.root.rotation.y=-.9;const h=add(rig.root,{t:CREW[host].name,l:['Your guide for this dungeon.','Stuck? Open a hint in the quest log.'],cmd:null});h.userData.rig=rig;LS.host=rig}}catch(e){}
  c.dirty=true}
function labSceneSync(){const L=V.lab;const box=document.querySelector('.labscene');if(!box||!L||!SC3.ok||P.set.lab3d===false){return}
  if(!LS.cv){LS.cv=document.createElement('canvas');LS.cv.className='sc3';LS.cv.setAttribute('role','img')}
  if(LS.cv.parentNode!==box)box.prepend(LS.cv);
  if(!LS.c){LS.c=SC3.mount(LS.cv,{dist:5.6,pitch:.42,target:[0,.7,-.5],fov:42,yawLim:.7,onPick:lsPick});if(!LS.c){box.classList.add('noscene');return}LS.c.keep=true;LS.c.onTick=lsTick}
  const sg=lsSig(L.sys,L),str=JSON.stringify(sg);if(LS.lab!==L){LS.lab=L;LS.prev=null;LS.cur=L.cur;LS.sig=''}
  if(str!==LS.sig){const msgs=lsDiff(LS.prev,sg);LS.prev=sg;LS.sig=str;lsBuild(LS.c,L);if(msgs.length){LS.msgs=msgs;const m=box.querySelector('.scmsg');if(m){m.innerHTML=msgs.map(x=>`<span>${px('star',10)} ${esc(x)}</span>`).join('');m.classList.remove('show');void m.offsetWidth;m.classList.add('show')}}}
  if(L.cur>LS.cur){LS.cur=L.cur;LS.cheer=performance.now()}
  LS.cv.setAttribute('aria-label',`3D view of the lab server: ${sg.sv.map(x=>x[0]+' '+x[1]).join(', ')}. Current folder ${sg.cwd} with ${sg.fl.length} items.`);LS.c.dirty=true}
function lsTick(t){const c=LS.c;c.root.traverse(o=>{const u=o.userData;if(u.blink)o.visible=Math.floor(t*2.5)%2===0;if(u.spin)o.rotation.y=t*14;if(u.pulse)o.scale.setScalar(1+Math.sin(t*5)*.08);if(u.bob!==undefined)o.position.y=Math.abs(Math.sin(t*1.6+u.bob))*.03;if(u.clock)o.parent.rotation.z=-t*.3});
  const h=LS.host;if(h){const ch=LS.cheer&&performance.now()-LS.cheer<1800;h.root.position.y=ch?Math.abs(Math.sin(t*9))*.12:Math.sin(t*1.5)*.01;if(h.armR)h.armR.rotation.z=ch?2.6+Math.sin(t*14)*.3:.1;if(h.armL)h.armL.rotation.z=ch?-2.6-Math.sin(t*14)*.3:-.1}}
function lsPick(info,e){const pop=document.querySelector('.labscene .scpop');if(!pop)return;if(!info){pop.hidden=true;return}
  const box=pop.parentNode.getBoundingClientRect();pop.innerHTML=`<b>${esc(info.t)}</b>${info.l.filter(Boolean).map(x=>`<div class="small">${esc(x)}</div>`).join('')}${info.cmd?`<button class="btn small" data-act="px-lscmd" data-cmd="${esc(info.cmd)}">Put <code>${esc(info.cmd)}</code> in the terminal</button>`:''}<button class="x" data-act="px-lsclose" aria-label="Close">×</button>`;
  pop.hidden=false;const x=Math.min(box.width-250,Math.max(6,e.clientX-box.left+10)),y=Math.min(box.height-20,Math.max(6,e.clientY-box.top-10));pop.style.left=x+'px';pop.style.top=y+'px'}
