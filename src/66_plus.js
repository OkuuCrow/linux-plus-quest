/* ==== 5.7: weak-spot review, mock exam extras, hands-on tasks (PBQs), "explain it differently", boss rush,
   daily routine, quick start, quiet mode, study/break timer, story chapters, seasonal events, sandbox server, save files ==== */
P.sr=P.sr||{};P.pbq=P.pbq||{};P.rush=P.rush||{best:0,clears:0};P.rt=P.rt||{day:'',done:{},cards:0};P.story=P.story||{};P.ev=P.ev||{};P.runes=P.runes||{};
if(P.set.breakMin===undefined)P.set.breakMin=5;if(P.set.quiet===undefined)P.set.quiet=false;if(P.set.routine===undefined)P.set.routine=false;
const DAY=86400000,SR_GAP=[0,1,2,4,8,16,32];
const dayKey=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};

/* ---------- spaced repetition: every answer moves a question between boxes ---------- */
function srUpdate(q,ok){const k=q.q,r=P.sr[k]||{b:0,due:0};if(ok){r.b=Math.min(6,(r.b||0)+1);r.due=Date.now()+SR_GAP[r.b]*DAY}else{r.b=0;r.due=Date.now()+10*60000}P.sr[k]=r;
  if(ok){const e=activeEvent();if(e){const s=P.ev[e.id]=P.ev[e.id]||{n:0,got:0};s.n++;if(s.n>=e.goal&&!s.got){s.got=1;P.own[e.item]=(P.own[e.item]||0)+1;setTimeout(()=>{confetti();
    modal(`${say(e.host,`You did it! ${e.goal} right answers during the ${esc(e.n)}. The ${esc(ITEM[e.item].name)} is yours. Put it on someone in the Party screen.`,'happy')}<div class="row" style="margin-top:14px"><button class="btn" data-act="close-modal">Wonderful</button></div>`)},400)}}}}
function srDue(){const now=Date.now();return QS.filter(q=>{const r=P.sr[q.q];return r?r.due<=now&&r.b<6:isMissed(q)})}
function plusPool(kind){const due=shuf(srDue()).sort((a,b)=>((P.sr[a.q]||{b:0}).b)-((P.sr[b.q]||{b:0}).b));
  if(kind==='review')return due.slice(0,10);
  if(kind==='quick'){const seen=new Set(due.map(q=>q.q));const fresh=shuf(QS.filter(q=>!P.q[q.q]&&!seen.has(q.q)&&q.d<=5));return due.slice(0,3).concat(fresh).concat(shuf(QS)).filter((q,i,a)=>a.findIndex(x=>x.q===q.q)===i).slice(0,5)}
  if(kind==='rush'){let out=[];for(const d of RUSH)out=out.concat(shuf(QS.filter(q=>q.d===d)).slice(0,5));return out}
  return []}

/* ---------- boss rush ---------- */
const RUSH=[1,2,3,4,5,6,7];
const rushOpen=()=>RUSH.every(d=>(P.boss[d]||0)>=70);
function rushPick(Q,ok){if(!Q.rush||ok)return;Q.rush.lives--}
function rushNext(Q){if(!Q.rush)return false;if(Q.rush.lives<=0){finishQuiz();render();window.scrollTo(0,0);return true}
  if((Q.i+1)%5===0&&Q.i+1<Q.list.length){Q.d=RUSH[(Q.i+1)/5];Q.i++;Q.combo=Q.combo;toast(`Round ${(Q.i/5)+1}: ${CREW[Q.d].name} steps up!`);render();window.scrollTo(0,0);return true}return false}
function plusFinish(Q){if(Q.rush){const cleared=Q.rush.lives>0?RUSH.length:Math.floor(Q.i/5);Q.rush.cleared=Math.max(0,cleared);
    const first=Q.rush.cleared===RUSH.length&&!P.rush.clears;P.rush.best=Math.max(P.rush.best,Q.rush.cleared);if(Q.rush.cleared===RUSH.length){P.rush.clears++;addBits(300,'boss rush');if(first){addTix(2,'boss rush');badge('rush')}confetti()}else addBits(Q.rush.cleared*20,'boss rush');save();return true}
  if(Q.kind==='quiz'||Q.kind==='quick')rtMark('battle');if(Q.kind==='review'){rtMark('review');P.stats.reviews=(P.stats.reviews||0)+1}return false}
function vRushEnd(Q){const c=Q.rush.cleared,all=c===RUSH.length;
  return `<div class="victory">${all?'RUSH CLEARED!':'THE RUSH ENDS'}</div><div class="row" style="justify-content:center;gap:2px">${RUSH.map((d,i)=>spr(d,i<c?'cheer':'boss',80)).join('')}</div>
${pip(all?`All seven guardians in a row with hearts to spare. That is champion stuff. +300 bits${P.rush.clears===1?' and 2 tickets':''}.`:`You cleared ${c} of 7 rounds${c?`, +${c*20} bits`:''}. Your best is ${P.rush.best}. The questions you missed are now in your review deck.`,all?'happy':'think')}
<div class="row"><button class="btn" data-act="px-rush">Try again</button><button class="btn alt" data-go="practice">Back to Battle</button></div>`}

