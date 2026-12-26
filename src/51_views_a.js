const $app=document.getElementById('app');
let V={view:'home'};
const motionOn=()=>P.set.fx!=='simple'&&!P.set.quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
function applySet(){const r=document.documentElement;r.style.setProperty('--fs',P.set.size);
  if(P.set.fontV!==2){P.set.fontV=2;if(P.set.font==='atk')P.set.font='book'}
  r.style.setProperty('--body',P.set.font==='sys'?'system-ui,-apple-system,"Segoe UI",sans-serif':P.set.font==='atk'?"'Atkinson Hyperlegible',system-ui,sans-serif":"'Alegreya',Georgia,serif");
  r.style.setProperty('--pix',P.set.font==='sys'?'system-ui,-apple-system,"Segoe UI",sans-serif':"'Pixelify Sans','Atkinson Hyperlegible',monospace");
  r.classList.toggle('calm',P.set.fx==='simple'||!!P.set.quiet);r.classList.toggle('quiet',!!P.set.quiet);if(P.set.theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',P.set.theme)}
let shownXP=null;
function paintHeader(){const el=document.getElementById('lvl');if(!el)return;const L=lvl(P.xp);
  if(!el.firstChild)el.innerHTML=`<span class="lead">${chr(0,'happy',58,'',true)}</span><span class="nm"></span><span class="lvn"></span><span class="rk"></span><span class="xprow"><span class="lab">EXP</span><span class="xpbar" role="progressbar" aria-label="EXP to next level" aria-valuemin="0" aria-valuemax="100"><i></i></span><span class="xpn"></span></span>`;
  el.querySelector('.nm').textContent=P.name||'Adventurer';el.querySelector('.lvn').textContent='LV '+L.n;el.querySelector('.rk').textContent=P.title&&ITEM[P.title]?ITEM[P.title].name:L.rank;
  const p=pct(P.xp-L.from,L.to-L.from);el.querySelector('.xpbar').setAttribute('aria-valuenow',p);el.querySelector('.xpbar i').style.width=p+'%';
  const from=shownXP===null||!motionOn()?P.xp:shownXP,to=P.xp,t0=performance.now();shownXP=to;const n=el.querySelector('.xpn');
  (function tick(t){const k=Math.min(1,(t-t0)/600),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));n.textContent=`${v-L.from} / ${L.to-L.from}`;if(k<1&&typeof requestAnimationFrame==='function')requestAnimationFrame(tick)})(t0)}
function paintNav(){}
const GAINS=['WIS','INT','grep','patience','uptime','focus','courage','sudo-ness'];
function levelUp(L){emit('level');beep(523,.1);setTimeout(()=>beep(659,.1),110);setTimeout(()=>beep(784,.2),220);setTimeout(()=>beep(1046,.3),340);confetti();
  const g=GAINS.slice().sort(()=>Math.random()-.5).slice(0,3);
  modal(`<div class="victory">LEVEL UP!</div><p class="pix" style="text-align:center;font-size:1.2em;margin:0">LV ${L.n-1} → LV ${L.n} · <b>${esc(L.rank)}</b></p>
  <div class="row" style="justify-content:center;gap:0;margin:12px 0;flex-wrap:nowrap">${[1,2,3,0,4,5,6,7].map(d=>spr(d,'cheer',78)).join('')}</div>
  <div class="rewards">${g.map(x=>`<span class="xp">+1 ${x}</span>`).join('')}<span class="xp">+1 ticket</span><span class="xp">+50 bits</span></div>
  <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" data-act="close-modal">Onward!</button></div>`)}
