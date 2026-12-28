/* ==== 7.0 Phase 1C/1D: Exam day simulator ====
   A quiet, exam-like run: hands-on tasks first, then multiple choice. Navigator grid, flag for review, cross out
   options, a review screen before you submit, and autosave so closing the app never loses an attempt.
   The numbers below come from CompTIA's Linux+ page (checked December 2026). If CompTIA changes them, change them here. */
const EXAM_CFG={items:90,minutes:90,pass:720,min:100,max:900,pbqs:3,
  source:"CompTIA's Linux+ page (checked December 2026): up to 90 questions, multiple choice and performance-based, 90 minutes, passing score 720 on a scale of 100 to 900."};
const EX7_ACC={1:'Standard time',1.5:'Time and a half',2:'Double time',0:'Untimed'};
function ex7S(){const S=S6();S.ex7hist=S.ex7hist||[];return S}
const ex7Q=k=>QS.find(q=>q.q===k);
function ex7Build(form){let items=[],pbq=[];
  if(form!=='R'&&EXAM_FORMS[form]){items=EXAM_FORMS[form].items.map(ex7Q).filter(Boolean);pbq=EXAM_FORMS[form].pbq.map(id=>PBQS.find(t=>t.id===id)).filter(Boolean)}
  else{const n=EXAM_CFG.items-EXAM_CFG.pbqs;for(const d of [1,2,3,4,5]){const c=Math.round(n*DOMAINS[d].p/100);items.push(...shuf(QS.filter(q=>q.d===d)).slice(0,c))}items=items.slice(0,n);
    const ds=shuf([1,2,3,4,5]).slice(0,EXAM_CFG.pbqs);pbq=ds.map(d=>shuf(PBQS.filter(t=>t.d===d))[0])}
  return pbq.map(T=>({t:'p',id:T.id,pi:0,st:T.parts.map(pbqInit)})).concat(shuf(items).map(q=>({t:'q',k:q.q,ord:shuf([0,1,2,3]),pick:null,x:[]})))}
function ex7Start(form){const acc=P.set.examAccom??1;const items=ex7Build(form);
  ex7S().ex7={form,acc,items,i:0,phase:'run',left:acc?EXAM_CFG.minutes*60000*acc:0,at:Date.now(),started:Date.now(),nav:false};save();ex7Enter()}
function ex7(){return S6().ex7}
/* make V.pbq point at the current hands-on item, so the normal task controls work here */
function ex7Enter(){const E=ex7();if(!E)return;E.at=Date.now();const it=E.items[E.i];
  if(it&&it.t==='p'){const T=PBQS.find(t=>t.id===it.id);V.pbq={id:it.id,T,pi:it.pi||0,res:[],st:it.st,exam:true}}else V.pbq=null}
function ex7Leave(){const E=ex7();if(!E)return;const it=E.items[E.i];if(it&&it.t==='p'&&V.pbq&&V.pbq.exam){it.pi=V.pbq.pi;const p=V.pbq.T.parts[V.pbq.pi],s=V.pbq.st[V.pbq.pi];
  if(p.k==='fill')document.querySelectorAll('.pbqin').forEach(el=>s.v[+el.dataset.i]=el.value);if(typeof pbq7Collect==='function')pbq7Collect(p,s)}ex7Tick(true)}
function ex7Touch(){const E=ex7();if(E&&E.phase==='run'){clearTimeout(ex7Touch.t);ex7Touch.t=setTimeout(()=>save(),800)}}
function ex7Tick(force){const E=ex7();if(!E||E.phase!=='run')return;const now=Date.now(),gap=Math.min(now-E.at,5000);if(now-E.at>5000)E.at=now-gap;if(E.acc){E.left=Math.max(0,E.left-(now-E.at))}E.used=(E.used||0)+(now-E.at);E.at=now;
  if(E.acc&&E.left<=0){toast('Time is up. Your exam has been submitted.');ex7Submit();return}
  const el=document.getElementById('ex7t');if(el)el.textContent=ex7Clock(E);if(force||!(Math.floor(now/1000)%15))save()}