/* ---------- explain it differently ---------- */
const PX_STOP=new Set('which what does that this with from your have will when they them their there would could should about into only also than then most more some other these those used use using file files command commands linux system'.split(' '));
const pxToks=t=>String(t).toLowerCase().match(/[a-z0-9_\-\/\.]{3,}/g)?.filter(w=>!PX_STOP.has(w))||[];
function explainAlt(q){const text=q.q+' '+q.o[q.a]+' '+q.e;const hook=HOOKS.find(([re])=>re.test(text));const qt=new Set(pxToks(text));
  let best=null,bs=0;for(const l of LESSONS){const lt=pxToks(l.t+' '+l.what+' '+(l.pts||[]).join(' ')+' '+(l.cmds||[]).map(c=>c.join(' ')).join(' '));let s=0;for(const w of new Set(lt))if(qt.has(w))s+=w.length>5?2:1;if(l.d===q.d)s+=1;if(s>bs){bs=s;best=l}}
  let pt='';if(best&&bs>=3){let ps=0;for(const p of best.pts||[]){let s=0;for(const w of pxToks(p))if(qt.has(w))s++;if(s>ps){ps=s;pt=p}}}
  return `<div class="box altx"><b class="l">${px('quill',14)} In plain words</b>${hook?esc(hook[1]):`The answer is <b>${esc(q.o[q.a])}</b>. ${esc(q.e)}`}
${best&&bs>=3?`<div class="altlesson"><span class="small muted">From the lesson <b>${esc(best.t)}</b>:</span><br>${esc(best.what)}${pt?`<br><span class="small">Key point: ${esc(pt)}</span>`:''}<div style="margin-top:6px"><button class="btn alt small" data-act="open-lesson" data-id="${best.id}">Open this lesson</button></div></div>`:''}</div>`}

/* ---------- daily routine ---------- */
const RT=[{k:'warm',t:'Warm up',s:'Flip 5 spell cards',ic:'book'},{k:'lesson',t:'Learn',s:'Read one lesson',ic:'scroll'},{k:'battle',t:'Battle',s:'Win one 5-question battle',ic:'sword'},{k:'review',t:'Review',s:'Clear your due questions',ic:'refresh'}];
function rtDay(){const t=dayKey();if(P.rt.day!==t){P.rt={day:t,done:{},cards:0}}return P.rt}
function rtMark(k){const r=rtDay();if(r.done[k])return;r.done[k]=1;save();const all=RT.every(s=>r.done[s.k]);if(all){addBits(60,'daily routine');toast('Routine complete for today. Great work!','tix')}}
function rtCard(big){const r=rtDay(),nxt=RT.find(s=>!r.done[s.k]),dueN=srDue().length;
  return `<div class="card titled routine rise" style="--i:1"><span class="wtitle">Today's routine</span>
<p class="small muted" style="margin:0 0 10px">${big?'Same four steps, in the same order, every day. Do the highlighted one next.':'Four steps, same order every day. +60 bits when all four are done.'}</p>
<ol class="rtsteps">${RT.map((s,i)=>{const done=r.done[s.k],cur=nxt&&nxt.k===s.k;return `<li class="${done?'done':''} ${cur?'cur':''}"><span class="n">${done?px('check',18):i+1}</span><span><b>${s.t}</b><br><span class="small">${s.k==='review'&&!done?(dueN?`${dueN} question${dueN===1?'':'s'} due`:'Nothing due yet: a quick battle counts too'):s.s}</span></span>${cur?`<button class="btn small" data-act="px-rt" data-k="${s.k}">Start</button>`:''}</li>`}).join('')}</ol>
${nxt?'':`<p class="small" style="margin:8px 0 0">${px('check',14)} All done for today. Anything more is a bonus.</p>`}</div>`}
function rtGo(k){if(k==='warm'){startCards();go('practice',1)}else if(k==='lesson'){const pt=typeof planToday==='function'&&planToday(),pi=pt&&pt.items.find(i=>i.k==='lesson'&&!P.lessons[i.id]);const l=(pi&&LESSONS.find(x=>x.id===pi.id))||LESSONS.slice().sort((a,b)=>a.d-b.d).find(x=>!P.lessons[x.id])||LESSONS[0];go('learn',l.id)}
  else if(k==='battle'){V.lastQ=0;V.lastK='quiz';startQuiz('quiz',0,5);go('practice',1)}else if(k==='review'){if(srDue().length){V.lastK='review';startQuiz('review',0,10)}else{V.lastK='quick';startQuiz('quick',0,5)}go('practice',1)}}
function quickCard(){return `<div class="card quickstart rise" style="--i:1">${chr(0,'happy',56)}<span style="flex:1"><b class="pix" style="font-size:1.15em">Just 5 minutes?</b><br><span class="small">Five questions picked for you: things that are due first, then something new. No setup, no choices.</span></span><button class="btn gold" data-act="px-quick">Start</button></div>`}

/* ---------- seasonal events ---------- */
function activeEvent(){const t=new Date(),md=(t.getMonth()+1)*100+t.getDate();for(const e of EVENTS){const a=e.from[0]*100+e.from[1],b=e.to[0]*100+e.to[1];if(a<=b?md>=a&&md<=b:md>=a||md<=b)return e}return null}
function eventCard(){const e=activeEvent();if(!e)return '';const s=P.ev[e.id]||{n:0,got:0};const n=Math.min(s.n,e.goal);
  return `<div class="card evcard ev-${e.id} rise" style="--i:2"><div class="evfx" aria-hidden="true"></div><div class="row" style="flex-wrap:nowrap;gap:14px;position:relative">${spr(e.host,s.got?'cheer':'wave',92)}<div style="flex:1;min-width:0"><span class="tag">Seasonal event</span><h2 style="margin:2px 0 4px">${esc(e.n)}</h2>
<p class="small" style="margin:0 0 8px">${s.got?`You earned the <b>${esc(ITEM[e.item].name)}</b>. It only comes back next year, so wear it proudly.`:esc(e.blurb)}</p>
<div class="bar"><i style="width:${pct(n,e.goal)}%"></i></div><span class="small muted">${n} / ${e.goal} correct answers</span></div>${itemCard?`<div class="evitem">${preview(ITEM[e.item])}</div>`:''}</div></div>`}