function modal(html){closeModal();const m=document.createElement('div');m.className='modal';m.id='modal';m.innerHTML=`<div role="dialog" aria-modal="true">${html}</div>`;document.body.append(m);const f=m.querySelector('button,textarea,input');f&&f.focus()}
function closeModal(){const m=document.getElementById('modal');if(m)m.remove()}
function go(v,x){if(v==='trophies'){v='collection';V.ctab='badges'}if(v==='arcade'&&V.view!=='arcade'){V.ar=null}if(typeof QD!=='undefined'&&v!=='arcade')clearInterval(QD);V.view=v;V.arg=x;if(v==='labs')V.lab=x?startLab(x):null;if(v==='learn')V.lesson=x||null;if(v==='practice'&&!x)V.quiz=null;render();window.scrollTo({top:0})}
function quests(){const out=[];const l=LESSONS.slice().sort((a,b)=>a.d-b.d).find(x=>!P.lessons[x.id]);
  if(l)out.push({k:'learn',id:l.id,d:l.d,t:l.t,kind:'Lesson',s:`${l.m} min read in ${REGION_NAME[l.d]}`,xp:20,bits:25});
  const b=LABS.find(x=>!(P.labs[x.id]&&P.labs[x.id].done)&&(!l||x.d<=l.d||Object.keys(P.lessons).length>4));if(b)out.push({k:'labs',id:b.id,d:b.d,t:b.t,kind:b.boss?'Boss dungeon':'Dungeon',s:`${b.m} min, ${b.steps.length} steps at the terminal`,xp:b.steps.length*10+50,bits:b.steps.length*8+40});
  const missed=QS.filter(q=>P.q[q.q]&&P.q[q.q].m>0&&!P.q[q.q].fix).length;
  if(missed)out.push({k:'quiz',qd:'missed',d:0,t:'Rematch: questions you missed',kind:'Battle',s:missed+' waiting, and each is worth EXP again',xp:missed*10,bits:missed*5});
  else{const weak=Object.keys(DOMAINS).filter(d=>!DOMAINS[d].bonus).map(d=>({d,s:regionStats(d).score})).sort((a,b)=>a.s-b.s)[0];out.push({k:'quiz',qd:weak.d,d:+weak.d,t:`Battle the ${MON[weak.d].n}`,kind:'Battle',s:`5 questions in ${REGION_NAME[weak.d]}, your weakest region`,xp:60,bits:25})}
  return out.slice(0,3)}