setInterval(()=>{if(V.view==='examday')ex7Tick()},1000);
const ex7Clock=E=>{if(!E.acc)return 'Untimed';const s=Math.ceil(E.left/1000),m=Math.floor(s/60);return `${m}:${String(s%60).padStart(2,'0')} left`};
function ex7Answered(it){if(it.t==='q')return it.pick!==null;return it.st.some((s,i)=>{const p=PBQS.find(t=>t.id===it.id).parts[i];
  return p.k==='order'?!!s.moved:p.k==='match'||p.k==='pair'?s.slot.some(x=>x!==null):p.k==='fill'||p.k==='build'?s.v.some(Boolean):p.k==='fix'?s.lines.join('\n')!==p.file:s.pick.length>0})}
function ex7Grade(E){let raw=0,max=0;const by={},ob={};const add=(m,k,got,of)=>{m[k]=m[k]||{got:0,of:0};m[k].got+=got;m[k].of+=of};
  const rows=E.items.map(it=>{if(it.t==='p'){const T=PBQS.find(t=>t.id===it.id),sc=T.parts.map((p,i)=>p.k==='order'&&!it.st[i].moved?0:pbqScore(p,it.st[i])),got=sc.reduce((a,b)=>a+b,0)/sc.length;
      raw+=got*3;max+=3;add(by,T.d,got*3,3);return {it,T,got,sc}}
    const q=ex7Q(it.k);if(!q)return null;const ok=it.pick===q.a?1:0;raw+=ok;max+=1;add(by,q.d,ok,1);add(ob,qObj(q),ok,1);return {it,q,ok}}).filter(Boolean);
  const scaled=Math.round(EXAM_CFG.min+(EXAM_CFG.max-EXAM_CFG.min)*raw/max);return {raw,max,scaled,by,ob,rows}}
function ex7Submit(){const E=ex7();if(!E)return;ex7Leave();const G=ex7Grade(E);
  const rec={at:dayKey(),t:Date.now(),form:E.form,acc:E.acc,scaled:G.scaled,raw:Math.round(G.raw*10)/10,max:G.max,seconds:Math.round((E.used||0)/1000),
    byDomain:Object.fromEntries(Object.entries(G.by).map(([d,v])=>[d,Math.round(v.got*100/v.of)])),byObj:Object.fromEntries(Object.entries(G.ob).map(([o,v])=>[o,[v.got,v.of]]))};
  const S=ex7S();S.ex7hist.push(rec);S.ex7last={rec,items:E.items};S.ex7=null;P.exams.push({s:G.scaled,t:Date.now()});
  (S.exams=S.exams||[]).push({at:rec.at,total:E.items.length,correct:Math.round(G.raw),scaled:G.scaled,byDomain:rec.byDomain,seconds:rec.seconds,form:E.form});
  for(const r of G.rows)if(r.q&&r.it.pick!==null){const rq=P.q[r.q.q]=P.q[r.q.q]||{s:0,m:0};if(r.ok){if(rq.m>0&&!rq.fix)rq.fix=1;rq.ok=1;rq.s++}else rq.m++;srUpdate(r.q,!!r.ok)}
  if(typeof emit==='function')emit('exam',{score:G.scaled});addXP(Math.round(G.raw*2),'exam day');V.pbq=null;V.ex7view='result';save();render();window.scrollTo(0,0)}

/* ---------- views ---------- */
function vExamDay(){const E=ex7();if(E&&V.ex7view==='intro')return ex7Intro();if(E&&E.phase==='run')return ex7Run(E);if(E&&E.phase==='review')return ex7Review(E);
  if(V.ex7view==='result'&&ex7S().ex7last)return ex7Result();return ex7Intro()}
