/* ==== 6.0: study system, library, jobs, drills, museum, pet, CertForge export ==== */
function ensureSix(){const S6=P.six=P.six||{};for(const [k,v] of Object.entries({log:{},obj:{},ldate:{},journal:[],packs:[],friends:[],plan:null,pet:null,tk:{},camp:{},kits:{},rh:{},exams:[],dacc:{}}))if(S6[k]===undefined)S6[k]=JSON.parse(JSON.stringify(v));
  if(!S6.dev)S6.dev=(crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16)));
  if(!S6.since){S6.since=dayKey();for(const id of Object.keys(P.lessons))if(!(id in S6.ldate))S6.ldate[id]=null}
  if(!S6.pet)S6.pet={credit:Math.min(6,(P.streak&&P.streak.n)||0),name:'Pebble'};
  if(P.set.voice===undefined)P.set.voice=false;if(P.set.adaptive===undefined)P.set.adaptive=true;if(P.set.lab3d===undefined)P.set.lab3d=true;return S6}
ensureSix();const S6=()=>P.six&&P.six.log&&P.six.pet?P.six:ensureSix();

/* ---------- objectives ---------- */
/*OBJ-RESOLVE-START*/const OBJC=new Map();
function objOf(text,d){const k=d+'|'+text;if(OBJC.has(k))return OBJC.get(k);let best=null,bs=0;
  for(const [id,,re] of OBJ){const m=text.match(new RegExp(re.source,'gi'));let sc=m?m.length:0;if(d>=1&&d<=5){if(id[0]===String(d))sc+=sc?1:0;else if(sc<2)sc=0}if(sc>bs){bs=sc;best=id}}
  if(!best&&d>=1&&d<=5)best=OBJ.find(o=>o[0][0]===String(d))[0];if(d>5&&bs<1)best=null;OBJC.set(k,best);return best}
const qObj=q=>q.ob||objOf(q.q+' '+q.o[q.a]+' '+(q.e||''),q.d);
const lObj=l=>l.o||(typeof DEEP!=='undefined'&&DEEP[l.id]&&DEEP[l.id].o)||objOf(l.t+' '+l.what+' '+(l.pts||[]).join(' ')+' '+(l.cmds||[]).map(c=>c.join(' ')).join(' '),l.d);/*OBJ-RESOLVE-END*/

/* ---------- every answer: daily log, objective stats, domain accuracy ---------- */
function dayLog(){const k=dayKey(),L=S6().log;return L[k]=L[k]||{q:0,ok:0,les:0,lab:0,tk:0,pbq:0}}
const _sr6=srUpdate;srUpdate=function(q,ok){_sr6(q,ok);if(q.pack)return;const g=dayLog();g.q++;if(ok)g.ok++;
  if(q.rh){S6().rh.q=(S6().rh.q||0)+1}else{const o=qObj(q);if(o){const st=S6().obj[o]=S6().obj[o]||{r:0,w:0,recent:[]};ok?st.r++:st.w++;st.recent.push(ok?1:0);if(st.recent.length>10)st.recent.shift()}
    const a=S6().dacc[q.d]=S6().dacc[q.d]||[];a.push(ok?1:0);if(a.length>20)a.shift()}
  const p=S6().pet;if(p.lastDay!==dayKey()){p.lastDay=dayKey();p.credit=(p.credit||0)+1}};
const _emit6=emit;emit=function(ev,a={}){_emit6(ev,a);const g=dayLog();if(ev==='lesson'){g.les++;for(const id of Object.keys(P.lessons))if(!(id in S6().ldate))S6().ldate[id]=dayKey()}if(ev==='labdone')g.lab++;save()};
const _fq6=finishQuiz;finishQuiz=function(){const Q=V.quiz;_fq6();if(Q&&Q.kind==='exam'&&!Q.rec){Q.rec=1;const by={};for(const it of Q.list){if(it.q.d<1||it.q.d>5)continue;const d=+String(qObj(it.q)||it.q.d)[0];by[d]=by[d]||[0,0];by[d][1]++;if(it.pick===it.q.a)by[d][0]++}
  S6().exams.push({at:dayKey(),total:Q.list.length,correct:Q.ok,scaled:Q.score,byDomain:by,seconds:Math.round((Date.now()-(Q.t0||Date.now()))/1000)});save()}};

/* ---------- adaptive difficulty ---------- */
function qDiff(q){const r=P.q[q.q];let s=1;if(r&&r.m>1)s+=1;if(q.q.length>120)s+=.5;if(/-\w|\/\w|\d{2,}/.test(q.o.join(' ')))s+=.5;const L=q.o.map(o=>o.length),mx=Math.max(...L),mn=Math.min(...L);if(mx-mn<8)s+=.5;return Math.min(3,s)}
const _sq6=startQuiz;startQuiz=function(kind,d,n){if(kind==='pack'||kind==='rhcsa'||kind==='journal'||kind==='obj')return sixQuiz(kind,d,n);_sq6(kind,d,n);const Q=V.quiz;
  if(kind==='quiz'&&P.set.adaptive!==false&&Q&&Q.list){const a=S6().dacc[d]||[];if(a.length<5)return;const acc=a.reduce((x,y)=>x+y,0)/a.length;const pool=QS.filter(q=>q.d===d);
    const want=acc>.8?3:acc<.5?1:2;const sc=q=>-Math.abs(qDiff(q)-want)+Math.random()*.8;Q.list=pool.sort((x,y)=>sc(y)-sc(x)).slice(0,Q.list.length).map(q=>({q,ord:shuf([0,1,2,3]),pick:null}));
    Q.adapt=want===3?'harder':want===1?'gentler':'mixed';if(want!==2)toast(want===3?`You are on a roll in ${REGION_NAME[d]}: here come tougher questions.`:`Let's rebuild confidence in ${REGION_NAME[d]} with gentler questions.`)}};
function sixQuiz(kind,d,n){let pool=[];if(kind==='pack'){const pk=S6().packs.find(p=>p.id===d);pool=shuf(pk.qs.map(q=>({...q,a:0,d:6,pack:pk.id})))}
  else if(kind==='rhcsa')pool=shuf(RH_QS.concat(QS.filter(q=>q.d===7))).slice(0,n||10);else if(kind==='obj'){const all=QS.filter(q=>q.d>=1&&q.d<=5&&qObj(q)===d);const rank=q=>isMissed(q)?0:!P.q[q.q]?1:2;pool=shuf(all).sort((x,y)=>rank(x)-rank(y)).slice(0,n||10)}else if(kind==='journal'){const seen=new Set();pool=S6().journal.slice().reverse().map(j=>QS.find(q=>q.q===j.q)).filter(q=>q&&!seen.has(q.q)&&seen.add(q.q)).slice(0,10)}
  if(!pool.length){V.quiz={mode:'menu',note:'There is nothing to practice here yet.'};return}
  V.quiz={mode:'run',kind,d:kind==='rhcsa'?7:kind==='obj'?+String(d)[0]:0,obj:kind==='obj'?d:undefined,t0:Date.now(),list:pool.slice(0,n||pool.length).map(q=>({q,ord:shuf([0,1,2,3].slice(0,q.o.length)),pick:null})),i:0,ok:0,combo:0,best:0,gained:0,mp:2,guard:false,timed:false,end:0}}

/* ---------- exam readiness ---------- */
function examReady(){const by={};let wsum=0,acc=0,cov=0;for(const [d,D] of Object.entries(DOMAINS)){if(d>5)continue;const qs=QS.filter(q=>q.d==d),ans=qs.filter(q=>P.q[q.q]);const last=ans.map(q=>P.q[q.q].s>0?1:0);
    const a=ans.length?last.reduce((x,y)=>x+y,0)/ans.length:0,conf=Math.min(1,ans.length/25),ls=LESSONS.filter(l=>l.d==d),c=ls.length?ls.filter(l=>P.lessons[l.id]).length/ls.length:0;
    const est=a*conf+.25*(1-conf);by[d]={acc:a,n:ans.length,cov:c,est};const w=D.p||20;wsum+=w;acc+=est*w;cov+=c*w}
  acc/=wsum;cov/=wsum;const ex=S6().exams.length?S6().exams[S6().exams.length-1].scaled:(P.exams.length?P.exams[P.exams.length-1].s:null);
  let est=100+800*(acc*.8+cov*.2);if(ex)est=.55*ex+.45*est;est=Math.round(est/10)*10;
  const objs=Object.entries(S6().obj).filter(([o,v])=>v.r+v.w>=3).map(([o,v])=>({o,a:v.recent.length?v.recent.reduce((x,y)=>x+y,0)/v.recent.length:v.r/(v.r+v.w)})).sort((x,y)=>x.a-y.a).slice(0,3);
  if(objs.length<3)for(const [d,b] of Object.entries(by).sort((x,y)=>x[1].est-y[1].est)){if(objs.length>=3)break;const l=LESSONS.find(l=>l.d==d&&!P.lessons[l.id]);if(l){const o=lObj(l);if(o&&!objs.some(x=>x.o===o))objs.push({o,a:null,l:l.id})}}
  return {est,by,weak:objs,mock:!!ex,pct:Math.max(0,Math.min(1,(est-100)/800))}}