function vHome(){const L=lvl(P.xp),Q=quests(),R=readiness(),nl=Object.keys(P.lessons).length,nb=LABS.filter(l=>P.labs[l.id]&&P.labs[l.id].done).length;
  const hi=P.name?`Welcome back, <b>${esc(P.name)}</b>!`:'Welcome, adventurer!';
  const msg=P.xp===0?`${hi} I am Pip, your guide. Six friends guard the regions of the Linux+ realm. Lessons, battles and dungeons all earn EXP and bits, and bits open treasure chests. You already hold 3 free tickets. Take the first quest from the board below.`
    :`${hi} You are level ${L.n}, ${esc(L.rank)}. ${Q[0].d?CREW[Q[0].d].name+' has pinned a new quest to the board.':'Your next quest is on the board.'}`;
  if(P.set.routine&&!V.fullcamp)return `${say(0,msg,'happy')}${quickCard()}${rtCard(true)}${eventCard()}<div class="sixrow">${readyCard()}${petCard()}</div><div class="row"><button class="btn alt" data-act="px-fullcamp">Show the whole camp</button></div>`;
  return `${say(0,msg,'happy')}${P.set.routine?'<div class="row" style="margin:-4px 0 14px"><button class="btn alt small" data-act="px-fullcamp">Back to the simple camp</button></div>':''}
<div class="plusrow">${quickCard()}${rtCard(false)}</div>${eventCard()}<div class="sixrow">${readyCard()}${petCard()}</div>
<div class="camp-top"><div class="board rise" style="--i:1"><span class="wtitle">Quest board</span><div class="notes">${Q.map((q,i)=>`<button class="note ${i===0?'main':''}" style="--rot:${[-1.2,1.6,-2][i]}deg" data-act="quest" data-i="${i}"><span class="pin"></span>
<span class="row between" style="flex-wrap:nowrap"><span class="tag" style="color:#6e5c43">${esc(q.kind)}${i===0?' · suggested':''}</span>${q.d?chr(q.d,'idle',i===0?60:46):chr(0,'idle',46)}</span><b>${esc(q.t)}</b><span class="small" style="color:#6e5c43">${esc(q.s)}</span>
<span class="reward"><span class="xp">+${q.xp} EXP</span><span class="xp">+${q.bits} bits</span></span>${i===0?'<span class="btn">Accept quest</span>':''}</button>`).join('')}</div></div>
<div class="card titled ledger rise" style="--i:2"><span class="wtitle">Adventurer</span><dl class="statsheet">
<dt>Name</dt><dd>${esc(P.name||'Adventurer')}</dd><dt>Title</dt><dd>${esc(P.title&&ITEM[P.title]?ITEM[P.title].name:L.rank)}</dd><dt>Level</dt><dd>${L.n} <span class="small muted">(${L.to-P.xp} EXP to next)</span></dd>
<dt>Streak</dt><dd>${P.streak.n} day${P.streak.n===1?'':'s'} <span class="small muted">· ${P.streak.shields} shield${P.streak.shields===1?'':'s'}</span></dd>
<dt>Lessons</dt><dd>${nl} / ${LESSONS.length}</dd><dt>Dungeons</dt><dd>${nb} / ${LABS.length}</dd><dt>Badges</dt><dd>${Object.keys(P.badges).length} / ${BADGES.length}</dd><dt>Readiness</dt><dd>${R}%</dd></dl>
<div class="bar" style="margin-top:10px;--rc:var(--forest-hi)"><i style="width:${R}%"></i></div><p class="small muted" style="margin:6px 0 0">Exam readiness across the five exam regions.</p></div></div>
${pulls()?`<div class="card capnudge rise" style="--i:3">${chest(2,false,64)}<span style="flex:1"><b class="pix" style="font-size:1.15em">${pulls()} treasure chest${pulls()>1?'s':''} ready to open!</b><br><span class="small">Hats, lore cards, titles and terminal themes await.</span></span><button class="btn gold" data-go="capsules">To the vault</button></div>`:''}
<div class="two rise" style="--i:4"><div>${dailyBox()}${riddleBox()}</div><div><div class="card titled"><span class="wtitle">Almost there</span>${nudges().map(n=>`<div class="nudge">${n}</div>`).join('')||'<p class="small muted" style="margin:0">Keep going: new goals appear here when you are close to one.</p>'}<p class="small muted" style="margin-bottom:0">Streak shields cover a missed day automatically, so a break never resets you.</p></div><div class="card titled proclaim"><span class="wtitle">Proclamation</span><p style="margin-top:0">CompTIA Linux+ <b>XK0-006</b>: up to 90 questions in 90 minutes, passing score 720 on a 100 to 900 scale. Some questions are hands-on tasks, which is why the dungeons (labs) matter. Rook's Tinker's Wilds is bonus material, not on the exam.</p>
<p class="small muted" style="margin:0">Use the official objectives as your checklist: <a href="https://www.comptia.org/certifications/linux" target="_blank" rel="noopener">comptia.org/certifications/linux</a></p></div></div></div>
<div class="party rise" style="--i:4"><span class="wtitle" style="--rc:#3a6b2a">Your party</span>${[1,2,3,4,5,6,7].map(d=>{const r=regionStats(d);return `<button class="member" data-act="region" data-d="${d}" style="--rc:${RC(d)}" aria-label="${CREW[d].name}, ${REGION_NAME[d]}, ${r.score}% ready">${spr(d,r.score>=60?'cheer':'idle',138)}<span class="plate">${CREW[d].name}</span><span class="bar"><i style="width:${r.score}%;background:${RC(d)}"></i></span><span class="hearts">${px('heart',11).repeat(Math.min(affLvl(d),5))||'&nbsp;'}</span></button>`}).join('')}</div>
<p class="small muted" style="text-align:center;margin-top:-2px">Each bar shows your readiness in that member's region. Hover to say hello, click to travel there.</p>`}
function vMap(){const q0=quests()[0];const next=q0.d||null;const sel=V.mapsel||next||1;const r=regionStats(sel),D=DOMAINS[sel],c=CREW[sel];
  const items=[...r.ls.map((l,j)=>({k:'learn',id:l.id,t:l.t,done:!!P.lessons[l.id],n:j+1})),...r.bs.map(l=>({k:'labs',id:l.id,t:l.t,done:!!(P.labs[l.id]&&P.labs[l.id].done),lab:1,boss:l.boss}))];const bs=P.boss[sel]||0;
  return `<h1 class="rise">World map</h1><p class="muted rise">Seven regions. Click one to see its lessons and dungeons. Pip stands where your next quest waits.</p>
<div class="win mapwin rise" style="--i:1">${worldMap(sel,next)}</div>
<div class="win titled rise" id="regpanel" style="--rc:${RC(sel)};--i:2"><span class="wtitle">${REGION_NAME[sel]}</span>
<div class="regpanel" style="padding:0"><div class="stagebox pat pat${sel}" style="width:190px;min-height:210px"><div class="floor"></div>${spr(sel,r.score>=60?'cheer':'wave',170)}</div>
<div><span class="tag">${esc(D.n)} · ${pTxt(sel)} · ${r.score}% ready</span><h2 style="margin:.2em 0">${c.name}, ${esc(BIO[sel].cls)}</h2><p style="margin:.2em 0 .6em">"${esc(affLvl(sel)>1?LINES[sel][Math.min(affLvl(sel)-2,2)]:c.hello)}"</p>
<div class="bar"><i style="width:${r.score}%;background:${RC(sel)}"></i></div>
<p class="small muted">${r.lD}/${r.ls.length} lessons · ${r.bD}/${r.bs.length} dungeons · ${r.qD}/${r.qs.length} questions mastered · boss ${bs>=70?'defeated':bs?'best '+bs+'%':'not challenged'}</p>
<div class="row"><button class="btn" data-act="quiz-region" data-d="${sel}">Battle the ${MON[sel].n}</button><button class="btn alt" data-act="boss" data-d="${sel}">Challenge ${c.name}</button></div></div></div>
<div class="stages">${items.map(it=>`<button class="stage ${it.done?'done':''} ${q0.id===it.id?'next':''} ${it.boss?'boss':''}" data-act="node" data-k="${it.k}" data-id="${it.id}" title="${esc(it.t)}"><span class="gem"><span>${it.done?px('check',22):it.boss?px('crown',22):it.lab?px('door',22):it.n}</span></span><span class="l">${esc(it.t.length>30?it.t.slice(0,28)+'…':it.t)}</span></button>`).join('')}</div>
<p class="small muted" style="margin-bottom:0">Numbered seals are lessons, doors are dungeons (hands-on labs), the crown is a boss dungeon. The glowing seal is your suggested next stop.</p></div>`}
const BOOK='<svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true"><path d="M2 3q5-2 9 1v14q-4-3-9-1z" fill="var(--rc)" stroke="#1b1a24" stroke-width="1.8"/><path d="M20 3q-5-2-9 1v14q4-3 9-1z" fill="#fdf6e3" stroke="#1b1a24" stroke-width="1.8"/></svg>';
function vLearn(){if(V.lesson){const l=LESSONS.find(x=>x.id===V.lesson);const list=LESSONS.slice().sort((a,b)=>a.d-b.d);const i=list.indexOf(l);const c=CREW[l.d];
    return `<div style="--rc:${RC(l.d)}"><div class="row between rise"><button class="btn alt" data-go="learn">${px('back',16)} All lessons</button><span class="tag">Lesson ${i+1} of ${list.length} · ${l.m} min · +20 EXP</span></div>
<div class="banner pat pat${l.d} rise" style="--i:1">${chr(l.d,'idle',84)}<div><span class="tag">${REGION_NAME[l.d]} · ${esc(DOMAINS[l.d].n)}</span>${typeof deepObjTag==='function'?deepObjTag(l):''}<h1 style="margin:.1em 0 0;font-size:1.9em">${esc(l.t)}</h1></div></div>
${say(l.d,esc(l.what),'idle')}
<div class="sheet tome rise" style="--i:3"><span class="spine"></span><span class="wtitle">Tome of ${REGION_NAME[l.d]}</span>${P.set.voice?`<button class="btn alt small readpage" data-act="px-speakpage">Read this page aloud</button>`:''}<h2>Key facts</h2><ul>${l.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
<h2>Spells to know</h2><pre class="ex">${l.cmds.map(c=>esc(c[0])+'\n<span class="c">  # '+esc(c[1])+'</span>').join('\n')}</pre>
<div class="box why"><b class="l">Why it matters</b>${esc(l.why)}</div><div class="box trap"><b class="l">Beware! ${c.name}'s ${l.d===6?'warning':'exam trap'}</b>${esc(l.trap)}</div></div>
${typeof deepBlock==='function'?deepBlock(l):''}
${quickCheck(l)}
<div class="row rise" style="--i:4">${P.lessons[l.id]?`<span class="pill" style="color:var(--good)">${px('check',14)} Learned</span>`:`<button class="btn" data-act="lesson-done" data-id="${l.id}">Finish lesson · +20 EXP</button>`}
<button class="btn alt" data-act="quiz-region" data-d="${l.d}">Practice battle</button>${typeof deepPracticeBtn==='function'?deepPracticeBtn(l):''}${list[i+1]?`<button class="btn alt" data-act="open-lesson" data-id="${list[i+1].id}">Next lesson</button>`:''}</div></div>`}
  let k=0;return `<h1 class="rise">Lessons</h1><p class="muted rise">The tomes of each region. Short and literal: 3 to 5 minutes each, 20 EXP and 25 bits each. Read in any order.</p>`+
  Object.entries(DOMAINS).map(([d,D])=>{const ls=LESSONS.filter(l=>l.d==d),dn=ls.filter(l=>P.lessons[l.id]).length;return `<div class="banner pat pat${d} rise" style="--rc:${RC(d)};--i:${k++}">${chr(+d,'idle',64)}<div style="flex:1"><h2>${REGION_NAME[d]}</h2><span class="small">${esc(D.n)} · ${pTxt(d)} · with ${CREW[d].name}</span></div><span class="pix">${dn}/${ls.length}</span></div>
<div class="lablist list rise" style="--rc:${RC(d)};--i:${k++}">${ls.map(l=>`<button class="trow" data-act="open-lesson" data-id="${l.id}">${P.lessons[l.id]?px('check',22):px('book',22)}<b>${esc(l.t)}</b><span class="muted small">${l.m} min</span></button>`).join('')}</div>`}).join('')}

