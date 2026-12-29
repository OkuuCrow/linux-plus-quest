const VIEWS={title:()=>vTitle(),rhexam:()=>vRhExam(),community:()=>vCommunity(),anki:()=>vAnki(),explain:()=>vExplain(),studyroom:()=>vStudyRoom(),cases:()=>vCases(),distros:()=>vDistros(),workbench:()=>vWorkbench(),classroom:()=>vClass(),install:()=>vInstall(),realvm:()=>vRealVM(),drills:()=>vDrills(),deepcards:()=>vDeepCards(),cheat:()=>vCheat(),examday:()=>vExamDay(),syllabus:()=>vSyllabus(),plan:()=>vPlan(),journal:()=>vJournal(),spellbook:()=>vSpellbook(),report:()=>vReport(),packs:()=>vPacks(),buddy:()=>vBuddy(),museum:()=>vMuseum(),jobs:()=>vJobs(),campaign:()=>vCampaign(),helpdesk:()=>vHelpdesk(),kits:()=>vKits(),rhcsa:()=>vRhcsa(),library:()=>vLibrary(),flags:()=>vFlags(),builder:()=>vBuilder(),certforge:()=>vCertforge(),pbq:()=>vPbq(),sandbox:()=>vSandbox(),arcade:()=>vArcade(),home:vHome,map:vMap,learn:vLearn,practice:vPractice,labs:vLabs,trophies:vTrophies,settings:vSettings,capsules:vCapsules,collection:vCollection};
let lastKey=null;
/* typewriter for dialog boxes: reveals text node by node; click or any key finishes it */
const TW={running:false,timer:null,nodes:[]};
function finishType(){clearInterval(TW.timer);for(const [n,full] of TW.nodes)n.nodeValue=full;TW.nodes=[];TW.running=false;document.querySelectorAll('.dlg.typing').forEach(d=>d.classList.remove('typing'))}
function typewrite(){finishType();const els=[...document.querySelectorAll('#app .tw, .modal .tw')].slice(0,2);if(!els.length)return;const nodes=[];
  for(const el of els){el.closest('.dlg')?.classList.add('typing');const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))nodes.push([n,n.nodeValue])}
  TW.nodes=nodes;nodes.forEach(([n])=>n.nodeValue='');const total=nodes.reduce((s,[,f])=>s+f.length,0);const step=Math.max(1,Math.ceil(total/70));let i=0,ci=0;TW.running=true;
  TW.timer=setInterval(()=>{let k=step;while(k>0&&i<nodes.length){const [n,f]=nodes[i];const take=Math.min(k,f.length-ci);n.nodeValue=f.slice(0,ci+take);ci+=take;k-=take;TW.ch=f[ci-1];if(ci>=f.length){i++;ci=0}}if(i>=nodes.length)finishType()},18)}
function render(){const key=V.view+'|'+(V.lesson||'')+'|'+(V.lab?V.lab.def.id+V.lab.gen:'')+'|'+(V.quiz?V.quiz.mode+V.quiz.i:'')+'|'+(V.view==='arcade'&&V.ar?[V.ar.g,V.ar.i,V.ar.res,V.ar.n,V.ar.state,V.ar.fin].join(','):'');const changed=key!==lastKey;lastKey=key;
  const doit=()=>{document.querySelectorAll('.nb').forEach(b=>b.setAttribute('aria-current',b.dataset.go===V.view?'page':'false'));
    $app.classList.toggle('still',!changed);$app.innerHTML=VIEWS[V.view]();paintHeader();paintNav();paintWallet();
    if(V.view==='museum')museumSync();if(V.view==='home')petSync();
    if(V.view==='sandbox'&&V.sb){V.sb.seen=V.sb.seen||0;sbPaint();const c=document.getElementById('cmd');c&&c.focus({preventScroll:true})}
    if(V.view==='labs'&&V.lab){labPaint();const c=document.getElementById('cmd');c&&c.focus({preventScroll:true})}
    if(changed&&motionOn())typewrite();else finishType()};
  if(changed&&document.startViewTransition&&motionOn()&&document.visibilityState==='visible'){try{const vt=document.startViewTransition(doit);setTimeout(()=>{try{vt.skipTransition()}catch(e){}},650)}catch(e){doit()}}else doit()}