/* ---------- story chapters ---------- */
const storyOpen=(d,i)=>d?affLvl(d)>=STORY_UNLOCK[i]:lvl(P.xp).n>=PIP_UNLOCK[i];
function storyBox(d){return `<div class="stories"><span class="lab">Stories</span><div class="row" style="gap:6px">${STORIES[d].map((s,i)=>{const open=storyOpen(d,i),read=P.story[d+'-'+i];
  return open?`<button class="wbtn ${read?'':'on'}" data-act="px-story" data-d="${d}" data-i="${i}">${read?'':px('star',12)+' '}Chapter ${i+1}: ${esc(s.t)}</button>`:`<span class="wbtn locked" title="Unlocks at ${d?'friendship':'adventurer level'} ${d?STORY_UNLOCK[i]:PIP_UNLOCK[i]}">${px('lock',12)} Chapter ${i+1} · ${d?'friendship Lv '+STORY_UNLOCK[i]:'level '+PIP_UNLOCK[i]}</span>`}).join('')}</div></div>`}
function storyShow(){const s=V.st,ch=STORIES[s.d][s.i],ln=ch.l[s.k],last=s.k===ch.l.length-1;
  modal(`<span class="tag">${esc(CREW[s.d].name)} · Chapter ${s.i+1}</span><h2 style="margin:4px 0 12px">${esc(ch.t)}</h2>${say(ln[0],esc(ln[1]),last?'happy':'idle')}
<div class="row between" style="margin-top:14px"><span class="small muted">${s.k+1} / ${ch.l.length}</span><span class="row">${s.k?'<button class="btn alt" data-act="px-story-back">Back</button>':''}<button class="btn" data-act="${last?'px-story-end':'px-story-next'}">${last?'The end':'Next'}</button></span></div>`)}
const _addAff0=addAff;addAff=function(d,n){const before=d?affLvl(d):0;_addAff0(d,n);if(!d)return;const after=affLvl(d);STORY_UNLOCK.forEach((u,i)=>{if(before<u&&after>=u)toast(`New story: ${CREW[d].name}, chapter ${i+1}. Find it in the Party screen.`,'tix')})};

/* ---------- emit hook: routine and counters ---------- */
const _emit0=emit;emit=function(ev,a={}){_emit0(ev,a);if(ev==='lesson')rtMark('lesson');if(ev==='card'){const r=rtDay();r.cards=(r.cards||0)+1;if(r.cards>=5)rtMark('warm');save()}};

/* ---------- hands-on tasks (PBQs) ---------- */
function pbqStart(id){const T=PBQS.find(x=>x.id===id);V.pbq=pbqNewState(T);go('pbq')}
function pbqStartFor(T,i){V.pbq=pbqNewState(T);V.pbq.pi=i;return V.pbq}
function pbqNewState(T){return {id:T.id,T,pi:0,res:[],st:T.parts.map(pbqInit)}}
function pbqInit(p){if(typeof pbq7Init==='function'){const x=pbq7Init(p);if(x)return x}return p.k==='order'?{ord:shufNot(p.s.map((_,i)=>i))}:(p.k==='match'||p.k==='pair')?{pool:shuf(p.pairs.map((_,i)=>i)),slot:p.pairs.map(()=>null),sel:null}:p.k==='fill'?{v:p.a.map(()=>'')}:{pick:[]}}
function shufNot(a){let b;do{b=shuf(a)}while(a.length>1&&b.every((x,i)=>x===i));return b}
const pxNorm=s=>String(s).trim().replace(/\s+/g,' ').toLowerCase();
function pbqGrade(p,s){
  if(typeof pbq7Grade==='function'){const g=pbq7Grade(p,s);if(g!==undefined)return g}
  if(p.k==='order')return s.ord.every((x,i)=>x===i);
  if(p.k==='match'||p.k==='pair')return s.slot.every((x,i)=>x===i);
  if(p.k==='fill'){s.okk=p.a.map((acc,i)=>acc.some(x=>pxNorm(x)===pxNorm(s.v[i])));return s.okk.every(Boolean)}
  return s.pick.length===p.a.length&&p.a.every(i=>s.pick.includes(i))}
/* partial credit (0..1), used by the exam simulator and shown after each part */
function pbqScore(p,s){const ok=pbqGrade(p,s);if(ok)return 1;const fr=(a,b)=>b?Math.max(0,a)/b:0;
  if(p.k==='order')return fr(s.ord.filter((x,i)=>x===i).length,s.ord.length);
  if(p.k==='match'||p.k==='pair')return fr(s.slot.filter((x,i)=>x===i).length,s.slot.length);
  if(p.k==='fill')return fr((s.okk||[]).filter(Boolean).length,p.a.length);
  if(p.k==='build')return fr((s.okk||[]).filter(Boolean).length,p.fields.length);
  if(p.k==='fix'){const st=s.fst||pbq7FixState(p,s);const broken=st.some(x=>!x.bad&&!x.ok);if(broken)return 0;return fr(st.filter(x=>x.bad&&x.ok).length,p.fix.length)}
  return fr(s.pick.filter(i=>p.a.includes(i)).length-s.pick.filter(i=>!p.a.includes(i)).length,p.a.length)}