function ex7Intro(){const S=ex7S(),acc=P.set.examAccom??1,hist=S.ex7hist;
  const taken=f=>{const h=hist.filter(x=>x.form===f);return h.length?`best ${Math.max(...h.map(x=>x.scaled))}`:'not taken yet'};
  return `<div class="row between rise"><button class="btn alt" data-go="practice">${px('back',16)} Battle</button><span class="tag">${hist.length} attempt${hist.length===1?'':'s'}</span></div><h1 class="rise">Exam day</h1>
${say(5,'This one feels like the real thing on purpose: plain screen, a clock, and no answers until the end. You can flag questions, cross out options and go back to anything before you submit.','idle')}
<div class="card rise"><h2 style="margin-top:0">How it works</h2><ul class="ex7rules"><li>${EXAM_CFG.items} items: ${EXAM_CFG.pbqs} hands-on tasks first, then ${EXAM_CFG.items-EXAM_CFG.pbqs} multiple-choice questions. Like the real exam, you can skip a hands-on task and come back.</li>
<li>${EXAM_CFG.minutes} minutes at standard time. The clock pauses if you close the app, and your answers are saved as you go.</li>
<li>You get an estimated score on the ${EXAM_CFG.min} to ${EXAM_CFG.max} scale. ${EXAM_CFG.pass} passes. CompTIA does not publish how it scales scores, so treat this as a guide, not a promise.</li>
<li>Hands-on tasks give partial credit, the way the real ones are thought to.</li></ul><p class="small muted" style="margin:0">${esc(EXAM_CFG.source)}</p></div>
<div class="card rise"><h2 style="margin-top:0">Time</h2><div class="row">${[1,1.5,2,0].map(a=>`<button class="btn ${acc===a?'':'alt'}" data-act="px-e7-acc" data-v="${a}" aria-pressed="${acc===a}">${EX7_ACC[a]}</button>`).join('')}</div>
<p class="small muted" style="margin:6px 0 0">If you get extra time on real exams (CompTIA grants accommodations on request), practise with the same amount here.</p></div>
${S.ex7?`<div class="card rise"><b>You have an unfinished exam</b> (form ${S.ex7.form==='R'?'mixed':S.ex7.form}, item ${S.ex7.i+1} of ${S.ex7.items.length}). Starting a new one replaces it.<div class="row" style="margin-top:8px"><button class="btn" data-act="px-e7-open">Carry on with it</button></div></div>`:''}
<div class="card rise"><h2 style="margin-top:0">Choose a form</h2><p class="small" style="margin-top:0">Forms A, B and C are fixed sets with no questions in common, so you can sit three different full exams and compare scores fairly. A mixed exam is shuffled fresh each time.</p>
<div class="ex7forms">${['A','B','C'].map(f=>`<button class="foetile" data-act="px-e7-start" data-f="${f}"><b class="pix" style="font-size:1.6em">Form ${f}</b><span class="small muted">${taken(f)}</span></button>`).join('')}<button class="foetile" data-act="px-e7-start" data-f="R"><b class="pix" style="font-size:1.3em">Mixed</b><span class="small muted">new every time</span></button></div></div>
${hist.length?`<div class="card rise"><h2 style="margin-top:0">Past attempts</h2><table class="ex7tbl"><thead><tr><th>Date</th><th>Form</th><th>Time</th><th>Score</th></tr></thead><tbody>${hist.slice(-8).reverse().map(h=>`<tr><td>${esc(h.at)}</td><td>${h.form==='R'?'Mixed':h.form}</td><td>${EX7_ACC[h.acc]}</td><td><b class="${h.scaled>=EXAM_CFG.pass?'good':''}">${h.scaled}</b></td></tr>`).join('')}</tbody></table>${S.ex7last?`<button class="btn alt" data-act="px-e7-last">See the last result</button>`:''}</div>`:''}`}
function ex7Grid(E){return `<div class="ex7grid" role="navigation" aria-label="Question navigator">${E.items.map((it,i)=>`<button class="${i===E.i?'cur ':''}${ex7Answered(it)?'ans ':''}${it.f?'flag':''}" data-act="px-e7-go" data-i="${i}" aria-label="Item ${i+1}${it.t==='p'?', hands-on':''}${ex7Answered(it)?', answered':', not answered'}${it.f?', flagged':''}"${i===E.i?' aria-current="true"':''}>${i+1}${it.t==='p'?'<i>H</i>':''}</button>`).join('')}</div>`}
function ex7Run(E){const it=E.items[E.i],n=E.items.length;let body='';
  if(it.t==='p'){const W=V.pbq&&V.pbq.exam&&V.pbq.id===it.id?V.pbq:(ex7Enter(),V.pbq);const T=W.T,p=T.parts[W.pi],s=W.st[W.pi];
    body=`<div class="tag">Hands-on task</div><h2>${esc(T.t)}</h2><p>${esc(T.scene)}</p>${T.parts.length>1?`<div class="row ex7parts">${T.parts.map((q,i)=>`<button class="btn small ${i===W.pi?'':'alt'}" data-act="px-e7-part" data-pi="${i}" aria-pressed="${i===W.pi}">Part ${i+1}: ${esc(PBQ_KIND[q.k]||q.k)}</button>`).join('')}</div>`:''}
<h3>${esc(p.p)}</h3>${pbqBody(W,p,s)}`}
  else{const q=ex7Q(it.k);body=q?`${q.out&&typeof odPanel==='function'?odPanel(q,it,false):''}<h2 class="ex7q">${esc(q.q)}</h2><div class="menu">${it.ord.map((k,j)=>{const x=it.x.includes(k);
      return `<div class="ex7opt ${it.pick===k?'chosen':''} ${x?'struck':''}"><button class="opt ${it.pick===k?'chosen':''}" data-act="px-e7-pick" data-k="${k}" aria-pressed="${it.pick===k}"><span class="key">${j+1}</span><span>${esc(q.o[k])}</span></button><button class="ex7x" data-act="px-e7-strike" data-k="${k}" aria-pressed="${x}" title="${x?'Bring back':'Cross out'}" aria-label="${x?'Bring back':'Cross out'} option ${j+1}">${x?'↺':'✕'}</button></div>`}).join('')}</div>`:'<p>This question is no longer in the app. Skip it: it will not count.</p>'}
  return `<div class="ex7 rise"><div class="ex7top"><b>Item ${E.i+1} of ${n}</b><span id="ex7t" class="ex7clock ${E.acc&&E.left<10*60000?'low':''}" role="timer">${ex7Clock(E)}</span>
<span class="row" style="gap:6px"><button class="btn alt small" data-act="px-e7-flag" aria-pressed="${!!it.f}">${it.f?'Unflag':'Flag for review'}</button><button class="btn alt small" data-act="px-e7-nav" aria-expanded="${!!E.nav}">Navigator</button></span></div>
${E.nav?ex7Grid(E):''}<div class="${it.t==='q'?'battlewin':'card'} ex7body">${body}</div>
<div class="row between"><button class="btn alt" data-act="px-e7-go" data-i="${E.i-1}" ${E.i?'':'disabled'}>Previous</button><span class="small muted">Keys: 1-4 answer, F flag, arrows move</span>${E.i<n-1?`<button class="btn" data-act="px-e7-go" data-i="${E.i+1}">Next</button>`:`<button class="btn" data-act="px-e7-review">Review and submit</button>`}</div>
<p class="small ex7foot" style="text-align:center"><button class="lnk" data-act="px-e7-review">Review screen</button> · <button class="lnk" data-act="px-e7-pause">Save and leave</button> · <button class="lnk" data-act="px-e7-menu">Exam day menu</button></p></div>`}
function ex7Review(E){const un=E.items.filter(it=>!ex7Answered(it)).length,fl=E.items.filter(it=>it.f).length;
  return `<div class="ex7 rise"><div class="ex7top"><b>Review</b><span id="ex7t" class="ex7clock">${ex7Clock(E)}</span><span></span></div>
<div class="card"><p style="margin-top:0"><b>${E.items.length-un}</b> answered · <b>${un}</b> not answered · <b>${fl}</b> flagged. Tap a number to go back to it.</p>${ex7Grid(E)}
<div class="row" style="margin-top:12px"><button class="btn alt" data-act="px-e7-go" data-i="${E.items.findIndex(it=>it.f)>=0?E.items.findIndex(it=>it.f):0}">${fl?'Go to the first flagged item':'Back to the exam'}</button>${un?`<button class="btn alt" data-act="px-e7-go" data-i="${E.items.findIndex(it=>!ex7Answered(it))}">Go to the first unanswered</button>`:''}</div></div>
<div class="card"><h2 style="margin-top:0">Submit</h2>${V.ex7confirm?`<p>After submitting you cannot change any answer. ${un?`${un} item${un>1?'s are':' is'} still blank and will count as wrong.`:''}</p><div class="row"><button class="btn" data-act="px-e7-submit">Yes, submit my exam</button><button class="btn alt" data-act="px-e7-nosubmit">Not yet</button></div>`:`<button class="btn" data-act="px-e7-confirm">Submit the exam</button>`}</div></div>`}
function ex7Result(){const L=ex7S().ex7last,R=L.rec,pass=R.scaled>=EXAM_CFG.pass;const G=ex7Grade({items:L.items});
  const weak=Object.entries(R.byObj||{}).filter(([,v])=>v[1]>=2).map(([o,v])=>[o,v[0]/v[1],v]).sort((a,b)=>a[1]-b[1]).slice(0,5);
  const missed=G.rows.filter(r=>r.q&&!r.ok);
  return `<div class="row between rise"><button class="btn alt" data-act="px-e7-home">${px('back',16)} Exam day</button><span class="tag">Form ${R.form==='R'?'mixed':R.form} · ${EX7_ACC[R.acc]}</span></div>
<div class="card rise ex7score ${pass?'pass':''}"><div class="pix" style="font-size:2.6em">${R.scaled}</div><div>${pass?'At or above the passing line of '+EXAM_CFG.pass+'.':'Below the passing line of '+EXAM_CFG.pass+'. You are '+(EXAM_CFG.pass-R.scaled)+' points away.'}</div>
<p class="small muted" style="margin:6px 0 0">${R.raw} of ${R.max} points (hands-on tasks count 3 each, with partial credit) · ${Math.round(R.seconds/60)} minutes used. This is an estimate: CompTIA does not publish its scaling.</p></div>
<div class="two"><div class="card rise"><h2 style="margin-top:0">By domain</h2>${[1,2,3,4,5].map(d=>{const v=R.byDomain[d]??0;return `<div class="ex7bar"><span>${d}.0 ${esc(DOMAINS[d].n)}</span><div class="bar"><i style="width:${v}%;background:${v>=80?'var(--good)':v>=60?'var(--gold,#c9a227)':'var(--bad)'}"></i></div><b>${v}%</b></div>`}).join('')}</div>
<div class="card rise"><h2 style="margin-top:0">Study these next</h2>${weak.length?weak.map(([o,f,v])=>{const ob=OBJ.find(x=>x[0]===o);return `<div class="row between" style="margin-bottom:6px"><span><b>${o}</b> ${esc(ob?ob[1]:'')} <span class="small muted">${v[0]}/${v[1]}</span></span><button class="btn small" data-act="px-dpobj" data-id="${o}">Practice</button></div>`}).join(''):'<p>No weak objectives this time.</p>'}
${G.rows.filter(r=>r.T).map(r=>`<div class="small">${esc(r.T.t)}: ${Math.round(r.got*100)}%</div>`).join('')}</div></div>
<div class="card rise"><h2 style="margin-top:0">Questions you missed (${missed.length})</h2>${missed.length?missed.map(r=>`<details class="ex7miss"><summary>${esc(r.q.q)}</summary><p><b>Answer:</b> ${esc(r.q.o[r.q.a])}${r.it.pick!==null?` · <span class="small">you picked: ${esc(r.q.o[r.it.pick])}</span>`:' · <span class="small">left blank</span>'}</p><p class="small">${esc(r.q.e)}</p>${typeof whyNot==='function'?whyNot(r.q,r.it):''}</details>`).join(''):'<p>None. Excellent.</p>'}</div>`}