const objName=o=>(OBJ.find(x=>x[0]===o)||[])[1]||o;
function objLesson(o){return LESSONS.find(l=>l.d==o[0]&&lObj(l)===o&&!P.lessons[l.id])||LESSONS.find(l=>l.d==o[0]&&lObj(l)===o)}
function readyCard(){const R=examReady(),lab=R.est>=760?'Likely ready':R.est>=700?'Getting close':R.est>=550?'On the way':'Just getting started',col=R.est>=720?'var(--good)':R.est>=600?'var(--gold)':'var(--burgundy)';
  return `<div class="card titled readycard rise" style="--i:2"><span class="wtitle">Am I ready?</span><div class="row" style="flex-wrap:nowrap;gap:16px;align-items:center">
<div class="gauge" style="--p:${R.pct};--gc:${col}" role="img" aria-label="Estimated score ${R.est} of 900"><b>${R.est}</b><span class="small">est. score</span></div>
<div style="flex:1;min-width:0"><b class="pix" style="font-size:1.15em">${lab}</b><p class="small" style="margin:2px 0 8px">The pass mark is 720. This estimate blends your battle accuracy, the lessons you have read${R.mock?' and your latest mock exam':''}. ${R.mock?'':'Take a mock exam to sharpen it.'}</p>
${R.weak.length?`<span class="small muted">Most likely to cost you points:</span><ul class="weak">${R.weak.map(w=>{const l=w.l?LESSONS.find(x=>x.id===w.l):objLesson(w.o);return `<li><b>${w.o}</b> ${esc(objName(w.o))}${w.a!==null?` <span class="small muted">(${Math.round(w.a*100)}% recently)</span>`:' <span class="small muted">(not studied yet)</span>'}${l?` <button class="btn alt small" data-act="open-lesson" data-id="${l.id}">Study</button>`:''}</li>`}).join('')}</ul>`:''}</div></div>
<div class="row" style="margin-top:8px"><button class="btn alt small" data-go="plan">Open my study plan</button></div></div>`}

/* ---------- study plan to an exam date ---------- */
function planBuild(){const pl=S6().plan;if(!pl||!pl.date)return null;const end=new Date(pl.date+'T12:00:00'),now=new Date(dayKey()+'T12:00:00');const days=[];
  for(let t=new Date(now);t<=end;t.setDate(t.getDate()+1)){const k=t.toISOString().slice(0,10);days.push({k,dow:t.getDay(),rest:(pl.rest||[]).includes(t.getDay()),items:[]})}
  if(!days.length)return {days,past:true};const study=days.filter(x=>!x.rest),n=study.length;const todo=LESSONS.filter(l=>l.d<=5&&!P.lessons[l.id]).sort((a,b)=>a.d-b.d||0);
  const perDay=Math.max(1,Math.round((pl.min||45)/12));const learnDays=study.slice(0,Math.max(1,n-3));let li=0;learnDays.forEach((x,i)=>{for(let k=0;k<perDay&&li<todo.length;k++)x.items.push({k:'lesson',id:todo[li++].id})});
  study.forEach((x,i)=>{x.items.push({k:'review'});if((i+1)%6===0||i===n-3)x.items.push({k:'mock'})});if(n>=2){study[n-1].items=[{k:'review'},{k:'rest',t:'Light review only. Sleep well.'}]}
  return {days,left:todo.length-li,perDay}}
function vPlan(){const pl=S6().plan||{date:'',rest:[0],min:45},B=planBuild();const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Plans adjust by themselves if you miss a day</span></div><h1 class="rise">Study plan</h1>
${readyCard()}
<div class="card titled rise"><span class="wtitle">Your exam</span><div class="planform"><label>Exam date <input type="date" id="pldate" value="${esc(pl.date||'')}" min="${dayKey()}"></label>
<label>Minutes a day <select id="plmin">${[20,30,45,60,90].map(m=>`<option ${m==(pl.min||45)?'selected':''}>${m}</option>`).join('')}</select></label>
<fieldset><legend class="small">Rest days</legend>${wd.map((w,i)=>`<label class="chk"><input type="checkbox" class="plrest" value="${i}" ${(pl.rest||[]).includes(i)?'checked':''}> ${w}</label>`).join('')}</fieldset>
<button class="btn" data-act="px-plsave">Save plan</button></div></div>
${B&&B.days.length?`<div class="card titled rise"><span class="wtitle">The next two weeks</span>${B.left>0?`<p class="small" style="color:var(--burgundy)">${B.left} lessons do not fit before the exam at this pace. Add minutes, remove a rest day, or skim the regions you know.</p>`:''}
<ol class="plandays">${B.days.slice(0,14).map((x,i)=>`<li class="${i===0?'today':''} ${x.rest?'rest':''}"><b>${i===0?'Today':wd[x.dow]+' '+x.k.slice(5)}</b>${x.rest?'<span class="small muted">Rest day</span>':x.items.map(it=>it.k==='lesson'?(()=>{const l=LESSONS.find(y=>y.id===it.id);return `<button class="pchip ${P.lessons[l.id]?'done':''}" data-act="open-lesson" data-id="${l.id}">${px('book',12)} ${esc(l.t)}</button>`})():it.k==='review'?`<button class="pchip" data-act="px-review">${px('hourglass',12)} Review due</button>`:it.k==='mock'?`<button class="pchip gold" data-act="exam">${px('crown',12)} Mock exam</button>`:`<span class="small">${esc(it.t)}</span>`).join('')}</li>`).join('')}</ol></div>`:B&&B.past?'<p>That date has passed. Pick a new one.</p>':pip('Set your exam date and I will build a plan backwards from it: lessons first, a mock exam every week, and light review at the end.','idle')}`}
function planToday(){const B=planBuild();if(!B||!B.days.length)return null;return B.days[0]}

/* ---------- mistake journal ---------- */
const JTAGS=[['misread','I misread the question'],['similar','Mixed up similar commands'],['unknown','I did not know it'],['guess','I guessed'],['rushed','I rushed']];
function sixJournalBox(it,q){if(it.pick===null||it.pick===q.a||V.quiz.kind==='exam'||q.pack)return '';if(it.jr)return `<div class="small jdone">${px('check',12)} Saved to your mistake journal.</div>`;
  return `<div class="jbox"><b class="small">Why did you pick that? <span class="muted">(writing it down helps it stick)</span></b><div class="row" style="gap:6px;margin-top:6px">${JTAGS.map(([k,t])=>`<button class="btn alt small" data-act="px-jtag" data-k="${k}">${t}</button>`).join('')}</div></div>`}
function vJournal(){const J=S6().journal;const tags={},doms={};J.forEach(j=>{tags[j.tag]=(tags[j.tag]||0)+1;doms[j.d]=(doms[j.d]||0)+1});const top=Object.entries(tags).sort((a,b)=>b[1]-a[1])[0];
  const tip={misread:'Slow down on the question stem: underline words like NOT, FIRST and BEST.',similar:'Make a side-by-side note of the look-alikes (-g vs -G, > vs >>). The Flag decoder drill helps here.',unknown:'These are gaps, not mistakes. Read the linked lessons, then let the review deck bring them back.',guess:'Guessing is fine in battles. On the exam, rule out two options first.',rushed:'Try the Focus timer: shorter rounds, less rushing.'};
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">${J.length} entries</span></div><h1 class="rise">Mistake journal</h1>
${J.length?`<div class="card titled rise"><span class="wtitle">Your patterns</span><div class="jstats">${JTAGS.map(([k,t])=>`<div><b class="pix">${tags[k]||0}</b><span class="small">${t}</span></div>`).join('')}</div>
${top?`<p style="margin:10px 0 0">${px('quill',14)} Most often: <b>${JTAGS.find(x=>x[0]===top[0])[1].toLowerCase()}</b>. ${tip[top[0]]}</p>`:''}<div class="row" style="margin-top:10px"><button class="btn" data-act="px-jquiz">Practice these questions again</button></div></div>
<div class="lablist list rise">${J.slice().reverse().slice(0,40).map(j=>{const q=QS.find(x=>x.q===j.q);const l=q&&LESSONS.find(x=>x.d===q.d&&lObj(x)===qObj(q));return `<div class="trow jrow"><span class="tag" style="--rc:${RC(j.d)}">${JTAGS.find(x=>x[0]===j.tag)[1]}</span><div><b>${esc(j.q)}</b><div class="small">You picked <span class="bad">${esc(j.pick)}</span>. Answer: <span class="good">${esc(j.ans)}</span></div></div>${l?`<button class="btn alt small" data-act="open-lesson" data-id="${l.id}">Lesson</button>`:''}</div>`}).join('')}</div>`
:pip('Nothing here yet. When you miss a battle question, tap why you picked your answer, and it lands here. After a few, I will show you your patterns.','idle')}`}