function pbqCheck(){const W=V.pbq,p=W.T.parts[W.pi],s=W.st[W.pi];
  if(p.k==='fill')document.querySelectorAll('.pbqin').forEach(el=>s.v[+el.dataset.i]=el.value);
  if(typeof pbq7Collect==='function')pbq7Collect(p,s);
  const ok=pbqGrade(p,s);
  s.done=true;s.ok=ok;s.part=pbqScore(p,s);W.res[W.pi]=ok;if(ok){addXP(15,'hands-on task');addBits(10);beep(880,.08)}else beep(220,.1);save();render()}
function pbqFinish(){const W=V.pbq,n=W.res.filter(Boolean).length,all=n===W.T.parts.length;const r=P.pbq[W.id]=P.pbq[W.id]||{best:0};r.best=Math.max(r.best,n);r.full=r.full||all;
  if(all){confetti();addBits(30,'task cleared')}if(PBQS.every(t=>P.pbq[t.id]&&P.pbq[t.id].full))badge('pbq-all');W.end=true;save();render()}
const PBQ_KIND={order:'Put in order',match:'Drag and drop',fill:'Fill in',multi:'Select all',fix:'Fix the file',build:'Build the rule',pair:'Match symptom to cause'};
const PBQ_TITLE={order:'Put in order',match:'Drag and drop',fill:'Fill in the blanks',multi:'Select all that apply',fix:'Fix the file',build:'Build the rule',pair:'Match each symptom to its cause'};
function pbqBody(W,p,s){const dis=s.done?'disabled':'';let body='';
  if(p.k==='order')body=`<ol class="pbqorder" data-drop="order">${s.ord.map((x,i)=>`<li draggable="${!s.done}" data-i="${i}" class="${s.done?(x===i?'right':'wrong'):''}"><span class="grip" aria-hidden="true"></span><span class="t">${esc(p.s[x])}</span>${s.done?'':`<span class="mv"><button class="btn alt small" data-act="px-mv" data-i="${i}" data-dir="-1" aria-label="Move up" ${i?'':'disabled'}>Up</button><button class="btn alt small" data-act="px-mv" data-i="${i}" data-dir="1" aria-label="Move down" ${i<s.ord.length-1?'':'disabled'}>Down</button></span>`}</li>`).join('')}</ol>
${s.done&&!s.ok?`<div class="box"><b class="l">Correct order</b><ol style="margin:0;padding-left:1.3em">${p.s.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></div>`:''}`;
  if(p.k==='match'||p.k==='pair')body=`<div class="pbqmatch"><div class="slots">${p.pairs.map((pr,i)=>{const c=s.slot[i];return `<div class="mrow"><span class="task">${esc(pr[0])}</span><button class="mslot ${c!==null?'full':''} ${s.done?(c===i?'right':'wrong'):''}" data-act="px-slot" data-i="${i}" data-drop="slot" ${dis}>${c!==null?`<code>${esc(p.pairs[c][1])}</code>`:`<span class="small muted">${p.k==='pair'?'Drop a cause here':'Drop a command here'}</span>`}</button>${s.done&&c!==i?`<span class="small fix">${px('check',12)} <code>${esc(pr[1])}</code></span>`:''}</div>`}).join('')}</div>
${s.done?'':`<div class="chips"><span class="lab small muted">${p.k==='pair'?'Causes':'Commands'}: click one, then click its ${p.k==='pair'?'symptom':'task'}, or drag it.</span>${s.pool.filter(i=>!s.slot.includes(i)).map(i=>`<button class="chip ${s.sel===i?'sel':''}" draggable="true" data-act="px-chip" data-i="${i}"><code>${esc(p.pairs[i][1])}</code></button>`).join('')||'<span class="small">All placed. Check your answer when ready.</span>'}</div>`}</div>`;
  if(p.k==='fill'){let i=0;const code=esc(p.code).replace(/\{(\d)\}/g,(m,n)=>{n=+n;const cls=s.done?(s.okk[n]?'right':'wrong'):'';return `<input class="pbqin ${cls}" data-i="${n}" value="${esc(s.v[n])}" placeholder="${esc(p.ph[n]||'')}" size="${Math.max(6,(p.ph[n]||'').length,String(s.v[n]).length)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(p.ph[n]||'blank')}" ${dis}>`});
    body=`<pre class="pbqcode">${code}</pre>${s.done&&!s.ok?`<div class="box"><b class="l">Accepted answers</b>${p.a.map((acc,i)=>`<div><span class="small muted">${esc(p.ph[i]||'blank '+(i+1))}:</span> <code>${acc.map(esc).join('</code> or <code>')}</code></div>`).join('')}</div>`:''}`}
  if(p.k==='multi')body=`<div class="menu">${p.o.map((o,i)=>{const on=s.pick.includes(i);let c='opt multi'+(on?' chosen':'');if(s.done){if(p.a.includes(i))c+=' right';else if(on)c+=' wrong'}return `<button class="${c}" data-act="px-multi" data-i="${i}" aria-pressed="${on}" ${dis}><span class="key">${on||(s.done&&p.a.includes(i))?px('check',16):''}</span><span>${esc(o)}</span></button>`}).join('')}</div>`;
  if(typeof pbq7Body==='function'){const b=pbq7Body(W,p,s,dis);if(b)body=b}
  return body}
function vPbq(){const W=V.pbq;
  if(!W){const done=PBQS.filter(t=>P.pbq[t.id]&&P.pbq[t.id].full).length;let k=0;
    return `<div class="row between rise"><button class="btn alt" data-go="practice">${px('back',16)} Battle</button><span class="tag">${done} / ${PBQS.length} cleared</span></div><h1 class="rise">Hands-on tasks</h1>
${pip("The real exam starts with a few hands-on tasks: putting steps in order, dragging commands onto jobs, and filling in config lines. These practice tasks work the same way, plus fixing broken config files, building commands from parts, and matching symptoms to causes. Take your time: there is no timer here.",'idle')}
${Object.keys(DOMAINS).map(d=>{const ts=PBQS.filter(t=>t.d==d);return `<div class="banner pat pat${d} rise" style="--rc:${RC(d)};--i:${k++}">${mon(+d,'idle',64)}<div style="flex:1"><h2>${REGION_NAME[d]}</h2><span class="small">${ts.length} tasks</span></div></div>
<div class="lablist list rise" style="--rc:${RC(d)};--i:${k++}">${ts.map(t=>{const r=P.pbq[t.id];return `<button class="trow" data-act="px-pbq" data-id="${t.id}">${r&&r.full?px('check',22):px('scroll',22)}<b>${esc(t.t)}<br><span class="small muted" style="font-weight:400">${t.parts.map(p=>(PBQ_KIND[p.k]||p.k)).join(' + ')}${r?` · best ${r.best} of ${t.parts.length}`:''}</span></b></button>`}).join('')}</div>`}).join('')}`}
  const T=W.T;
  if(W.end){const n=W.res.filter(Boolean).length,all=n===T.parts.length;return `<div style="--rc:${RC(T.d)}"><div class="victory">${all?'TASK CLEARED!':'TASK DONE'}</div>${say(T.host,all?'Every part right. That is exactly how the exam wants it done.':`${n} of ${T.parts.length} parts right. Read the explanations, then give it another go. You can retry as often as you like.`,all?'happy':'think')}
<div class="row"><button class="btn" data-act="px-pbq" data-id="${T.id}">Try again</button>${(()=>{const i=PBQS.indexOf(T),nx=PBQS[i+1];return nx?`<button class="btn alt" data-act="px-pbq" data-id="${nx.id}">Next task: ${esc(nx.t)}</button>`:''})()}<button class="btn alt" data-act="px-pbq-menu">All tasks</button></div></div>`}
  const p=T.parts[W.pi],s=W.st[W.pi];const body=pbqBody(W,p,s);
  const last=W.pi===T.parts.length-1;
  return `<div style="--rc:${RC(T.d)}"><div class="row between rise"><button class="btn alt" data-act="px-pbq-menu">${px('back',16)} All tasks</button><span class="tag">${REGION_NAME[T.d]} · Part ${W.pi+1} of ${T.parts.length}</span></div>
<h1 class="rise">${esc(T.t)}</h1><div class="row rise" style="flex-wrap:nowrap;align-items:flex-end;gap:10px">${spr(T.host,s.done?(s.ok?'cheer':'think'):'idle',110)}<div style="flex:1">${say(T.host,esc(T.scene),'idle')}</div></div>
<div class="card titled pbq rise"><span class="wtitle">${(PBQ_TITLE[p.k]||p.k)}</span><h2 style="margin-top:0">${esc(p.p)}</h2>${body}
${s.done?`<div class="box ${s.ok?'why':'trap'}"><b class="l">${s.ok?'Correct!':'Not quite. Here is why'}</b>${!s.ok&&s.part>0?`<p class="small" style="margin:0 0 4px">Partial credit: ${Math.round(s.part*100)}% of this part was right. On the real exam, partly right tasks can still earn some points.</p>`:''}${esc(p.e)}</div><button class="btn" data-act="${last?'px-pbq-end':'px-pbq-next'}">${last?'See results':'Next part'}</button>`:`<button class="btn" data-act="px-pbq-check">Check my answer</button>`}</div></div>`}
/* drag and drop for PBQs (buttons do the same job for keyboard users) */
let DRG=null;
document.addEventListener('dragstart',e=>{const li=e.target.closest&&e.target.closest('.pbqorder li[draggable=true]'),ch=e.target.closest&&e.target.closest('.chip');if(li)DRG={k:'o',i:+li.dataset.i};else if(ch)DRG={k:'c',i:+ch.dataset.i};else return;try{e.dataTransfer.setData('text/plain','x');e.dataTransfer.effectAllowed='move'}catch(err){}});
document.addEventListener('dragover',e=>{if(!DRG)return;const t=e.target.closest&&(e.target.closest('.pbqorder li')||e.target.closest('.mslot'));if(t){e.preventDefault();document.querySelectorAll('.dragover').forEach(x=>x.classList.remove('dragover'));t.classList.add('dragover')}});
document.addEventListener('drop',e=>{if(!DRG||!V.pbq)return;e.preventDefault();const s=V.pbq.st[V.pbq.pi];const li=e.target.closest('.pbqorder li'),sl=e.target.closest('.mslot');
  if(DRG.k==='o'&&li){const to=+li.dataset.i,[x]=s.ord.splice(DRG.i,1);s.ord.splice(to,0,x);s.moved=1}else if(DRG.k==='c'&&sl){const i=+sl.dataset.i;s.slot=s.slot.map(v=>v===DRG.i?null:v);s.slot[i]=DRG.i;s.sel=null}DRG=null;render()});
document.addEventListener('dragend',()=>{DRG=null;document.querySelectorAll('.dragover').forEach(x=>x.classList.remove('dragover'))});

/* ---------- sandbox server ---------- */
const RUNESTONES={ASH:'Hidden files',OAK:'The auth log',ELM:'Deep folders',YEW:'The locked door',FIR:'The sleepy service'};
function sbSetup(s){s.host='realm-srv';w(s,'/home/student/README.txt',"Welcome to the realm server. Nothing here can break, so explore freely.\n\nFive runestones are hidden on this machine. Each one holds a word like RUNE-XXX.\nClues:\n  1. Some files hide. (ls -a)\n  2. The auth log remembers every login. It is locked to root. (sudo, grep)\n  3. One runestone is buried deep under /opt. (find)\n  4. A door in your home folder is locked, but you own it. (ls -l, chmod)\n  5. A service is asleep. Wake it, then read its journal. (systemctl, journalctl)\n",0o644,'student');
  w(s,'/home/student/.rune',"You found a runestone: RUNE-ASH\nHidden files start with a dot. ls -a shows them.\n",0o644,'student');
  w(s,'/home/student/vault/locked.txt',"The door creaks open: RUNE-YEW\nYou owned this file, so you could give yourself read permission.\n",0o000,'student');
  w(s,'/opt/archive/2019/q3/old/misc/runestone.txt',"Buried treasure: RUNE-ELM\nfind / -name 'rune*' would have found this too.\n",0o644,'root');
  const L=[];for(let i=0;i<14;i++)L.push(`Dec 2${i%9} 0${i%9}:1${i%6}:0${i%7} realm-srv sshd[${2100+i*7}]: ${i%3?'Accepted publickey for student from 10.0.0.'+(10+i):'Failed password for invalid user admin from 203.0.113.'+(40+i)} port ${50000+i*13} ssh2`);
  L.splice(9,0,'Dec 24 03:33:33 realm-srv sshd[3333]: an old message hides here: RUNE-OAK');w(s,'/var/log/secure',L.join('\n')+'\n',0o600,'root');
  w(s,'/var/log/messages',"Dec 24 08:00:01 realm-srv systemd[1]: Started Daily cleanup.\nDec 24 08:00:02 realm-srv kernel: e1000: eth0 NIC Link is Up 1000 Mbps\nDec 24 08:05:10 realm-srv chronyd[612]: Selected source 192.168.1.1\n",0o644,'root');
  w(s,'/etc/motd',"  Linux+ Quest realm server. Be curious.\n",0o644,'root');w(s,'/etc/hostname','realm-srv\n',0o644,'root');
  w(s,'/etc/os-release','NAME="Rocky Linux"\nVERSION="9.5 (Blue Onyx)"\nID="rocky"\nPRETTY_NAME="Rocky Linux 9.5 (Blue Onyx)"\n',0o644,'root');
  w(s,'/etc/hosts','127.0.0.1   localhost\n10.0.0.5    realm-srv\n10.0.0.6    harbor\n10.0.0.7    keep\n',0o644,'root');
  w(s,'/srv/www/index.html','<h1>Hello from the realm</h1>\n',0o644,'root');w(s,'/home/student/notes/todo.txt','- learn find\n- learn grep\n- open every runestone\n',0o644,'student');
  s.svc.runeguard={desc:'Runeguard, keeper of the last runestone',state:'inactive',enabled:false,log:['Runeguard is asleep. Start me with systemctl.'],check:x=>{x.svc.runeguard.log.push('Runeguard woke up and says: RUNE-FIR');return null}};
  s.svc.nginx={desc:'The nginx web server',state:'active',enabled:true,port:80,log:['Started nginx.']}}
function sbEnter(){if(!V.sb)V.sb={def:{id:'sandbox',d:6,steps:[],t:'Free-roam server'},sys:newSys(sbSetup),out:'<span class="muted">Connected to realm-srv. Try: cat README.txt</span>\n',cur:0,hints:0,used:false,h:[],hi:0,fin:true,seen:0};V.lab=V.sb;go('sandbox')}
function sbPaint(){const L=V.sb;if(!L)return;const t=document.getElementById('term');if(!t)return;t.innerHTML=L.out;t.scrollTop=t.scrollHeight;const p=document.getElementById('ps1');if(p)p.textContent=ps1(L.sys);
  const blocks=[...t.querySelectorAll('.blk')];for(const b of blocks.slice(L.seen||0)){const txt=b.textContent,nl=txt.indexOf('\n'),cmd=txt.slice(0,nl),outp=txt.slice(nl+1);
    for(const m of outp.matchAll(/RUNE-([A-Z]{3})/g)){const c=m[1];if(RUNESTONES[c]&&!cmd.includes('RUNE-')&&!P.runes[c]){P.runes[c]=1;addBits(30,'runestone');toast(`Runestone found: ${RUNESTONES[c]}`,'tix');
      if(Object.keys(RUNESTONES).every(k=>P.runes[k])){addBits(150,'all runestones');addTix(1,'runestones');badge('runes');confetti()}save()}}}L.seen=blocks.length;
  const r=document.getElementById('runes');if(r)r.innerHTML=runeRow()}
const runeRow=()=>Object.entries(RUNESTONES).map(([k,n])=>`<span class="rune ${P.runes[k]?'on':''}" title="${esc(n)}">${P.runes[k]?k:'?'}</span>`).join('');
function vSandbox(){const L=V.sb;if(!L){setTimeout(sbEnter,0);return ''}const T=TERMS[P.term]||{};
  return `<div style="--rc:${RC(6)}"><div class="row between rise"><button class="btn alt" data-go="labs">${px('back',16)} Dungeons</button><span class="tag">Free roam · no goals, no timer</span></div>
<h1 class="rise">The realm server</h1><div class="row rise" style="flex-wrap:nowrap;align-items:flex-end;gap:10px">${spr(6,'idle',120)}<div style="flex:1">${say(6,"A whole pretend server, just for poking around. Read the logs, look in /etc, start and stop services. Nothing breaks. And somewhere on it, five runestones are hidden. Start with cat README.txt.",'idle')}</div></div>
<div class="labgrid rise"><div class="steps"><span class="wtitle" style="--rc:var(--btn)">Runestones</span><div class="runes" id="runes">${runeRow()}</div><p class="small muted">Each one is worth 30 bits. Find all five for a ticket and a badge.</p>
<h3 style="margin:14px 0 6px">Things to try</h3><ul class="small tries"><li><code>ls -la /etc</code></li><li><code>cat /etc/os-release</code></li><li><code>tail /var/log/messages</code></li><li><code>systemctl status nginx</code></li><li><code>ps aux</code>, <code>df -h</code>, <code>ip addr</code></li><li><code>find / -name '*.txt'</code></li><li><code>grep -r realm /etc</code></li></ul>
<button class="btn alt small" data-act="px-sb-reset">Reset the server</button></div>
<div><div class="console" style="${T.bg?`--term:${T.bg};--termink:${T.fg};--tp:${T.p}`:''}">${['left:6px;top:6px','right:6px;top:6px','left:6px;bottom:6px','right:6px;bottom:6px'].map(s=>`<i class="rivet" style="${s}"></i>`).join('')}
<div class="term" id="term" tabindex="0" aria-label="Sandbox terminal output" role="log"></div>
<label class="tin"><span id="ps1"></span><input id="cmd" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type a command and press Enter"></label></div>
<p class="small muted" style="margin-top:10px"><span class="kbd">help</span> lists commands · <span class="kbd">Up</span> repeats · <span class="kbd">Tab</span> completes</p></div></div></div>`}

/* ---------- study / break timer ---------- */
function focusLabel(){const el=document.getElementById('focusbtn');return el&&el.querySelector('.ft')}
function focusStop(msg){if(FT){clearInterval(FT.i);FT=null}const f=focusLabel();if(f){f.textContent='Focus';f.style.display=''}if(msg)toast(msg)}
function focusRun(phase){if(FT)clearInterval(FT.i);const min=phase==='study'?P.set.focusMin:P.set.breakMin;FT={phase,end:Date.now()+min*60000};
  const tick=()=>{const f=focusLabel();if(!f||!FT)return;const left=Math.max(0,FT.end-Date.now());f.textContent=`${phase==='study'?'Study':'Break'} ${Math.floor(left/60000)}:${String(Math.floor(left/1000)%60).padStart(2,'0')}`;f.style.display='inline';
    if(left<=0){focusStop();beep(660,.15);if(phase==='study'){P.stats.focus++;badge('focus');addXP(30,'focus session');emit('focus');
      modal(`${pip(`That was ${P.set.focusMin} good minutes. Time for a ${P.set.breakMin}-minute break: stand up, stretch, drink some water, look at something far away.`,'happy')}<div class="row" style="margin-top:14px"><button class="btn" data-act="px-break">Start the break</button><button class="btn alt" data-act="close-modal">Skip the break</button></div>`)}
      else modal(`${pip('Break is over. One more round?','idle')}<div class="row" style="margin-top:14px"><button class="btn" data-act="px-study">Yes, one more round</button><button class="btn alt" data-act="px-done">Done for now</button></div>`)}};
  FT.i=setInterval(tick,1000);tick()}
toggleFocus=function(){if(FT)focusStop('Focus session stopped');else focusRun('study')};

/* ---------- save files (work across the web app and the desktop app) ---------- */
async function saveFile(){const data=JSON.stringify({app:'linux-plus-quest',saved:new Date().toISOString(),progress:P},null,1),fn=`linux-plus-quest-save-${dayKey()}.json`;
  /* inside the claude.ai viewer, files go through its downloads capability */
  if(window.claude&&typeof window.claude.use==='function'){try{const dl=await window.claude.use('downloads');if(dl){await dl.save({filename:fn,data});toast('Save file downloaded');return}}catch(e){toast('The download was cancelled.');return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));
  a.download=`linux-plus-quest-save-${dayKey()}.json`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Save file downloaded')}
function loadFile(f){const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result);const x=j.progress||j;if(x.v!==2)throw 0;P=Object.assign(JSON.parse(JSON.stringify(DEF)),x);P.set=Object.assign({},DEF.set,x.set);metaInit();
  P.sr=x.sr||{};P.pbq=x.pbq||{};P.rush=x.rush||{best:0,clears:0};P.rt=x.rt||{day:'',done:{},cards:0};P.story=x.story||{};P.ev=x.ev||{};P.runes=x.runes||{};save();applySet();toast('Progress loaded');render()}catch(e){toast('That file is not a Linux+ Quest save.')}};r.readAsText(f)}
