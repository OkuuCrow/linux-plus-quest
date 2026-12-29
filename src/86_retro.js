/* ==== 8.1: retro RPG interface ====
   Window styles (16-bit, 8-bit, pastel, stone, terminal, parchment), pixel cursors, arrow-key menus,
   square-wave menu sounds, text speed, a title screen, a battle flash and low-resolution 3D. See docs/RETRO_UI.md. */
const SKINS=[
 {id:'s16',n:'16-bit',d:'Blue windows, a pointing hand. Like 90s console RPGs.'},
 {id:'s8',n:'8-bit',d:'Black windows, white borders, a triangle cursor.'},
 {id:'pastel',n:'Pastel',d:'Patterned windows in five flavours.'},
 {id:'stone',n:'Stone',d:'Carved stone and gold, like late-90s PC RPGs.'},
 {id:'term',n:'Terminal',d:'Phosphor text on a black screen.'},
 {id:'parch',n:'Parchment',d:'Walnut and parchment, the 8.0 look.'}];
const FLAVORS=[['plain','Plain'],['mint','Mint'],['berry','Berry'],['lemon','Lemon'],['cocoa','Cocoa']];
const PHOSPHORS=[['green','Green'],['amber','Amber'],['white','White']];
const TSPEEDS=[['slow','Slow',28],['normal','Normal',60],['fast','Fast',150],['instant','Instant',0]];
function rwSkin(){const s=P.set.skin||'s16';return s==='parch'?null:s}
/* ---- one-time move to 8.1: the retro look becomes the default, explicit reading-font choices are kept ---- */
(function(){const S=P.set;if(S.skinV!==1){S.skinV=1;if(!S.skin)S.skin='s16';if(!S.font||S.font==='book'||(S.font==='atk'&&S.fontV!==2))S.font='era';S.fontV=2;if(S.title===undefined)S.title=true;if(!S.tspeed)S.tspeed='normal';try{save()}catch(e){}}})();
/* ---- pixel cursors drawn from tiny maps ---- */
const RW_MAPS={hand:['................','..OOOO..........','.OWWWWO.........','.OWWWWWOOOOOOOO.','.OWWWWWWWWWWWWWO','.OWWWWWOOOOOOOO.','.OWWWWWWWWO.....','.OWWWWWWWWO.....','.OGWWWWWWGO.....','..OGGGGGGO......','...OOOOOO.......'],
 tri:['O.........','OWO.......','OWWWO.....','OWWWWWO...','OWWWWWWWO.','OWWWWWO...','OWWWO.....','OWO.......','O.........'],
 arrow:['..OO........','..OWOO......','..OWWWOO....','OOOWWWWWOO..','OWWWWWWWWWO.','OOOWWWWWOO..','..OWWWOO....','..OWOO......','..OO........'],
 caret:['WW......','.WW.....','..WW....','...WW...','..WW....','.WW.....','WW......']};