/* ---------- spellbook ---------- */
let SPB=null;function spellIndex(){if(SPB)return SPB;const m=new Map();const add=(cmd,desc,src)=>{const name=(cmd.trim().split(/\s+/)[0]||'').replace(/^sudo$/,'')||cmd.trim().split(/\s+/)[1];if(!name||!/^[a-z0-9.\-_]+$/i.test(name))return;
    const e=m.get(name)||{name,ex:[],src:new Set()};if(!e.ex.some(x=>x[0]===cmd))e.ex.push([cmd,desc]);if(src)e.src.add(src);m.set(name,e)};
  for(const l of LESSONS)for(const c of l.cmds||[])add(c[0],c[1],l.id);for(const l of RH_LESSONS)for(const c of l.cmds)add(c[0],c[1],null);for(const [cmd,parts] of FLAGS)add(cmd,parts.slice(1).map(p=>p[0]+': '+p[1]).join('; '),null);
  const labsBy=new Map();for(const L of LABS)for(const s of L.steps){const nm=s.ans.replace(/^sudo\s+/,'').split(/\s+/)[0];if(!labsBy.has(nm))labsBy.set(nm,new Set());labsBy.get(nm).add(L.id)}
  SPB=[...m.values()].map(e=>({...e,src:[...e.src],labs:[...(labsBy.get(e.name)||[])]})).sort((a,b)=>a.name.localeCompare(b.name));return SPB}
function vSpellbook(){const I=spellIndex();return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">${I.length} commands</span></div><h1 class="rise">Spellbook</h1>
<div class="card rise"><input type="search" id="spq" class="txt" placeholder="Search: a command, a flag or a job (for example: mount, -aG, firewall)" aria-label="Search the spellbook" style="width:100%"></div>
<div class="spellbook rise">${I.map(e=>{const read=e.src.some(id=>P.lessons[id]);return `<details class="spell" data-k="${esc((e.name+' '+e.ex.map(x=>x.join(' ')).join(' ')).toLowerCase())}"><summary><code class="nm">${esc(e.name)}</code><span class="small">${esc(e.ex[0][1])}</span>${read?`<span class="lrn">${px('check',12)} learned</span>`:''}</summary>
<div class="ex">${e.ex.slice(0,5).map(x=>`<div><code>${esc(x[0])}</code><span class="small">${esc(x[1])}</span></div>`).join('')}</div>
<div class="row small" style="gap:6px;margin-top:6px">${e.src.slice(0,3).map(id=>{const l=LESSONS.find(y=>y.id===id);return l?`<button class="btn alt small" data-act="open-lesson" data-id="${id}">Lesson: ${esc(l.t)}</button>`:''}).join('')}${e.labs.slice(0,3).map(id=>{const L=LABS.find(y=>y.id===id);return L?`<button class="btn alt small" data-go="labs" data-x="${id}">Lab: ${esc(L.t)}</button>`:''}).join('')}</div></details>`}).join('')}</div>`}
document.addEventListener('input',e=>{if(e.target.id==='spq'){const v=e.target.value.trim().toLowerCase();document.querySelectorAll('.spell').forEach(el=>el.hidden=!!v&&!el.dataset.k.includes(v))}});

/* ---------- read aloud ---------- */
function speak(text){if(!('speechSynthesis' in window)){toast('Read aloud is not available in this browser.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim());u.rate=P.set.voiceRate||1;
  const vs=speechSynthesis.getVoices();const v=vs.find(v=>/en[-_](US|GB)/i.test(v.lang)&&/natural|neural|google|samantha|daniel/i.test(v.name))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;
  u.onboundary=()=>{if(typeof TW!=='undefined'){TW.ch=Date.now()}};speechSynthesis.speak(u)}
const _say6=say;say=function(d,text,mood,sz){const h=_say6(d,text,mood,sz);if(!P.set.voice)return h;return h.replace('<div class="txt tw">',`<button class="spk" data-act="px-speak" aria-label="Read aloud" title="Read aloud">Read</button><div class="txt tw">`)};

/* ---------- weekly report card ---------- */
function weekStats(off=0){const out={q:0,ok:0,les:0,lab:0,days:0,list:[]};const t=new Date(dayKey()+'T12:00:00');t.setDate(t.getDate()-6-off*7);
  for(let i=0;i<7;i++){const k=t.toISOString().slice(0,10),g=S6().log[k];out.list.push([k,g?g.q:0]);if(g){out.q+=g.q;out.ok+=g.ok;out.les+=g.les;out.lab+=g.lab;if(g.q||g.les||g.lab)out.days++}t.setDate(t.getDate()+1)}return out}
function vReport(){const w=weekStats(),pw=weekStats(1),R=examReady();const acc=w.q?Math.round(w.ok/w.q*100):0;const strong=Object.entries(S6().obj).filter(([o,v])=>v.r+v.w>=3).map(([o,v])=>[o,v.r/(v.r+v.w)]).sort((a,b)=>b[1]-a[1])[0];
  const sug=w.days<3?'Aim for three short sessions next week. Just 5 minutes counts.':R.weak[0]?`Spend one session on ${R.weak[0].o} ${objName(R.weak[0].o)}.`:'Take a mock exam to see where you stand.';const mx=Math.max(1,...w.list.map(x=>x[1]));
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Last 7 days</span></div><h1 class="rise">Weekly report card</h1>
<div class="card titled reportcard rise"><span class="wtitle">Week ending ${dayKey()}</span><div class="jstats"><div><b class="pix">${w.days}/7</b><span class="small">days studied</span></div><div><b class="pix">${w.q}</b><span class="small">questions${pw.q?` (${w.q>=pw.q?'+':''}${w.q-pw.q} vs last week)`:''}</span></div><div><b class="pix">${acc}%</b><span class="small">accuracy</span></div><div><b class="pix">${w.les}</b><span class="small">lessons</span></div><div><b class="pix">${w.lab}</b><span class="small">labs</span></div><div><b class="pix">${R.est}</b><span class="small">est. score</span></div></div>
<div class="weekbars">${w.list.map(([k,n])=>`<div><i style="height:${Math.round(n/mx*100)}%"></i><span class="small">${['S','M','T','W','T','F','S'][new Date(k+'T12:00:00').getDay()]}</span></div>`).join('')}</div>
${strong?`<p>${px('star',14)} Strongest: <b>${strong[0]} ${esc(objName(strong[0]))}</b></p>`:''}${R.weak[0]?`<p>${px('scroll',14)} Needs work: <b>${R.weak[0].o} ${esc(objName(R.weak[0].o))}</b></p>`:''}<p>${px('quill',14)} Next week: ${esc(sug)}</p>
<div class="row"><button class="btn" data-act="px-reportimg">Save as an image</button></div></div>`}
function reportImage(){const w=weekStats(),R=examReady(),acc=w.q?Math.round(w.ok/w.q*100):0;const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,'#3a2817');g.addColorStop(1,'#1a110a');x.fillStyle=g;x.fillRect(0,0,1080,1350);x.fillStyle='#efe2c4';x.fillRect(60,60,960,1230);x.strokeStyle='#c9a44c';x.lineWidth=10;x.strokeRect(60,60,960,1230);x.lineWidth=3;x.strokeRect(82,82,916,1186);
  x.fillStyle='#5a1a20';x.font='700 64px Cinzel, serif';x.textAlign='center';x.fillText('Linux+ Quest',540,180);x.fillStyle='#3a2a1a';x.font='500 40px Alegreya, serif';x.fillText(`Weekly report · ${P.name||'Adventurer'} · ${dayKey()}`,540,240);
  const tiles=[[`${w.days}/7`,'days studied'],[w.q,'questions'],[acc+'%','accuracy'],[w.les,'lessons'],[w.lab,'labs'],[R.est,'est. score']];tiles.forEach(([v,l],i)=>{const cx=240+(i%3)*300,cy=360+Math.floor(i/3)*200;x.fillStyle='#e2d2ae';x.fillRect(cx-130,cy-70,260,170);x.fillStyle='#5a1a20';x.font='700 72px "Pixelify Sans", monospace';x.fillText(String(v),cx,cy+20);x.fillStyle='#3a2a1a';x.font='500 30px Alegreya, serif';x.fillText(l,cx,cy+70)});
  const mx=Math.max(1,...w.list.map(z=>z[1]));w.list.forEach(([k,n],i)=>{const bx=170+i*110,h=Math.round(n/mx*260);x.fillStyle='#c9a44c';x.fillRect(bx,1060-h,70,h);x.fillStyle='#3a2a1a';x.font='500 30px Alegreya, serif';x.fillText(['S','M','T','W','T','F','S'][new Date(k+'T12:00:00').getDay()],bx+35,1100)});
  x.font='500 34px Alegreya, serif';x.fillText(R.weak[0]?`Next focus: ${R.weak[0].o} ${objName(R.weak[0].o)}`.slice(0,58):'Keep going!',540,1190);cv.toBlob(b=>saveBlob(`linux-plus-quest-week-${dayKey()}.png`,b,'image/png'),'image/png')}
async function saveBlob(fn,data,type){if(window.claude&&typeof window.claude.use==='function'){try{const dl=await window.claude.use('downloads');if(dl){await dl.save({filename:fn,data});toast('Saved');return}}catch(e){toast('The download was cancelled.');return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:type||'application/octet-stream'}));a.download=fn;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);toast('Saved')}