function doQuest(q){if(q.k==='learn')go('learn',q.id);else if(q.k==='labs')go('labs',q.id);else{V.lastQ=q.d;startQuiz('quiz',q.d,5);go('practice',1)}}
document.addEventListener('click',e=>{if(e.target.closest('.dlg')&&TW.running){finishType();return}const g=e.target.closest('[data-go]');if(g){closeModal();go(g.dataset.go,g.dataset.x);return}
  const b=e.target.closest('[data-act]');if(!b){if(e.target.closest('#term')){const c=document.getElementById('cmd');c&&c.focus()}return}
  const a=b.dataset.act,d=b.dataset,Q=V.quiz;
  if(a.startsWith('px-')){plusAct(a,d,b);return}
  switch(a){
  case 'quest':doQuest(quests()[+d.i]);break;
  case 'skill':useSkill(d.s);break;
  case 'qc':qcPick(+d.n,+d.k);break;
  case 'node':go(d.k,d.id);break;
  case 'region':V.mapsel=+d.d;go('map');setTimeout(()=>{const r=document.getElementById('regpanel');r&&r.scrollIntoView({behavior:motionOn()?'smooth':'auto',block:'start'})},motionOn()?420:0);break;
  case 'mapreg':V.mapsel=+d.d;render();setTimeout(()=>{const r=document.getElementById('regpanel');r&&r.scrollIntoView({behavior:motionOn()?'smooth':'auto',block:'nearest'})},60);break;
  case 'go-home':go('home');break;
  case 'open-lesson':go('learn',d.id);break;
  case 'lesson-done':if(!P.lessons[d.id]){P.lessons[d.id]=1;save();addXP(20,'lesson');emit('lesson',{d:LESSONS.find(l=>l.id===d.id).d});checkBadges()}render();break;
  case 'quiz-region':V.lastQ=d.d;V.lastK='quiz';startQuiz('quiz',d.d,5);go('practice',1);break;
  case 'boss':V.lastQ=d.d;V.lastK='boss';startQuiz('boss',d.d,10);go('practice',1);break;
  case 'exam':{const t=document.getElementById('timed');V.timed=!!(t&&t.checked);V.lastK='exam';startQuiz('exam',0,90);render();window.scrollTo(0,0);break}
  case 'again':if(V.lastK==='exam')startQuiz('exam',0,90);else startQuiz(V.lastK||'quiz',V.lastQ??0,V.lastK==='boss'?10:5);render();window.scrollTo(0,0);break;
  case 'pick':if(Q.timed&&Date.now()>Q.end){finishQuiz();render();break}pick(+d.k);break;
  case 'qnext':if(Q.timed&&Date.now()>Q.end){finishQuiz();render();break}next();break;
  case 'qprev':Q.i=Math.max(0,Q.i-1);render();break;
  case 'cards':startCards();go('practice',1);break;
  case 'flip':if(!Q.flip){Q.flip=true;render()}break;
  case 'card-yes':{const c=Q.list[Q.i];P.cards[c.k]=Math.min(4,(P.cards[c.k]||0)+1);P.stats.cards++;Q.known++;Q.i++;Q.flip=false;addXP(3,'card');emit('card',{ok:1});checkBadges();render();break}
  case 'card-no':{const c=Q.list[Q.i];P.cards[c.k]=0;emit('card',{});P.stats.cards++;Q.i++;Q.flip=false;save();checkBadges();render();break}
  case 'open-lab':go('labs',d.id);break;
  case 'hint':if(V.lab.hints<3){V.lab.hints++;V.lab.used=true;P.stats.hints++;save();checkBadges()}labPaint();break;
  case 'lab-reset':{if(V.lab.def.ticket){ticketStart(V.lab.def.id);break}const g=(V.lab.gen||0)+1;V.lab=startLab(V.lab.def.id);V.lab.gen=g;render();break}
  case 'lab-next':{const i=LABS.findIndex(l=>l.id===V.lab.def.id);const n=LABS.slice(i+1).find(l=>!(P.labs[l.id]&&P.labs[l.id].done))||LABS[i+1];go('labs',n?n.id:null);break}
  case 'ed-save':edSave();break;
  case 'close-modal':closeModal();if(V.view==='capsules'||V.view==='collection'||V.view==='home')render();{const c=document.getElementById('cmd');c&&c.focus()}break;
  case 'set':P.set[d.k]=d.v==='true'?true:d.v==='false'?false:(['size','focusMin','breakMin','lh','ls','cap'].includes(d.k)?+d.v:d.v);save();applySet();render();break;
  case 'save-name':P.name=document.getElementById('pname').value.trim().slice(0,30);save();toast('Name saved');break;
  case 'backup':{const code=btoa(unescape(encodeURIComponent(JSON.stringify(P))));const box=document.getElementById('bk');
    box.innerHTML=`<textarea class="txt" style="max-width:100%;height:90px;margin-top:10px" readonly aria-label="Backup code">${code}</textarea>`;
    try{navigator.clipboard.writeText(code).then(()=>toast('Backup code copied'),()=>toast('Select the code and copy it'))}catch(err){toast('Select the code and copy it')}break}
  case 'restore-open':document.getElementById('bk').innerHTML=`<textarea class="txt" id="rcode" style="max-width:100%;height:90px;margin-top:10px" aria-label="Paste backup code"></textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="restore">Restore</button></div>`;break;
  case 'restore':try{const x=JSON.parse(decodeURIComponent(escape(atob(document.getElementById('rcode').value.trim()))));if(x.v!==2)throw 0;P=Object.assign(JSON.parse(JSON.stringify(DEF)),x);P.set=Object.assign({},DEF.set,x.set);metaInit();save();applySet();toast('Progress restored');render()}catch(err){toast('That code did not work. Copy it again and paste the whole thing.')}break;
  case 'reset-ask':V.confirmReset=true;render();break;case 'reset-no':V.confirmReset=false;render();break;
  case 'reset-yes':{const s=P.set;P=JSON.parse(JSON.stringify(DEF));P.set=s;metaInit();save();V.confirmReset=false;render();break}
  case 'focus':toggleFocus();break;
  case 'pull':doPull(+d.n);break;
  case 'pull-again':closeModal();render();doPull(+d.n);break;
  case 'pull-skip':revealPull();break;
  case 'buy':if(shopBuy(d.id)){toast('Bought: '+ITEM[d.id].name,'tix');render()}break;
  case 'readcard':{const it=ITEM[d.id];modal(`<div class="lcard r${it.r}" style="--rr:${RAR[it.r].c};font-size:1.1em"><span class="tag" style="color:${RAR[it.r].c}">${RAR[it.r].n} lore card</span><h2 style="margin:.2em 0">${esc(it.name)}</h2><p style="margin:0">${esc(it.x)}</p></div><div class="row" style="margin-top:14px"><button class="btn" data-act="close-modal">Close</button></div>`);break}
  case 'ctab':V.ctab=d.t;render();break;
  case 'wd':V.wd=+d.d;render();break;
  case 'wear':{const k=V.wd??1;if(d.k==='hat')P.wear[k]=d.id||undefined;else P.face[k]=d.id||undefined;save();render();break}
  case 'title':P.title=d.id||null;save();render();break;
  case 'term':P.term=d.id;save();render();toast('Terminal theme set. Open a lab to see it.');break;
  }});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('modal')){closeModal();return}
  if((e.key==='Enter'||e.key===' ')&&e.target instanceof SVGElement&&e.target.closest('[data-act]')){e.preventDefault();e.target.closest('[data-act]').dispatchEvent(new MouseEvent('click',{bubbles:true}));return}
  if(!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!document.getElementById('modal')&&V.view==='practice'&&V.quiz&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const Q=V.quiz;
    if(Q.mode==='run'){const sk={s:'scan',f:'focus',g:'guard'}[e.key.toLowerCase()];if(sk&&Q.kind!=='exam'){const b=document.querySelector(`[data-act=skill][data-s=${sk}]:not([disabled])`);if(b){e.preventDefault();b.click()}return}
      if(/^[1-4]$/.test(e.key)){const o=document.querySelectorAll('.opt')[+e.key-1];if(o&&!o.disabled){e.preventDefault();o.click()}return}
      if(e.key==='Enter'){const n=document.querySelector('[data-act=qnext]:not([disabled])');if(n){e.preventDefault();n.click()}return}}
    if(Q.mode==='cards'&&Q.i<Q.list.length){if(!Q.flip&&(e.key===' '||e.key==='Enter')){e.preventDefault();document.querySelector('[data-act=flip]').click();return}
      if(Q.flip&&e.key==='1'){document.querySelector('[data-act=card-yes]').click();return}if(Q.flip&&e.key==='2'){document.querySelector('[data-act=card-no]').click();return}}}
  if(e.target.id!=='cmd')return;const L=V.lab;
  if(e.key==='Enter'){const v=e.target.value;e.target.value='';labRun(v)}
  else if(e.key==='ArrowUp'&&L.h.length){L.hi=Math.max(0,L.hi-1);e.target.value=L.h[L.hi];e.preventDefault()}
  else if(e.key==='ArrowDown'){L.hi=Math.min(L.h.length,L.hi+1);e.target.value=L.h[L.hi]||'';e.preventDefault()}
  else if(e.key==='Tab'){const v=e.target.value,m=v.match(/(\S*)$/);const part=m[1];if(!part)return;e.preventDefault();
    const s=L.sys,dir=part.includes('/')?part.slice(0,part.lastIndexOf('/')+1):'',base=part.slice(dir.length);let opts;
    if(!dir&&v.trim()===part)opts=Object.keys(C).filter(k=>k.startsWith(base));else{const n=get(s,abs(s,dir||'.'));opts=n&&n.t==='d'?Object.keys(n.ch).filter(k=>k.startsWith(base)).map(k=>k+(n.ch[k].t==='d'?'/':'')):[]}
    if(opts.length===1)e.target.value=v.slice(0,v.length-base.length)+opts[0];else if(opts.length>1){L.out+=`<span class="muted">${esc(opts.join('  '))}</span>\n`;labPaint();e.target.focus()}}});