document.addEventListener('change',e=>{if(e.target.id==='loadfile'&&e.target.files[0])loadFile(e.target.files[0])});

/* ---------- actions ---------- */
function plusAct(a,d,b){const W=V.pbq;
  switch(a){
  case 'px-review':V.lastK='review';startQuiz('review',0,10);go('practice',1);break;
  case 'px-quick':V.lastK='quick';startQuiz('quick',0,5);go('practice',1);break;
  case 'px-rush':V.lastK='rush';startQuiz('rush',0,35);go('practice',1);break;
  case 'px-explain':{const it=V.quiz&&V.quiz.list[V.quiz.i];if(it){it.alt=!it.alt;render()}break}
  case 'px-rt':rtGo(d.k);break;
  case 'px-fullcamp':V.fullcamp=!V.fullcamp;render();break;
  case 'px-pbq':pbqStart(d.id);break;
  case 'px-pbq-menu':V.pbq=null;go('pbq');break;
  case 'px-pbq-check':pbqCheck();break;
  case 'px-pbq-next':W.pi++;render();window.scrollTo(0,0);break;
  case 'px-pbq-end':pbqFinish();window.scrollTo(0,0);break;
  case 'px-mv':{const s=W.st[W.pi],i=+d.i,j=i+ +d.dir;s.moved=1;[s.ord[i],s.ord[j]]=[s.ord[j],s.ord[i]];render();setTimeout(()=>{const x=document.querySelector(`[data-act=px-mv][data-i="${j}"][data-dir="${d.dir}"]`)||document.querySelector(`[data-act=px-mv][data-i="${j}"]`);x&&x.focus()},0);break}
  case 'px-chip':{const s=W.st[W.pi];s.sel=s.sel===+d.i?null:+d.i;render();break}
  case 'px-slot':{const s=W.st[W.pi],i=+d.i;if(s.sel!==null){s.slot=s.slot.map(v=>v===s.sel?null:v);s.slot[i]=s.sel;s.sel=null}else if(s.slot[i]!==null)s.slot[i]=null;render();break}
  case 'px-multi':{const s=W.st[W.pi],i=+d.i;s.pick=s.pick.includes(i)?s.pick.filter(x=>x!==i):s.pick.concat(i);render();break}
  case 'px-sandbox':sbEnter();break;
  case 'px-sb-reset':V.sb=null;sbEnter();break;
  case 'px-story':V.st={d:+d.d,i:+d.i,k:0};storyShow();break;
  case 'px-story-next':V.st.k++;storyShow();break;
  case 'px-story-back':V.st.k=Math.max(0,V.st.k-1);storyShow();break;
  case 'px-story-end':{const key=V.st.d+'-'+V.st.i;closeModal();if(!P.story[key]){P.story[key]=1;addBits(40,'story chapter');if(Object.keys(P.story).length>=10)badge('stories');save()}render();break}
  case 'px-break':closeModal();focusRun('break');break;
  case 'px-study':closeModal();focusRun('study');break;
  case 'px-done':closeModal();toast('Nice session. See you next time.');break;
  case 'px-savefile':saveFile();break;
  case 'px-loadfile':document.getElementById('loadfile').click();break;
  default:if(typeof sixAct==='function')sixAct(a,d,b);
  }}