function rwPix(map,pal){const h=map.length,w=map[0].length;let r='';map.forEach((row,y)=>{for(let x=0;x<w;x++){const c=pal[row[x]];if(c)r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`}});
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${r}</svg>`)}")`}
function rwCursor(skin){const cs=getComputedStyle(document.documentElement);
  if(skin==='s8')return rwPix(RW_MAPS.tri,{O:'#000',W:'#fcfcfc'});
  if(skin==='stone')return rwPix(RW_MAPS.arrow,{O:'#1a1208',W:'#ecd18a'});
  if(skin==='term')return rwPix(RW_MAPS.caret,{W:(cs.getPropertyValue('--ph')||'#3cff6e').trim()||'#3cff6e'});
  if(skin==='pastel')return rwPix(RW_MAPS.hand,{O:'#000',W:(cs.getPropertyValue('--pb')||'#fff').trim()||'#fff',G:'#999'});
  return rwPix(RW_MAPS.hand,{O:'#000',W:'#fff',G:'#b8bccc'})}
/* ---- apply the style ---- */
const _applySet81=applySet;applySet=function(){const r=_applySet81.apply(this,arguments);const root=document.documentElement,S=P.set,sk=rwSkin();
  if(sk){root.setAttribute('data-skin',sk)}else root.removeAttribute('data-skin');
  if(sk==='pastel')root.setAttribute('data-flavor',S.flavor||'plain');else root.removeAttribute('data-flavor');
  if(sk==='term')root.setAttribute('data-phosphor',S.phos||'green');else root.removeAttribute('data-phosphor');
  if(sk&&S.crt)root.setAttribute('data-crt','1');else root.removeAttribute('data-crt');
  if(sk==='s16'&&S.wc)root.style.setProperty('--wc',S.wc);else root.style.removeProperty('--wc');
  const era=S.font==='era'||!S.font;
  if(sk&&era){const f=sk==='term'?"'VT323',monospace":sk==='stone'?"'Alegreya',Georgia,serif":"'DotGothic16','Press Start 2P',monospace";root.style.setProperty('--body',f);root.style.setProperty('--pix',sk==='stone'?"'Alegreya SC',Georgia,serif":f)}
  else if(sk&&S.font!=='sys')root.style.setProperty('--pix',sk==='term'?"'VT323',monospace":"'DotGothic16',monospace");
  if(!sk&&era){root.style.setProperty('--body',"'Alegreya',Georgia,serif")}
  if(sk){try{root.style.setProperty('--cursor',rwCursor(sk))}catch(e){}}else root.style.removeProperty('--cursor');
  window.C3DPX=sk&&sk!=='stone'?.36:0;
  return r};
/* ---- square-wave menu sounds ---- */
let RWAC=null;
function rwTone(seq,type){if(!P.set.sound||P.set.quiet||!rwSkin())return;try{RWAC=RWAC||new (window.AudioContext||window.webkitAudioContext)();let t=RWAC.currentTime;
  for(const [f,d] of seq){const o=RWAC.createOscillator(),g=RWAC.createGain();o.type=type||'square';o.frequency.value=f;g.gain.setValueAtTime(.035,t);g.gain.setValueAtTime(.0001,t+d);o.connect(g).connect(RWAC.destination);o.start(t);o.stop(t+d+.01);t+=d}}catch(e){}}
const RWSFX={move:()=>rwTone([[1320,.03]]),ok:()=>rwTone([[880,.04],[1320,.06]]),back:()=>rwTone([[660,.04],[440,.06]]),bad:()=>rwTone([[180,.12]],'sawtooth'),battle:()=>rwTone([[523,.06],[659,.06],[784,.06],[1047,.12]])};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,[data-go],[data-act]');if(!b||b.disabled)return;
  if(/leave|close|back|quit|cancel|(^|-)no$/.test(b.dataset.act||''))RWSFX.back();else RWSFX.ok()},true);