/* ---------- custom question packs ---------- */
function vPacks(){const E=V.pack;if(E)return vPackEdit(E);const Pk=S6().packs;return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">${Pk.length} packs</span></div><h1 class="rise">Question packs</h1>
${pip('Write your own questions, from class notes or anything the game does not cover. Share a pack with a friend as a file, or load one they made.','idle')}
<div class="row rise"><button class="btn" data-act="px-pknew">New pack</button><button class="btn alt" data-act="px-pkimport">Load a pack file</button><input type="file" id="pkfile" accept=".json,application/json" hidden></div>
<div class="lablist list rise">${Pk.map(p=>`<div class="trow pkrow"><b>${esc(p.t)}</b><span class="small muted">${p.qs.length} question${p.qs.length===1?'':'s'}</span><span class="row" style="gap:6px;margin-left:auto"><button class="btn small" data-act="px-pkplay" data-id="${p.id}" ${p.qs.length?'':'disabled'}>Play</button><button class="btn alt small" data-act="px-pkedit" data-id="${p.id}">Edit</button><button class="btn alt small" data-act="px-pkexport" data-id="${p.id}">Share file</button></span></div>`).join('')||'<p class="small muted" style="padding:10px">No packs yet.</p>'}</div>`}
function vPackEdit(id){const p=S6().packs.find(x=>x.id===id);if(!p){V.pack=null;return vPacks()}return `<div class="row between rise"><button class="btn alt" data-act="px-pkdone">${px('back',16)} All packs</button><span class="tag">${p.qs.length} questions</span></div>
<h1 class="rise"><input class="txt pktitle" id="pkt" value="${esc(p.t)}" aria-label="Pack title"></h1>
<div class="card titled rise"><span class="wtitle">Add a question</span><label class="small">Question<textarea id="pkq" class="txt" rows="2"></textarea></label><label class="small">Correct answer<input id="pka0" class="txt"></label>
${[1,2,3].map(i=>`<label class="small">Wrong answer ${i}<input id="pka${i}" class="txt"></label>`).join('')}<label class="small">Why it is right (optional)<input id="pke" class="txt"></label><div class="row" style="margin-top:8px"><button class="btn" data-act="px-pkadd">Add question</button></div></div>
<div class="lablist list rise">${p.qs.map((q,i)=>`<div class="trow"><b>${esc(q.q)}</b><span class="small"><span class="good">${esc(q.o[0])}</span></span><button class="btn alt small" data-act="px-pkdel" data-i="${i}" style="margin-left:auto">Remove</button></div>`).join('')}</div>
<div class="row"><button class="btn alt" data-act="px-pkremove">Delete this pack</button></div>`}
document.addEventListener('change',e=>{if(e.target.id==='pkfile'&&e.target.files[0]){const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result);const p=j.pack||j;if(!p.t||!Array.isArray(p.qs))throw 0;
  const qs=p.qs.filter(q=>q&&typeof q.q==='string'&&Array.isArray(q.o)&&q.o.length>=2).slice(0,300).map(q=>({q:String(q.q).slice(0,400),o:q.o.slice(0,4).map(x=>String(x).slice(0,200)),e:String(q.e||'').slice(0,400)}));
  S6().packs.push({id:'pk'+Date.now().toString(36),t:String(p.t).slice(0,80),qs});save();render();toast('Pack loaded')}catch(err){toast('That file is not a question pack.')}};r.readAsText(e.target.files[0])}});

/* ---------- study buddy codes ---------- */
const WEEKLY=[['q',40,'Answer 40 questions'],['lab',3,'Clear 3 labs'],['les',5,'Read 5 lessons'],['days',4,'Study on 4 different days'],['ok',30,'Get 30 answers right']];
function weekNo(){const t=new Date();const s=new Date(t.getFullYear(),0,1);return Math.floor(((t-s)/86400000+s.getDay())/7)}
function weekly(){const c=WEEKLY[weekNo()%WEEKLY.length],w=weekStats();const v=c[0]==='days'?w.days:w[c[0]];return {t:c[2],v:Math.min(v,c[1]),goal:c[1]}}
function buddyCode(){const R=examReady(),w=weekStats(),W=weekly();const o={n:(P.name||'Adventurer').slice(0,24),l:lvl(P.xp).n,s:(P.streak&&P.streak.n)||0,b:Object.keys(P.badges).length,r:R.est,q:w.q,c:W.v,g:W.goal,d:dayKey()};
  return 'LPQ1-'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/,'')}
function buddyRead(code){try{const s=code.trim().replace(/^LPQ1-/,'');const o=JSON.parse(decodeURIComponent(escape(atob(s))));if(typeof o.n!=='string')throw 0;return {n:String(o.n).slice(0,24),l:+o.l||0,s:+o.s||0,b:+o.b||0,r:+o.r||0,q:+o.q||0,c:+o.c||0,g:+o.g||0,d:String(o.d||'').slice(0,10)}}catch(e){return null}}
function vBuddy(){const W=weekly(),F=S6().friends;return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">No accounts, no server: just codes</span></div><h1 class="rise">Study buddy</h1>
<div class="card titled rise"><span class="wtitle">This week's challenge</span><p style="margin-top:0"><b>${esc(W.t)}</b>. Everyone gets the same challenge each week.</p><div class="bar"><i style="width:${pct(W.v,W.goal)}%"></i></div><span class="small muted">${W.v} / ${W.goal}</span></div>
<div class="card titled rise"><span class="wtitle">Your buddy code</span><p class="small" style="margin-top:0">Send this to a friend. It holds your name, level, streak, badges, estimated score and weekly progress. Nothing else.</p><code class="bcode">${esc(buddyCode())}</code><div class="row" style="margin-top:8px"><button class="btn" data-act="px-bcopy">Copy my code</button></div></div>
<div class="card titled rise"><span class="wtitle">Add a friend's code</span><div class="row"><input id="bcin" class="txt" placeholder="LPQ1-..." style="flex:1" aria-label="Friend's buddy code"><button class="btn" data-act="px-badd">Add</button></div></div>
<div class="buddies rise">${F.map((f,i)=>`<div class="card buddy"><b class="pix" style="display:block">${esc(f.n)}</b><span class="small muted" style="display:block;margin-bottom:8px">as of ${esc(f.d)}</span><div class="jstats"><div><b>${f.l}</b><span class="small">level</span></div><div><b>${f.s}</b><span class="small">streak</span></div><div><b>${f.r}</b><span class="small">est. score</span></div><div><b>${f.c}/${f.g}</b><span class="small">challenge</span></div></div>
<div class="row" style="gap:6px"><button class="btn alt small" data-act="px-bcheer" data-i="${i}">Copy a cheer</button><button class="btn alt small" data-act="px-bdel" data-i="${i}">Remove</button></div></div>`).join('')}</div>`}
function copyText(t,msg){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(msg||'Copied')).catch(()=>{modal(`<p>Copy this:</p><textarea class="txt" rows="4" style="width:100%" readonly>${esc(t)}</textarea><div class="row" style="margin-top:10px"><button class="btn" data-act="close-modal">Done</button></div>`)})}