/* ---- Focus session ---- */
let FT=null;function toggleFocus(){const el=document.getElementById('focusbtn');if(FT){clearInterval(FT.i);FT=null;el.querySelector('.ft').textContent='Focus';toast('Focus session stopped');return}
  FT={end:Date.now()+P.set.focusMin*60000};const tick=()=>{const left=Math.max(0,FT.end-Date.now());const m=Math.floor(left/60000),s=Math.floor(left/1000)%60;el.querySelector('.ft').textContent=`${m}:${String(s).padStart(2,'0')}`;el.querySelector('.ft').style.display='inline';
    if(left<=0){clearInterval(FT.i);FT=null;el.querySelector('.ft').textContent='Focus';el.querySelector('.ft').style.display='';P.stats.focus++;badge('focus');addXP(30,'focus session');emit('focus');modal(`${pip('Focus session complete. A short break now helps it stick. Stand up, stretch, drink some water.','happy')}<div class="row" style="margin-top:14px"><button class="btn" data-act="close-modal">Okay</button></div>`)}};
  FT.i=setInterval(tick,1000);tick()}
setInterval(()=>{if(V.view==='practice'&&V.quiz&&V.quiz.timed&&V.quiz.mode==='run'){const pl=[...document.querySelectorAll('.pill')].find(x=>/min left/.test(x.textContent));if(pl)pl.textContent=Math.max(0,Math.round((V.quiz.end-Date.now())/60000))+' min left'}},20000);
applySet();checkBadges();render();setTimeout(paintNav,300);if(document.fonts)document.fonts.ready.then(paintNav);