/* ---- arrow keys move the cursor between choices; Escape goes back ---- */
const RW_FOC='#app button:not([disabled]),#app a[href],#app [tabindex="0"],#app select,.sidebar button,.modal button:not([disabled])';
function rwVisible(el){const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden'}
function rwMove(dir){const cur=document.activeElement;const modal=document.getElementById('modal');let all=[...document.querySelectorAll(modal?'.modal button:not([disabled]),.modal [tabindex="0"]':RW_FOC)];const vis=all.filter(rwVisible);const nolayout=!vis.length&&all.length&&all.every(e=>!e.getBoundingClientRect().width);all=nolayout?all:vis;if(!all.length)return false;
  if(nolayout&&cur&&all.includes(cur)){const i=all.indexOf(cur),n=all[dir==='down'||dir==='right'?i+1:i-1];if(!n)return false;n.focus();RWSFX.move();return true}
  if(!cur||cur===document.body||!all.includes(cur)){const first=modal?all[0]:(all.find(x=>x.closest('#app'))||all[0]);first.focus();first.scrollIntoView({block:'nearest'});RWSFX.move();return true}
  const a=cur.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs=1e9;
  for(const el of all){if(el===cur)continue;const b=el.getBoundingClientRect(),bx=b.left+b.width/2,by=b.top+b.height/2,dx=bx-ax,dy=by-ay;
    let main,side;if(dir==='down'){if(b.top<a.bottom-4)continue;main=dy;side=Math.abs(dx)}else if(dir==='up'){if(b.bottom>a.top+4)continue;main=-dy;side=Math.abs(dx)}
    else if(dir==='right'){if(b.left<a.right-4||Math.abs(dy)>Math.max(a.height,b.height))continue;main=dx;side=Math.abs(dy)}else{if(b.right>a.left+4||Math.abs(dy)>Math.max(a.height,b.height))continue;main=-dx;side=Math.abs(dy)}
    const s=main+side*2.5;if(s<bs){bs=s;best=el}}
  if(!best&&(dir==='down'||dir==='right')){const i=all.indexOf(cur);best=all[i+1]||null}if(!best&&(dir==='up'||dir==='left')){const i=all.indexOf(cur);best=all[i-1]||null}
  if(!best)return false;best.focus();best.scrollIntoView({block:'nearest'});RWSFX.move();return true}
document.addEventListener('keydown',e=>{if(!rwSkin()||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;const t=e.target;
  if(t&&(t.matches&&t.matches('input,textarea,select,[contenteditable],[contenteditable] *')||t.closest&&t.closest('.xterm,#rvmslot,.term')))return;
  if(['examday','arcade','realvm'].includes(V.view)&&e.key.startsWith('Arrow'))return;
  const dir={ArrowDown:'down',ArrowUp:'up',ArrowLeft:'left',ArrowRight:'right'}[e.key];
  if(dir){if(rwMove(dir))e.preventDefault();return}
  if(e.key==='Escape'&&!document.getElementById('modal')&&V.view!=='title'&&typeof lpqBack==='function'){if(lpqBack()!==false)RWSFX.back()}});
/* ---- text speed for message windows ---- */
typewrite=function(){finishType();const els=[...document.querySelectorAll('#app .tw, .modal .tw')].slice(0,2);if(!els.length)return;const sp=TSPEEDS.find(x=>x[0]===(P.set.tspeed||'normal'))||TSPEEDS[1];if(!sp[2])return;
  const nodes=[];for(const el of els){el.closest('.dlg')?.classList.add('typing');const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))nodes.push([n,n.nodeValue])}
  TW.nodes=nodes;nodes.forEach(([n])=>n.nodeValue='');const per=Math.max(1,Math.round(sp[2]*.018));let i=0,ci=0;TW.running=true;
  TW.timer=setInterval(()=>{let k=per;while(k>0&&i<nodes.length){const [n,f]=nodes[i];const take=Math.min(k,f.length-ci);n.nodeValue=f.slice(0,ci+take);ci+=take;k-=take;TW.ch=f[ci-1];if(ci>=f.length){i++;ci=0}}if(i>=nodes.length)finishType()},18)};
/* ---- battle flash when a battle starts ---- */
const _go81=go;go=function(v,...rest){const from=V.view;const r=_go81.call(this,v,...rest);
  if(from==='title'&&typeof NAVSTACK!=='undefined'){for(let i=NAVSTACK.length-1;i>=0;i--)if(NAVSTACK[i]==='title')NAVSTACK.splice(i,1)}
  if(rwSkin()&&v==='practice'&&from!=='practice'&&V.quiz&&P.set.fx!=='simple'&&!P.set.quiet&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){const f=document.createElement('div');f.className='rw-battle';document.body.append(f);setTimeout(()=>f.remove(),600);RWSFX.battle()}
  return r};
/* ---- title screen ---- */
function vTitle(){const cont=(P.xp||0)>0||Object.keys(P.lessons||{}).length>0;
  return `<div class="rw-title" role="dialog" aria-label="Title screen"><div><p class="logo">LINUX+<br>QUEST</p><p class="sub">A study of the Linux realm</p>
<div class="menu" role="menu"><button role="menuitem" class="on" data-act="px-rwstart">${cont?'Continue':'New game'}</button><button role="menuitem" data-act="px-rwopts">Options</button></div>
<p class="press">PRESS ENTER</p></div><p class="foot">v${typeof APPVER!=='undefined'?APPVER:''} · ${new Date().getFullYear()} Jacob Holby · Not affiliated with CompTIA or Red Hat</p></div>`}
const _render81=render;render=function(){document.body.classList.toggle('rw-titlemode',V.view==='title');const r=_render81.apply(this,arguments);
  if(V.view==='title')setTimeout(()=>{const b=document.querySelector('.rw-title .menu button');if(b&&document.activeElement!==b)b.focus()},30);return r};