/* ---- Quick Check at the end of a lesson: instant feedback, no penalty ---- */
function qcQuestions(l){const linked=QS.filter(q=>q.l===l.id);if(linked.length)return linked.slice(0,3);
  const keys=l.cmds.map(c=>c[0].split(/\s+/)[0]==='sudo'?c[0].split(/\s+/)[1]:c[0].split(/\s+/)[0]).filter(k=>k&&k.length>2);
  return QS.filter(q=>q.d===l.d&&keys.some(k=>(q.q+' '+q.o.join(' ')).includes(k))).slice(0,2)}
function qcOrder(q){let h=0;for(const ch of q.q)h=(h*31+ch.charCodeAt(0))>>>0;const o=[0,1,2,3];for(let i=3;i>0;i--){h=(h*1103515245+12345)>>>0;const j=h%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o}
function quickCheck(l){const qs=qcQuestions(l);if(!qs.length)return '';if(!V.qc||V.qc.id!==l.id)V.qc={id:l.id,p:{}};const S=V.qc;
  return `<div class="card titled quickcheck rise" style="--i:4"><span class="wtitle">Quick check</span><p class="small muted" style="margin:2px 0 6px">${qs.length} quick question${qs.length>1?'s':''}. Pick an answer to see if it stuck. There is no penalty.</p>
${qs.map((q,n)=>{const pk=S.p[n];const done=pk!==undefined;return `<div class="qcq ${done?(pk===q.a?'ok':'bad'):''}"><b>${n+1}. ${esc(q.q)}</b><div class="qcopts">${qcOrder(q).map(k=>`<button class="qco ${done&&k===q.a?'right':''} ${done&&k===pk&&k!==q.a?'wrong':''}" data-act="qc" data-n="${n}" data-k="${k}" ${done?'disabled':''}>${esc(q.o[k])}</button>`).join('')}</div>${done?`<p class="small qce">${pk===q.a?px('check',14)+' Right. ':'Not quite. '}${esc(q.e)}${pk!==q.a&&q.w&&q.w[pk]?`<br><b>Why not "${esc(q.o[pk])}"?</b> ${esc(q.w[pk])}`:''}</p>`:''}</div>`}).join('')}</div>`}
function qcPick(n,k){const l=LESSONS.find(x=>x.id===V.lesson);if(!l)return;const qs=qcQuestions(l);const q=qs[n];if(!q||(V.qc.p[n]!==undefined))return;V.qc.p[n]=k;
  P.qc=P.qc||{};const r=P.q[q.q]=P.q[q.q]||{s:0,m:0};
  if(k===q.a){r.ok=1;r.s++;if(!P.qc[q.q]){P.qc[q.q]=1;addXP(5,'quick check');emit('answer',{ok:1,d:q.d,combo:0,xp:5})}beep(990,.06)}else{r.m++;r.s=0}save();render()}