/* ---------- new cards on the Battle page ---------- */
function plusPractice(){const due=srDue().length,done=PBQS.filter(t=>P.pbq[t.id]&&P.pbq[t.id].full).length,beaten=RUSH.filter(d=>(P.boss[d]||0)>=70).length,open=rushOpen();
  return `<div class="three plus3"><div class="card titled" style="--rc:#2f6b5e"><span class="wtitle">Weak-spot review</span><p style="margin-top:0">Questions you missed come back after 10 minutes, then after 1, 2, 4, 8, 16 and 32 days as you keep getting them right.</p>
<p class="pix" style="margin:0 0 8px">${due?`${due} due now`:'Nothing due right now'}</p><button class="btn" data-act="px-review" ${due?'':'disabled'}>Review ${Math.min(due,10)||''}</button></div>
<div class="card titled" style="--rc:#5a4a8a"><span class="wtitle">Hands-on tasks</span><p style="margin-top:0">Practice versions of the exam's performance-based questions: put steps in order, drag commands onto tasks, fill in config files.</p>
<p class="pix" style="margin:0 0 8px">${done} / ${PBQS.length} cleared</p><button class="btn" data-go="pbq">Open the tasks</button></div>
<div class="card titled" style="--rc:#7a2b2b"><span class="wtitle">Boss rush</span><p style="margin-top:0">All seven guardians back to back, five questions each, three hearts for the whole run. Skills still work.</p>
${open?`<p class="pix" style="margin:0 0 8px">Best: ${P.rush.best} / 7 rounds</p><button class="btn" data-act="px-rush">Start the rush</button>`:`<p class="pix" style="margin:0 0 8px">${px('lock',14)} Beat every region boss first (${beaten} / 7)</p><div class="bar"><i style="width:${pct(beaten,7)}%"></i></div>`}</div></div>`}