if(rwSkin()&&P.set.title!==false&&V.view==='home')V.view='title';
/* ---- Options: window style ---- */
function rwSwatch(id){const m={s16:'background:linear-gradient(#4858d0,#2838b0 25%,#101850);border:3px solid #f0f0f8;border-radius:6px;box-shadow:0 0 0 2px #000',
  s8:'background:#000;border:4px solid #fff;border-radius:10px;box-shadow:0 0 0 2px #000',pastel:'background:repeating-conic-gradient(#1d5a50 0 25%,#174a42 0 50%) 0 0/8px 8px;border:4px solid #c8f4e4;border-radius:8px;box-shadow:0 0 0 2px #000',
  stone:'background:linear-gradient(#58544d,#2e2b27);border:4px solid;border-color:#d8b45c #7a6230 #5a4820 #c9a44c;border-radius:2px',term:'background:#010a03;border:2px solid #3cff6e;box-shadow:0 0 8px rgba(60,255,110,.35)',
  parch:'background:linear-gradient(#efe1c0,#dec795);border:4px double #8a6a3e'};return m[id]}
const _vSet81=vSettings;vSettings=function(){const h=_vSet81(),S=P.set,cur=S.skin||'s16';const b=(k,v,l)=>`<button class="btn small ${String(S[k])===String(v)?'':'alt'}" data-act="set" data-k="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${l}</button>`;
  const wc=S.wc||'#2838b0',rgb=[1,3,5].map(i=>parseInt(wc.slice(i,i+2),16));
  const extra=cur==='s16'?`<div class="optrow"><h2>Window colour</h2><div>${['R','G','B'].map((c,i)=>`<label class="rgbrow small"><span>${c}</span><input type="range" min="0" max="255" step="8" value="${rgb[i]}" data-rgb="${i}" aria-label="${['Red','Green','Blue'][i]}"><output>${rgb[i]}</output></label>`).join('')}<div class="row" style="margin-top:6px"><button class="btn small alt" data-act="px-rwwc">Reset to blue</button></div></div></div>`
   :cur==='pastel'?`<div class="optrow"><h2>Flavour</h2><div><div class="row">${FLAVORS.map(([v,l])=>b('flavor',v,l)).join('')}</div></div></div>`
   :cur==='term'?`<div class="optrow"><h2>Phosphor</h2><div><div class="row">${PHOSPHORS.map(([v,l])=>b('phos',v,l)).join('')}</div></div></div>`:'';
  const sec=`<div class="card titled rise"><span class="wtitle">Window style</span><div class="skinpick">${SKINS.map(k=>`<button class="skinopt" data-act="set" data-k="skin" data-v="${k.id}" aria-pressed="${cur===k.id}"><span class="sw" style="${rwSwatch(k.id)}"></span><span class="nm">${k.n}</span><span class="ds">${k.d}</span></button>`).join('')}</div>
${extra}<div class="optrow"><h2>Text speed</h2><div><div class="row">${TSPEEDS.map(([v,l])=>b('tspeed',v,l)).join('')}</div><p class="small muted" style="margin:6px 0 0">How fast the crew's messages type out. Any key or click shows the rest at once.</p></div></div>
<div class="optrow"><h2>Title screen</h2><div><div class="row">${b('title',true,'On')}${b('title',false,'Off')}</div><p class="small muted" style="margin:6px 0 0">Shows Continue and Options when the app starts.</p></div></div>
<div class="optrow"><h2>CRT lines</h2><div><div class="row">${b('crt',true,'On')}${b('crt',false,'Off')}</div><p class="small muted" style="margin:6px 0 0">Faint scanlines like an old television. Terminal always has them.</p></div></div></div>`;
  let out=h.replace('<h1>Options</h1>','<h1>Options</h1>'+sec);
  out=out.replace(/(<button class="btn [^"]*" data-act="set" data-k="font" data-v="book")/,`<button class="btn ${S.font==='era'?'':'alt'}" data-act="set" data-k="font" data-v="era" aria-pressed="${S.font==='era'}">Era font</button>$1`);
  return out};
document.addEventListener('input',e=>{const t=e.target;if(!t||t.dataset.rgb===undefined)return;const S=P.set;const wc=S.wc||'#2838b0';const v=[1,3,5].map(i=>parseInt(wc.slice(i,i+2),16));v[+t.dataset.rgb]=+t.value;
  S.wc='#'+v.map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,'0')).join('');document.documentElement.style.setProperty('--wc',S.wc);const o=t.parentElement.querySelector('output');if(o)o.textContent=t.value});