/* ---------- actions and keys ---------- */
const _sixAct7e=sixAct;sixAct=function(a,d,b){const E=ex7();switch(a){
  case 'px-e7-open':ex7Enter();V.ex7view=null;go('examday');return;
  case 'px-e7-acc':P.set.examAccom=+d.v;save();render();return;
  case 'px-e7-start':V.ex7confirm=false;V.ex7view=null;ex7Start(d.f);go('examday');window.scrollTo(0,0);return;
  case 'px-e7-last':V.ex7view='result';render();return;
  case 'px-e7-menu':ex7Leave();save();V.pbq=null;V.ex7view='intro';render();return;
  case 'px-e7-home':V.ex7view=null;render();return;
  case 'px-e7-go':{if(!E)return;const i=+d.i;if(i<0||i>=E.items.length)return;ex7Leave();E.i=i;E.phase='run';V.ex7confirm=false;ex7Enter();save();render();window.scrollTo(0,0);return}
  case 'px-e7-part':{if(!V.pbq)return;ex7Leave();V.pbq.pi=+d.pi;E.items[E.i].pi=+d.pi;render();return}
  case 'px-e7-pick':{if(!E)return;const it=E.items[E.i];it.pick=+d.k;it.x=it.x.filter(k=>k!==+d.k);ex7Touch();render();return}
  case 'px-e7-strike':{if(!E)return;const it=E.items[E.i],k=+d.k;it.x=it.x.includes(k)?it.x.filter(x=>x!==k):it.x.concat(k);if(it.pick===k&&it.x.includes(k))it.pick=null;ex7Touch();render();return}
  case 'px-e7-flag':{if(!E)return;const it=E.items[E.i];it.f=!it.f;ex7Touch();render();return}
  case 'px-e7-nav':if(E){E.nav=!E.nav;render()}return;
  case 'px-e7-review':if(E){ex7Leave();E.phase='review';V.pbq=null;save();render();window.scrollTo(0,0)}return;
  case 'px-e7-confirm':V.ex7confirm=true;render();return;
  case 'px-e7-nosubmit':V.ex7confirm=false;render();return;
  case 'px-e7-submit':V.ex7confirm=false;ex7Submit();return;
  case 'px-e7-pause':ex7Leave();save();V.pbq=null;toast('Exam saved. Open Exam day to carry on.');go('practice');return;
}return _sixAct7e(a,d,b)};
document.addEventListener('keydown',e=>{if(V.view!=='examday'||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||document.getElementById('modal'))return;const E=ex7();if(!E||E.phase!=='run')return;
  const it=E.items[E.i];const clk=sel=>{const b=document.querySelector(sel);if(b&&!b.disabled){e.preventDefault();b.click()}};
  if(it.t==='q'&&/^[1-4]$/.test(e.key))return clk(`.ex7opt:nth-child(${e.key}) [data-act=px-e7-pick]`);
  if(e.key==='f'||e.key==='F')return clk('[data-act=px-e7-flag]');
  if(e.key==='ArrowRight')return clk(`[data-act=px-e7-go][data-i="${E.i+1}"]`);if(e.key==='ArrowLeft')return clk(`[data-act=px-e7-go][data-i="${E.i-1}"]`)});
const _pp7=plusPractice;plusPractice=function(){const E=S6().ex7,h=(S6().ex7hist||[]);return `<div class="card titled ex7card" style="--rc:#1f4e79"><span class="wtitle">Exam day</span><p style="margin-top:0">A full practice exam that looks and feels like the real one: hands-on tasks first, a clock, flags, a review screen, and three fixed forms to compare your scores. Extra-time options included.</p>
<div class="row">${E?`<button class="btn" data-act="px-e7-open">Carry on (item ${E.i+1} of ${E.items.length})</button>`:`<button class="btn" data-act="px-e7-open">Open Exam day</button>`}${h.length?`<span class="small muted">Last score: ${h[h.length-1].scaled}</span>`:''}</div></div>`+_pp7()};