/* ---------- museum ---------- */
let MUS=null;
function vMuseum(){return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Drag to look around · click a display</span></div><h1 class="rise">Hall of achievements</h1>
<div class="museum rise"><div class="scpop" hidden></div></div><p class="small muted">${Object.keys(P.badges).length} of ${BADGES.length} badges · ${Object.values(P.boss).filter(v=>v>=70).length} of 7 guardians defeated · ${ITEMS.filter(i=>P.own[i.id]).length} of ${ITEMS.length} items</p>`}
function museumSync(){const box=document.querySelector('.museum');if(!box||!SC3.ok)return;if(MUS&&MUS.canvas.parentNode!==box){MUS.dispose();MUS=null}if(MUS)return;const cv=document.createElement('canvas');cv.className='sc3';box.prepend(cv);
  MUS=SC3.mount(cv,{dist:9,pitch:.38,target:[0,1,0],fov:40,yawLim:1.2,onPick:(info,e)=>{const pop=box.querySelector('.scpop');if(!info){pop.hidden=true;return}const r=box.getBoundingClientRect();pop.innerHTML=`<b>${esc(info.t)}</b>${info.l.map(x=>`<div class="small">${esc(x)}</div>`).join('')}<button class="x" data-act="px-lsclose" aria-label="Close">×</button>`;pop.hidden=false;pop.style.left=Math.min(r.width-240,e.clientX-r.left+8)+'px';pop.style.top=Math.max(6,e.clientY-r.top-10)+'px'}});
  if(!MUS)return;const {S,M,label,T}=SC3,R=MUS.root,add=(o,info)=>{if(info){o.userData.info=info;MUS.picks.push(o)}R.add(o);return o};
  R.add(S.box(12,.16,9,0x4a3626,[0,-.08,0],null,null,false));for(let i=-5;i<=5;i++)R.add(S.box(.04,.01,9,0x3a2a1c,[i,.01,0],null,null,false));R.add(S.box(10,.02,1.2,0x7a2028,[0,.02,.6],null,null,false));
  R.add(S.box(12,4,.2,0x5a4430,[0,2,-4.4],null,null,false));for(const x of[-6,6])R.add(S.box(.2,4,9,0x54402c,[x,2,0],null,null,false));for(const x of[-4.5,-1.5,1.5,4.5])R.add(S.cyl(.22,.26,4,0x7a7068,[x,2,-4.1]));
  const ban=label('HALL OF ACHIEVEMENTS',{s:.4});ban.position.set(0,3.5,-4.2);R.add(ban);
  /* badges on the back wall */
  BADGES.forEach((b,i)=>{const got=!!P.badges[b[0]];const x=-4.9+(i%10)*1.09,y=2.75-Math.floor(i/10)*.82;const m=add(S.cyl(.3,.3,.06,M(got?0xc9a447:0x5e574f),[x,y,-4.25],null,[Math.PI/2,0,0]),{t:b[1],l:[b[2],got?'Earned':'Not earned yet']});
    m.add(S.tor(.3,.03,got?0xe6c24a:0x4a443e,[0,0,0],null,[Math.PI/2,0,0]));const lb=label(String(b[3]).slice(0,4),{s:.16,bg:false,c:got?'#3a2410':'#8a8278'});lb.position.set(0,0,.06);m.add(lb)});
  /* guardian trophies on pedestals */
  [1,2,3,4,5,6,7].forEach((d,i)=>{const beaten=(P.boss[d]||0)>=70,x=-4.8+i*1.6,z=-2.6;R.add(S.cyl(.42,.48,.8,0x7a7068,[x,.4,z]));const nm=label(REGION_NAME[d],{s:.12});nm.position.set(x,.95,z+.45);R.add(nm);
    if(beaten){try{const rig=C3D.MONB[d]();rig.root.scale.setScalar(.55);rig.root.position.set(x,.8,z);const h=add(rig.root,{t:`${REGION_NAME[d]} guardian`,l:[`Defeated with ${P.boss[d]}%`,'A trophy from your boss battle.']});h.userData.spin=i}catch(e){}}
    else add(S.cone(.42,.9,0x6e1f26,[x,1.25,z]),{t:'Covered trophy',l:[`Defeat the ${REGION_NAME[d]} boss to unveil it.`]})});
  /* owned hats on stands */
  ITEMS.filter(i=>i.t==='hat'&&P.own[i.id]).slice(0,10).forEach((it,i)=>{const x=-5+(i%5)*.55+(i>4?7.4:0),z=1.6+(i>4?0:0);const side=i<5?-1:1,px2=side*(3.6+(i%5)*.5);R.add(S.cyl(.06,.1,1,0x5a4330,[px2,.5,z]));R.add(S.sph(.22,0xe9dcc0,[px2,1.15,z]));
    try{const h=C3D.WEAR3[it.id]();h.scale.setScalar(.22);h.position.set(px2,1.15,z);add(h,{t:it.name,l:['From your collection']})}catch(e){}});
  /* the party wanders the hall */
  const walkers=[];[0,1,2,3,4,5,6,7].forEach(d=>{try{const rig=C3D.BUILD[d]();rig.root.scale.setScalar(.62);const g=new T.Group();g.add(rig.root);add(g,{t:CREW[d].name,l:[`Friendship level ${d?affLvl(d):9}`,'Visiting your hall of achievements.']});walkers.push({g,rig,ph:d*.8,r:1.4+(d%3)*.7})}catch(e){}});
  MUS.onTick=t=>{for(const w of walkers){const a=t*.18+w.ph;w.g.position.set(Math.cos(a)*w.r,Math.abs(Math.sin(t*4+w.ph))*.03,.9+Math.sin(a)*w.r*.45);w.g.rotation.y=-a;if(w.rig.legL){w.rig.legL.rotation.x=Math.sin(t*6+w.ph)*.4;w.rig.legR.rotation.x=-Math.sin(t*6+w.ph)*.4}}
    R.traverse(o=>{if(o.userData.spin!==undefined)o.rotation.y=t*.5+o.userData.spin})};MUS.dirty=true}

/* ---------- the pet ---------- */
let PET=null;const PET_ST=[[0,'egg','An egg. It hatches after 7 days of study.'],[7,'chick','A fluffy chick. It grows as you keep studying.'],[21,'junior','A young penguin, curious about everything.'],[50,'adult','A grown penguin with a scarf. Proud of you.']];
function petStage(){const c=S6().pet.credit||0;let s=PET_ST[0];for(const x of PET_ST)if(c>=x[0])s=x;return {key:s[1],txt:s[2],c,next:(PET_ST.find(x=>x[0]>c)||[null])[0]}}
function petCard(){const st=petStage();return `<div class="card titled petcard rise" style="--i:2"><span class="wtitle">${esc(S6().pet.name)}</span><div class="petbox" data-act="px-pet" aria-label="Your pet, ${esc(S6().pet.name)}"></div>
<p class="small" style="margin:6px 0 0">${esc(st.txt)}</p><p class="small muted" style="margin:2px 0 0">${st.next?`${st.next-st.c} more study day${st.next-st.c===1?'':'s'} to the next stage.`:'Fully grown.'} It never gets sick and never minds a missed day.</p></div>`}
function petSync(){const box=document.querySelector('.petbox');if(!box||!SC3.ok)return;if(PET&&PET.canvas.parentNode!==box){PET.dispose();PET=null}if(PET)return;const cv=document.createElement('canvas');cv.className='sc3';box.append(cv);
  PET=SC3.mount(cv,{dist:3.2,pitch:.25,target:[0,.45,0],fov:30,yawLim:.6,onPick:()=>{PET.hop=performance.now();toast(['Pip-pip!','It flaps happily.','It nuzzles your cursor.','It does a little dance.'][Math.floor(Math.random()*4)])}});if(!PET)return;
  const {S,M,T}=SC3,R=PET.root,st=petStage().key;R.add(S.cyl(.9,.95,.08,0xe8f2f6,[0,.04,0],null,null,false));R.add(S.sph(.12,0xffffff,[-.5,.12,.35],[1,.5,1],null,false));
  const g=new T.Group();R.add(g);const blk=0x1d2330,wht=0xf4f1ea,org=0xf0a030;
  if(st==='egg'){g.add(S.sph(.42,0xf2ead8,[0,.5,0],[1,1.25,1]));for(const [x,y] of[[-.15,.65],[.12,.4],[.2,.75]])g.add(S.sph(.07,0x8ab6d6,[x,y,.38],[1,1,.3],null,false));PET.onTick=t=>{g.rotation.z=Math.sin(t*3)*.08*(Math.sin(t*.7)>.6?1:.2)};PET.dirty=true;return}
  const sc=st==='chick'?.7:st==='junior'?.85:1;g.scale.setScalar(sc);g.add(S.sph(.45,st==='chick'?0x8a8f99:blk,[0,.55,0],[1,1.15,.95]));g.add(S.sph(.36,st==='chick'?0xd8dce2:wht,[0,.5,.14],[1,1.1,.8]));
  g.add(S.sph(.3,st==='chick'?0x8a8f99:blk,[0,1.1,0]));g.add(S.sph(.2,st==='chick'?0xd8dce2:wht,[0,1.08,.14],[1.1,1,.8]));for(const s of[-1,1]){const e=C3D.eye(.06);e.position.set(.1*s,1.15,.27);g.add(e)}
  g.add(S.cone(.07,.16,org,[0,1.05,.32],[1,.6,1],[Math.PI/2,0,0]));for(const s of[-1,1]){const w=S.sph(.14,st==='chick'?0x8a8f99:blk,[.42*s,.6,0],[.4,1.1,.8]);w.userData.wing=s;g.add(w);g.add(S.sph(.11,org,[.15*s,.1,.15],[1.2,.35,1.6]))}
  if(st==='adult'){g.add(S.tor(.27,.06,0xa8323a,[0,.88,0],[1,.6,1],[Math.PI/2,0,0]));g.add(S.box(.1,.3,.05,0xa8323a,[.15,.7,.24],null,[0,0,-.2]))}
  PET.onTick=t=>{const sleepy=P.set.quiet||(typeof FT!=='undefined'&&FT&&FT.phase==='break');const hop=PET.hop&&performance.now()-PET.hop<900;g.position.y=hop?Math.abs(Math.sin((performance.now()-PET.hop)/900*Math.PI*2))*.25:sleepy?0:Math.abs(Math.sin(t*1.8))*.02;
    g.rotation.z=sleepy?.15:Math.sin(t*1.8)*.05;g.children.forEach(c=>{if(c.userData.wing)c.rotation.z=c.userData.wing*(hop?.8+Math.sin(t*20)*.3:.1+Math.sin(t*2)*.05)})};PET.dirty=true}

/* ---------- Training Hall drills: flag decoder and command builder ---------- */
function sixHallStations(){const fd=Object.keys(S6().flags||{}).length,bd=Object.keys(S6().builds||{}).length;
  return `<div class="station rise" style="--rc:var(--r1)"><div class="st-art">${chr(1,'happy',96)}</div><div class="st-body"><span class="tag">${CREW[1].name} hosts</span><h2>${px('key',22)} Flag decoder</h2><p>A real command is split into parts. Say what each part does.</p><p class="small muted">${fd} / ${FLAGS.length} decoded</p><button class="btn" data-go="flags">Begin drill</button></div></div>
<div class="station rise" style="--rc:var(--r4)"><div class="st-art">${chr(4,'happy',96)}</div><div class="st-body"><span class="tag">${CREW[4].name} hosts</span><h2>${px('cards',22)} Command builder</h2><p>Snap command blocks together in the right order. Watch out for decoys.</p><p class="small muted">${bd} / ${BUILDS.length} built</p><button class="btn" data-go="builder">Begin drill</button></div></div>`}
function flagNew(){const i=Math.floor(Math.random()*FLAGS.length),[cmd,parts]=FLAGS[i];const k=1+Math.floor(Math.random()*(parts.length-1));const others=shuf(FLAGS.flatMap(f=>f[1].slice(1).map(p=>p[1])).filter(t=>t!==parts[k][1])).slice(0,3);
  V.fd={i,k,opts:shuf([parts[k][1],...others]),pick:null,rev:{}}}
function vFlags(){if(!V.fd)flagNew();const F=V.fd,[cmd,parts]=FLAGS[F.i];return `<div class="row between rise"><button class="btn alt" data-go="arcade">${px('back',16)} Training Hall</button><span class="tag">${Object.keys(S6().flags||{}).length} / ${FLAGS.length} decoded</span></div><h1 class="rise">Flag decoder</h1>
${say(1,'Tap any part to peek at it. The glowing part is the one I am asking about.','idle')}
<div class="card rise"><div class="flagline">${parts.map((p,j)=>`<button class="fpart ${j===F.k?'ask':''} ${F.rev[j]||F.pick!==null?'rev':''}" data-act="px-fpeek" data-j="${j}"><code>${esc(p[0])}</code>${F.rev[j]||(F.pick!==null)?`<span class="small">${esc(p[1])}</span>`:''}</button>`).join('')}</div>
<h2>What does <code>${esc(parts[F.k][0])}</code> do here?</h2><div class="menu fopts">${F.opts.map((o,j)=>{let c='opt';if(F.pick!==null){if(o===parts[F.k][1])c+=' right';else if(j===F.pick)c+=' wrong'}return `<button class="${c}" data-act="px-fpick" data-j="${j}" ${F.pick!==null?'disabled':''}><span class="key">${j+1}</span><span>${esc(o)}</span></button>`}).join('')}</div>
${F.pick!==null?`<button class="btn" data-act="px-fnext">Next command</button>`:''}</div>`}
function buildNew(){const i=Math.floor(Math.random()*BUILDS.length);const [t,ok,dec]=BUILDS[i];V.bd={i,pool:shuf(ok.concat(dec).map((b,j)=>({b,j}))),seq:[],done:false}}
function vBuilder(){if(!V.bd)buildNew();const B=V.bd,[t,ok]=BUILDS[B.i];const right=B.done&&B.seq.map(x=>x.b).join(' ')===ok.join(' ');
  return `<div class="row between rise"><button class="btn alt" data-go="arcade">${px('back',16)} Training Hall</button><span class="tag">${Object.keys(S6().builds||{}).length} / ${BUILDS.length} built</span></div><h1 class="rise">Command builder</h1>
${say(4,`Build this: <b>${esc(t)}</b>`,'idle')}<div class="card rise"><div class="bline" aria-live="polite">${B.seq.length?B.seq.map((x,k)=>`<button class="bblk on" data-act="px-bout" data-k="${k}" ${B.done?'disabled':''}>${esc(x.b)}</button>`).join(''):'<span class="small muted">Click blocks below to add them here. Click a placed block to take it back.</span>'}</div>
${B.done?`<div class="box ${right?'why':'trap'}"><b class="l">${right?'Correct!':'Not quite'}</b>${right?'':`The answer is <code>${esc(ok.join(' '))}</code>`}</div><button class="btn" data-act="px-bnext">Next command</button>`:
`<div class="bpool">${B.pool.filter(x=>!B.seq.includes(x)).map(x=>`<button class="bblk" data-act="px-bin" data-j="${x.j}">${esc(x.b)}</button>`).join('')}</div><div class="row"><button class="btn" data-act="px-bcheck" ${B.seq.length?'':'disabled'}>Run it</button><button class="btn alt" data-act="px-bclear">Clear</button></div>`}</div>`}

/* ---------- jobs: campaign, helpdesk, real kits, RHCSA ---------- */
function vJobs(){const cd=CAMPAIGN.filter((c,i)=>campDayDone(i)).length,td=TICKETS.filter(t=>S6().tk[t.id]).length,kd=Object.keys(S6().kits).length,rhd=RH_LESSONS.filter(l=>S6().rh[l.id]).length;
  return `<h1 class="rise">Jobs</h1>${say(7,'This is where practice turns into the real job: a first week on a team, a helpdesk queue, labs on a real Linux machine, and your next certification.','idle')}
<div class="hall">${[[2,'First week on the job',`${cd} / ${CAMPAIGN.length} days`,'A five-day story as a junior sysadmin: tickets, labs and lessons in order.','campaign'],[5,'Helpdesk queue',`${td} / ${TICKETS.length} tickets closed`,'Real requests from users. Solve each one in the terminal, in as few commands as you can.','helpdesk'],[6,'Real Linux kits',`${kd} / ${KITS.length} verified`,'Download a script, run it in your own VM or container, and do the lab on real Linux.','kits'],[7,'RHCSA track',`${rhd} / ${RH_LESSONS.length} lessons`,'The Red Hat exam after Linux+: all ten objective groups, with lessons, questions, labs and a timed two-machine practice exam.','rhcsa']].map(([h,n,s,t,g],i)=>`<div class="station rise" style="--i:${i+1};--rc:var(--r${h})"><div class="st-art">${chr(h,'happy',96)}</div><div class="st-body"><span class="tag">${CREW[h].name}</span><h2>${n}</h2><p>${t}</p><p class="small muted">${s}</p><button class="btn" data-go="${g}">Open</button></div></div>`).join('')}</div>`}
function taskDone(t){return t.k==='lesson'?!!P.lessons[t.id]:t.k==='lab'?!!(P.labs[t.id]&&P.labs[t.id].done):t.k==='ticket'?!!S6().tk[t.id]:t.k==='pbq'?!!(P.pbq[t.id]&&P.pbq[t.id].full):false}
const campDayDone=i=>CAMPAIGN[i].tasks.every(taskDone);
function vCampaign(){let open=true;return `<div class="row between rise"><button class="btn alt" data-go="jobs">${px('back',16)} Jobs</button><span class="tag">${CAMPAIGN.filter((c,i)=>campDayDone(i)).length} / 5 days</span></div><h1 class="rise">First week on the job</h1>
${CAMPAIGN.map((c,i)=>{const unlocked=open,done=campDayDone(i);if(!done)open=false;if(done&&!S6().camp[i]){S6().camp[i]=1;addBits(100,'campaign day');save()}
  return `<div class="card titled camp ${done?'done':''} ${unlocked?'':'locked'} rise"><span class="wtitle">${esc(c.t)}</span>${unlocked?say(c.host,esc(c.intro),done?'happy':'idle'):`<p class="small muted">${px('lock',12)} Finish the day before to unlock.</p>`}
${unlocked?`<ol class="ctasks">${c.tasks.map(t=>{const dn=taskDone(t);return `<li class="${dn?'done':''}"><span>${dn?px('check',14):''} ${esc(t.t)}</span>${dn?'':`<button class="btn small" data-act="px-ctask" data-k="${t.k}" data-id="${t.id}">Go</button>`}</li>`}).join('')}</ol>${done?`<p class="small">${px('star',12)} Day complete (+100 bits).</p>`:''}`:''}</div>`}).join('')}`}
function vHelpdesk(){return `<div class="row between rise"><button class="btn alt" data-go="jobs">${px('back',16)} Jobs</button><span class="tag">${TICKETS.filter(t=>S6().tk[t.id]).length} / ${TICKETS.length} closed</span></div><h1 class="rise">Helpdesk queue</h1>
${say(5,'Tickets come from real-sounding users. Close each one in the terminal. Fewer commands and no hints earn more stars, but any fix counts.','idle')}
<div class="lablist list tickets rise">${TICKETS.map(t=>{const r=S6().tk[t.id];return `<button class="trow tkrow" data-act="px-ticket" data-id="${t.id}"><span class="stars">${r?'★'.repeat(r.stars)+'☆'.repeat(3-r.stars):'<span class="tag">new</span>'}</span><div><b>${esc(t.subj)}</b><div class="small muted">From ${esc(t.from)} · ${REGION_NAME[t.d]}</div></div><span class="pill">${r?'closed':'open'}</span></button>`}).join('')}</div>`}
function ticketStart(id){const t=TICKETS.find(x=>x.id===id);go('labs');V.lab={def:{id:t.id,t:t.subj,d:t.d,m:5,story:`From ${t.from}: "${t.body}"`,steps:[{t:t.body,h1:t.h1,h2:'Type: '+t.h2,ans:t.ans,ok:t.ok}],learned:t.learned,ticket:t},sys:newSys(t.setup),out:'',cur:0,hints:0,used:false,h:[],hi:0,fin:false};render()}
function sixLabHook(){const L=V.lab;if(!L||!L.fin||L.rec6)return;L.rec6=1;const t=L.def.ticket;if(!t)return;const n=L.h.length,hints=L.used||L.hints>0;const stars=!hints&&n<=t.par?3:n<=t.par+2?2:1;
  const r=S6().tk[t.id];if(!r||r.stars<stars){S6().tk[t.id]={stars,cmds:n};if(!r){addBits(40+stars*10,'ticket closed');dayLog().tk++}}save();toast(`Ticket closed with ${'★'.repeat(stars)} in ${n} command${n===1?'':'s'} (par ${t.par}).`,'tix')}
function kitCode(id){let h=5381;for(const c of 'lpq6:'+id)h=((h<<5)+h+c.charCodeAt(0))>>>0;return h.toString(36).toUpperCase().slice(0,6)}
function kitScript(k){const tasks=k.task.map((t,i)=>`  echo "  ${i+1}. ${t.replace(/"/g,'\\"').replace(/\$/g,'\\$')}"`).join('\n');
  return `#!/usr/bin/env bash
# Linux+ Quest real lab kit: ${k.t}
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-${k.id}.sh setup   prepares the lab
#   bash lpq-kit-${k.id}.sh check   checks your work and prints your code
#   bash lpq-kit-${k.id}.sh clean   removes the lab files${k.safe?'':' (this kit also changed system settings: see the note below)'}
set -u
case "\${1:-}" in
  setup)
    ${k.setup}
    echo "Lab ready. Your tasks:"
${tasks}
    echo "When you are done, run: bash $0 check" ;;
  check)
    if ${k.check}; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-${k.id.toUpperCase()}-${kitCode(k.id)}"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/${k.id}${k.safe?'':`
    echo "This kit also changed system settings. Undo them by hand if you want to keep this machine:"
    echo "  ${k.id==='teamdir'?'sudo rm -rf /srv/lpq-team; sudo groupdel lpqdevs':'sudo systemctl disable --now lpq-health; sudo rm /etc/systemd/system/lpq-health.service /usr/local/bin/lpq-health.sh; sudo systemctl daemon-reload'}"`}
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
`}
function vKits(){return `<div class="row between rise"><button class="btn alt" data-go="jobs">${px('back',16)} Jobs</button><span class="tag">${Object.keys(S6().kits).length} / ${KITS.length} verified</span></div><h1 class="rise">Real Linux kits</h1>
${say(6,'The simulator is great practice, but nothing beats a real machine. Each kit is one small script: it sets up the lab, then checks your work and gives you a code to enter here.','idle')}
<div class="card titled rise"><span class="wtitle">Get a practice machine</span><p class="small" style="margin-top:0">Best: a virtual machine (VirtualBox, GNOME Boxes or virt-manager) running Rocky Linux or Ubuntu. Quick: a throwaway container for the kits marked "home folder only":</p>
<code class="bcode">podman run -it --rm -v "$PWD":/kits:Z rockylinux:9 bash</code><p class="small muted">Then run <code>bash /kits/lpq-kit-NAME.sh setup</code> inside it. Containers do not have systemd or cron, so use a VM for those kits.</p></div>
<div class="kits rise">${KITS.map(k=>{const v=S6().kits[k.id];return `<div class="card kit ${v?'done':''}"><span class="tag ${k.safe?'':'warn'}">${k.safe?'Home folder only':'VM only · uses sudo'}</span><h2>${esc(k.t)}</h2><ol class="small">${k.task.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>
${v?`<p class="good">${px('check',14)} Verified on real Linux</p>`:`<div class="row" style="gap:6px"><button class="btn small" data-act="px-kitdl" data-id="${k.id}">Download kit</button><input class="txt kitin" data-id="${k.id}" placeholder="LPQ-${k.id.toUpperCase()}-XXXXXX" aria-label="Code for ${esc(k.t)}"><button class="btn alt small" data-act="px-kitok" data-id="${k.id}">Check code</button></div>`}</div>`}).join('')}</div>`}
function vRhcsa(){const R=S6().rh,rd=RH_LESSONS.filter(l=>R[l.id]).length;return `<div class="row between rise"><button class="btn alt" data-go="jobs">${px('back',16)} Jobs</button><span class="tag">${rd} / ${RH_LESSONS.length} lessons · ${R.q||0} questions answered</span></div><h1 class="rise">RHCSA starter track</h1>
${say(7,'The RHCSA (EX200) is Red Hat\'s hands-on exam: real tasks on a real system, no multiple choice. This starter track covers its main skill areas with new lessons and questions, and points you at the labs that match.','idle')}
<div class="row rise"><button class="btn gold" data-act="px-rhquiz">RHCSA practice battle (10 questions)</button></div>
${RH_TRACK.map((c,i)=>{const ls=c.ls.map(id=>RH_LESSONS.find(l=>l.id===id)),lb=c.labs.map(id=>LABS.find(l=>l.id===id)).filter(Boolean),dn=lb.filter(l=>P.labs[l.id]&&P.labs[l.id].done).length;
  return `<div class="card titled rhch rise"><span class="wtitle">${i+1}. ${esc(c.t)}</span><div class="row" style="gap:6px">${ls.map(l=>`<button class="btn ${R[l.id]?'alt':''} small" data-act="px-rhread" data-id="${l.id}">${R[l.id]?px('check',12)+' ':''}${esc(l.t)}</button>`).join('')}</div>
<p class="small muted" style="margin:8px 0 4px">Matching labs (${dn}/${lb.length}):</p><div class="row" style="gap:6px">${lb.map(l=>`<button class="pchip ${P.labs[l.id]&&P.labs[l.id].done?'done':''}" data-go="labs" data-x="${l.id}">${esc(l.t)}</button>`).join('')}</div></div>`}).join('')}`}
function rhRead(id){const l=RH_LESSONS.find(x=>x.id===id);modal(`<span class="tag">RHCSA</span><h2 style="margin:4px 0 8px">${esc(l.t)}</h2><p>${esc(l.what)}</p><ul>${l.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
<table class="cmdt">${l.cmds.map(c=>`<tr><td><code>${esc(c[0])}</code></td><td class="small">${esc(c[1])}</td></tr>`).join('')}</table><div class="row" style="margin-top:12px">${P.set.voice?`<button class="btn alt" data-act="px-speakl" data-id="${id}">Read aloud</button>`:''}<button class="btn" data-act="px-rhdone" data-id="${id}">Mark as read</button></div>`)}

/* ---------- library hub ---------- */
function vLibrary(){const J=S6().journal.length;return `<h1 class="rise">Library</h1>${say(5,'Your study tools live here: a plan to your exam date, the book of every command, your mistake journal, weekly reports, your own question packs, a study buddy, and the hall where your trophies stand.','idle')}
<div class="libgrid">${[['syllabus','scroll','Exam objectives','All 29 XK0-006 objectives with your lessons, question counts and recent accuracy.'],['plan','crown','Study plan','Am I ready? An estimate, weak spots and a day-by-day plan to your exam date.'],['spellbook','book','Spellbook',`Every command in the game, searchable, with examples (${spellIndex().length}).`],['journal','quill','Mistake journal',`Why you missed what you missed, and your patterns (${J}).`],['report','scroll','Weekly report','Your last seven days at a glance. Save it as an image.'],['packs','cards','Question packs','Write your own questions or load a friend\'s pack.'],['buddy','party','Study buddy','Swap codes with friends and take on the weekly challenge.'],['museum','trophy','Hall of achievements','A 3D hall with your badges, trophies, hats and party.']].map(([g,ic,n,t],i)=>`<button class="card libcard rise" style="--i:${i}" data-go="${g}">${px(ic,26)}<b class="pix">${n}</b><span class="small">${t}</span></button>`).join('')}</div>`}

/* ---------- CertForge export ---------- */
function cfData(){const S=S6(),day=dayKey();const lessons={};for(const l of LESSONS){if(l.d>5||!P.lessons[l.id])continue;const o=lObj(l);if(!o)continue;const dt=S.ldate[l.id]||day;if(!lessons[o]||dt<lessons[o])lessons[o]=dt}
  const stats={};for(const q of QS){if(q.d<1||q.d>5)continue;const r=P.q[q.q];if(!r)continue;const o=qObj(q);if(!o)continue;const st=stats[o]=stats[o]||{r:0,w:0,recent:[]};st.w+=r.m||0;st.r+=Math.max(r.ok?1:0,r.s||0);st.recent.push(r.s>0?1:0)}
  for(const [o,v] of Object.entries(S.obj)){const st=stats[o]=stats[o]||{r:0,w:0,recent:[]};st.recent=st.recent.concat(v.recent)}
  for(const st of Object.values(stats)){st.recent=st.recent.slice(-10);if(!st.r&&!st.w&&st.recent.length)st.r=st.recent.filter(Boolean).length}
  const attempts=S.exams.filter(e=>e.total===90).map(e=>({at:e.at,total:e.total,correct:e.correct,scaled:e.scaled,byDomain:Object.fromEntries(['1','2','3','4','5'].map(d=>[d,e.byDomain[d]||[0,0]])),seconds:e.seconds}));
  return {lessons,stats,attempts}}
function cfSkeleton(){return {cards:{},lessons:{},attempts:[],plan:null,days:{},tasks:{},counts:{}}}
function cfStandalone(){const D=cfData(),ex=cfSkeleton();ex.lessons=D.lessons;ex.attempts=D.attempts;ex.counts[S6().dev]={stats:D.stats,qs:{}};return {v:2,device:S6().dev,exams:{'XK0-006':ex}}}
function cfMerge(src){if(!src||src.v!==2||typeof src.exams!=='object')throw new Error('not a CertForge save');const out=JSON.parse(JSON.stringify(src)),D=cfData();const ex=out.exams['XK0-006']=out.exams['XK0-006']||cfSkeleton();
  for(const k of ['cards','lessons','days','tasks','counts'])if(!ex[k]||typeof ex[k]!=='object')ex[k]={};if(!Array.isArray(ex.attempts))ex.attempts=[];
  for(const [o,dt] of Object.entries(D.lessons))if(!ex.lessons[o])ex.lessons[o]=dt;
  for(const a of D.attempts)if(!ex.attempts.some(b=>b.at===a.at&&b.correct===a.correct&&b.total===a.total&&b.seconds===a.seconds))ex.attempts.push(a);
  ex.counts[S6().dev]={stats:D.stats,qs:{}};return out}
function vCertforge(){const D=cfData(),old=P.exams.length-S6().exams.length;return `<div class="row between rise"><button class="btn alt" data-go="settings">${px('back',16)} Options</button><span class="tag">XK0-006 only</span></div><h1 class="rise">Export for CertForge</h1>
<div class="card titled rise"><span class="wtitle">What gets exported</span><ul class="small" style="margin-top:0"><li><b>${Object.keys(D.lessons).length}</b> exam objectives with lessons you finished</li><li>Right and wrong answers for <b>${Object.keys(D.stats).length}</b> objectives (matched by topic)</li><li><b>${D.attempts.length}</b> mock exam attempt${D.attempts.length===1?'':'s'} with the per-region breakdown</li></ul>
<p class="small muted">Linux+ Quest shows up in CertForge as its own device, so your other CertForge progress is kept as it is. ${old>0?`${old} older mock exam${old===1?'':'s'} from before 6.0 cannot be included: those versions did not record the per-region breakdown CertForge needs.`:''} Lessons finished before 6.0 are dated the day you export, because older versions did not record when you read them.</p></div>
<div class="card titled rise"><span class="wtitle">Recommended: add to your existing save</span><p class="small" style="margin-top:0">Pick your CertForge progress file. You get a new file with everything in it, plus your Linux+ Quest progress. Keep a copy of the original just in case.</p><button class="btn" data-act="px-cfmerge">Choose my CertForge file</button><input type="file" id="cffile" accept=".json,application/json" hidden></div>
<div class="card titled rise"><span class="wtitle">Or: a standalone file</span><p class="small" style="margin-top:0">Only your Linux+ Quest progress, in CertForge's format.</p><button class="btn alt" data-act="px-cfsolo">Download standalone file</button></div>`}
document.addEventListener('change',e=>{if(e.target.id==='cffile'&&e.target.files[0]){const f=e.target.files[0],r=new FileReader();r.onload=()=>{try{const out=cfMerge(JSON.parse(r.result));saveBlob(f.name.replace(/\.json$/i,'')+'-with-linuxplusquest.json',JSON.stringify(out,null,1),'application/json')}catch(err){toast('That file does not look like a CertForge progress file.')}};r.readAsText(f)}});

/* ---------- actions ---------- */
function sixAct(a,d,b){const S=S6();switch(a){
  case 'px-lscmd':{const c=document.getElementById('cmd');if(c){c.value=d.cmd;c.focus()}const p=document.querySelector('.scpop');if(p)p.hidden=true;break}
  case 'px-lsclose':{const p=b.closest('.scpop');if(p)p.hidden=true;break}
  case 'px-plsave':{const dt=document.getElementById('pldate').value;S.plan={date:dt,min:+document.getElementById('plmin').value,rest:[...document.querySelectorAll('.plrest:checked')].map(x=>+x.value)};save();render();toast(dt?'Plan saved':'Pick a date to build a plan');break}
  case 'px-jtag':{const Q=V.quiz,it=Q.list[Q.i],q=it.q;S.journal.push({t:Date.now(),q:q.q,pick:q.o[it.pick]||'(skipped)',ans:q.o[q.a],tag:d.k,d:q.d});if(S.journal.length>400)S.journal.shift();it.jr=1;save();render();break}
  case 'px-jquiz':V.lastK='journal';startQuiz('journal',0,10);go('practice',1);break;
  case 'px-speak':{const t=b.parentNode.querySelector('.txt');if(t)speak(t.textContent);break}
  case 'px-speakl':{const l=RH_LESSONS.find(x=>x.id===d.id);speak(l.t+'. '+l.what+' '+l.pts.join(' '));break}
  case 'px-reportimg':reportImage();break;
  case 'px-pknew':{const id='pk'+Date.now().toString(36);S.packs.push({id,t:'My pack',qs:[]});V.pack=id;save();render();break}
  case 'px-pkedit':V.pack=d.id;render();break;
  case 'px-pkdone':{const p=S.packs.find(x=>x.id===V.pack),t=document.getElementById('pkt');if(p&&t)p.t=t.value.trim().slice(0,80)||'My pack';V.pack=null;save();render();break}
  case 'px-pkadd':{const p=S.packs.find(x=>x.id===V.pack),g=id=>document.getElementById(id).value.trim();const q=g('pkq'),o=[0,1,2,3].map(i=>g('pka'+i)).filter(Boolean);if(!q||o.length<2){toast('Add a question, the right answer and at least one wrong answer.');break}
    const t=document.getElementById('pkt');if(t)p.t=t.value.trim()||p.t;p.qs.push({q,o,e:g('pke')});save();render();break}
  case 'px-pkdel':{const p=S.packs.find(x=>x.id===V.pack);p.qs.splice(+d.i,1);save();render();break}
  case 'px-pkremove':S.packs=S.packs.filter(x=>x.id!==V.pack);V.pack=null;save();render();break;
  case 'px-speakpage':{const t=document.querySelector('.tome');if(t)speak(t.textContent.replace('Read this page aloud',''));break}
  case 'px-pkplay':V.lastK='pack';V.lastQ=d.id;startQuiz('pack',d.id);go('practice',1);break;
  case 'px-pkexport':{const p=S.packs.find(x=>x.id===d.id);saveBlob(p.t.replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'-')+'.lpq-pack.json',JSON.stringify({app:'linux-plus-quest-pack',pack:{t:p.t,qs:p.qs}},null,1),'application/json');break}
  case 'px-pkimport':document.getElementById('pkfile').click();break;
  case 'px-bcopy':copyText(buddyCode(),'Buddy code copied');break;
  case 'px-badd':{const f=buddyRead(document.getElementById('bcin').value);if(!f){toast('That code did not work. Check it was copied completely.');break}const i=S.friends.findIndex(x=>x.n===f.n);if(i>=0)S.friends[i]=f;else S.friends.push(f);S.friends=S.friends.slice(-10);save();render();break}
  case 'px-bdel':S.friends.splice(+d.i,1);save();render();break;
  case 'px-bcheer':{const f=S.friends[+d.i];copyText(`${P.name||'Your study buddy'} cheered you on in Linux+ Quest! Keep going, ${f.n}. You've got this.`,'Cheer copied: paste it to your friend');break}
  case 'px-pet':if(PET){PET.hop=performance.now()}break;
  case 'px-fpeek':V.fd.rev[d.j]=1;render();break;
  case 'px-fpick':{const F=V.fd,[cmd,parts]=FLAGS[F.i];F.pick=+d.j;const ok=F.opts[F.pick]===parts[F.k][1];if(ok){S.flags=S.flags||{};S.flags[F.i]=1;addXP(5,'flag decoded');addAff(1,3);beep(880,.06)}else beep(220,.1);save();render();break}
  case 'px-fnext':flagNew();render();break;
  case 'px-bin':{const B=V.bd;const x=B.pool.find(y=>y.j===+d.j);if(x)B.seq.push(x);render();break}
  case 'px-bout':V.bd.seq.splice(+d.k,1);render();break;
  case 'px-bclear':V.bd.seq=[];render();break;
  case 'px-bcheck':{const B=V.bd,[t,ok]=BUILDS[B.i];B.done=true;if(B.seq.map(x=>x.b).join(' ')===ok.join(' ')){S.builds=S.builds||{};S.builds[B.i]=1;addXP(8,'command built');addAff(4,3);beep(880,.06)}else beep(220,.1);save();render();break}
  case 'px-bnext':buildNew();render();break;
  case 'px-ctask':if(d.k==='lesson')go('learn',d.id);else if(d.k==='lab')go('labs',d.id);else if(d.k==='ticket')ticketStart(d.id);else if(d.k==='pbq')pbqStart(d.id);break;
  case 'px-ticket':ticketStart(d.id);break;
  case 'px-kitdl':{const k=KITS.find(x=>x.id===d.id);saveBlob(`lpq-kit-${k.id}.sh`,kitScript(k),'text/x-shellscript');break}
  case 'px-kitok':{const el=document.querySelector(`.kitin[data-id="${d.id}"]`),v=(el&&el.value||'').trim().toUpperCase();if(v===`LPQ-${d.id.toUpperCase()}-${kitCode(d.id)}`){S.kits[d.id]=dayKey();addBits(60,'real Linux kit');addXP(40,'real Linux kit');confetti();save();render()}else toast('That code does not match this kit.');break}
  case 'px-rhread':rhRead(d.id);break;
  case 'px-rhdone':if(!S.rh[d.id]){S.rh[d.id]=dayKey();addXP(20,'RHCSA lesson');save()}closeModal();render();break;
  case 'px-rhquiz':V.lastK='rhcsa';startQuiz('rhcsa',0,10);go('practice',1);break;
  case 'px-cfmerge':document.getElementById('cffile').click();break;
  case 'px-cfsolo':saveBlob(`certforge-progress-linuxplusquest-${dayKey()}.json`,JSON.stringify(cfStandalone(),null,1),'application/json');break;
  case 'px-cfopen':go('certforge');break;
}}