document.addEventListener('change',e=>{if(e.target&&e.target.dataset&&e.target.dataset.rgb!==undefined)save()});
const _sixAct81=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-rwstart':go('home');return;
  case 'px-rwopts':go('settings');return;
  case 'px-rwwc':P.set.wc='#2838b0';save();applySet();render();return;
}return _sixAct81(a,d,b)};
document.addEventListener('focusin',e=>{const m=e.target.closest&&e.target.closest('.rw-title .menu');if(m){m.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===e.target))}});
document.addEventListener('keydown',e=>{if(V.view==='title'&&(e.key==='Enter'||e.key===' ')&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.rw-title .menu'))){e.preventDefault();go('home')}});
/* ---- battle: classic status windows under the battlefield ---- */
const _arena81=arena;arena=function(Q,it){const h=_arena81(Q,it);if(!rwSkin())return h;const q=it.q,boss=Q.kind==='boss',exam=Q.kind==='exam',cd=boss?+Q.d:q.d;const L=lvl(P.xp),mp=Q.mp||0,hp=100-pct(Q.ok,Q.list.length);
  const foeName=exam?'Grand Tournament':boss?CREW[cd].name:MON[cd].n;const ally=boss||exam?0:cd;
  const row=(n,a,b)=>`<div class="rwrow"><span class="rwn">${esc(n)}</span><span class="rwv">${a}</span><span class="rwv">${b}</span></div>`;
  return h+`<div class="rwband" aria-hidden="true"><div class="rwfoes">${row(foeName,`HP ${String(hp).padStart(3)}%`,`${Q.list.length-Q.i} left`)}</div><div class="rwparty">${row(P.name||'You',`LV ${L.n}`,`MP ${mp}/6`)}${ally?row(CREW[ally].name,`COMBO ${Q.combo||0}`,Q.combo>=5?'FEVER':''):row(CREW[0].name,`COMBO ${Q.combo||0}`,'')}</div></div>`};
(function(){if(typeof document==='undefined'||!document.body)return;const d=document.createElement('div');d.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="rwposter" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="discrete" tableValues="0 .2 .4 .6 .8 1"/><feFuncG type="discrete" tableValues="0 .2 .4 .6 .8 1"/><feFuncB type="discrete" tableValues="0 .2 .4 .6 .8 1"/></feComponentTransfer></filter></svg>';document.body.append(d.firstChild)})();
/* ---- fanfares: level up, victory, celebrations ---- */
RWSFX.level=()=>rwTone([[523,.08],[659,.08],[784,.08],[1047,.08],[784,.08],[1047,.24]]);
RWSFX.win=()=>rwTone([[784,.1],[784,.1],[784,.1],[784,.3],[622,.3],[698,.3],[784,.12],[698,.08],[784,.4]]);
const _addXP81=addXP;addXP=function(n,msg){const before=lvl(P.xp).n;const r=_addXP81.apply(this,arguments);if(lvl(P.xp).n>before)RWSFX.level();return r};
const _render81b=render;render=function(){const r=_render81b.apply(this,arguments);const Q=V.quiz;if(V.view==='practice'&&Q&&Q.mode==='end'&&!Q.__rwfan){Q.__rwfan=1;if(Q.ok>=Math.ceil((Q.list||[]).length*.6))RWSFX.win()}return r};
