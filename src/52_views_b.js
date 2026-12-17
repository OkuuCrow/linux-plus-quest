const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const isMissed=q=>P.q[q.q]&&P.q[q.q].m>0&&!P.q[q.q].fix;
function startQuiz(kind,d,n){let pool;
  if(kind==='exam'){pool=[];for(const k in DOMAINS){const c=Math.round(n*DOMAINS[k].p/100);pool.push(...shuf(QS.filter(q=>q.d==k)).slice(0,c))}pool=shuf(pool)}
  else{pool=QS.filter(q=>d==='missed'?isMissed(q):(+d?q.d===+d:true));const rank=q=>isMissed(q)?0:!P.q[q.q]?1:2;pool=shuf(pool).sort((a,b)=>rank(a)-rank(b)).slice(0,n)}
  if(!pool.length){V.quiz={mode:'menu',note:d==='missed'?'No missed questions are waiting. Nice work.':'No questions here yet.'};return}
  V.quiz={mode:'run',kind,d,list:pool.map(q=>({q,ord:shuf([0,1,2,3]),pick:null})),i:0,ok:0,combo:0,best:0,gained:0,timed:kind==='exam'&&V.timed,end:kind==='exam'&&V.timed?Date.now()+90*60000*pool.length/90:0}}
const SWORD='<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M14 2l2 2-9 9-2-2z" fill="#d5dae3" stroke="#1b1a24" stroke-width="1.5"/><path d="M3 11l4 4M2 16l3-3" stroke="#1b1a24" stroke-width="2.2" stroke-linecap="round"/></svg>';
function arena(Q,it){const q=it.q,boss=Q.kind==='boss',exam=Q.kind==='exam',cd=boss?+Q.d:q.d,r=V.react;V.react=null;const hp=100-pct(Q.ok,Q.list.length);
  const ally=boss||exam?0:cd;const allyState=r==='hit'?'attack':r==='miss'?'dodge':it.pick!==null&&it.pick!==q.a&&!exam?'think':'idle';
  const foeState=r==='hit'?'hurt':r==='miss'?'attack':'idle';
  const foe=exam?`<div class="foe"><span class="foename">Grand Tournament</span><div class="row" style="gap:0">${[1,2,3,4,5,6,7].map(d=>spr(d,"idle",64)).join('')}</div></div>`
    :`<div class="foe"><span class="foename">${boss?CREW[cd].name+' · Region boss':MON[cd].n}</span><div class="hp"><i style="width:${hp}%"></i></div>${boss?spr(cd,r==='hit'?'hurt':r==='miss'?'attack':'boss',150,'flip'):mon(cd,foeState,140)}</div>`;
  return `<div class="arena pat pat${cd}" style="--rc:${RC(cd)}"><div class="ground"></div><div class="side">${spr(0,boss||exam?allyState:'idle',boss||exam?140:110)}${ally?spr(ally,allyState,140):''}</div>${foe}
${r==='hit'?`<span class="dmg">-${V.dmg||10}${Q.combo>=5?' CRIT!':''}</span>`:r==='miss'?'<span class="dmg miss">Miss!</span>':''}</div>`}
function vPractice(){const Q=V.quiz;
  if(!Q||Q.mode==='menu'){const missed=QS.filter(isMissed).length;let i=0;
    return `<h1 class="rise">Battle</h1>${Q&&Q.note?`<div class="box">${esc(Q.note)}</div>`:''}<p class="muted rise">Each battle is 5 questions. Right answers hit, wrong answers just miss: you never lose anything, and missed questions return later for a rematch worth EXP again. Keys <span class="kbd">1</span>-<span class="kbd">4</span> answer, <span class="kbd">Enter</span> continues.</p>
<div class="card titled rise" style="--rc:#7a2b2b"><span class="wtitle">Choose your foe</span><div class="foes">
<button class="foetile" data-act="quiz-region" data-d="0">${spr(0,'idle',110)}<b>Mixed battle</b><span class="small muted">Monsters from every region</span></button>
${Object.keys(DOMAINS).map(d=>`<button class="foetile" data-act="quiz-region" data-d="${d}" style="--rc:${RC(d)}">${mon(+d,'idle',110)}<b>${MON[d].n}</b><span class="small muted">${REGION_NAME[d]}</span></button>`).join('')}
<button class="foetile" data-act="quiz-region" data-d="missed">${mon(2,'idle',110)}<b>Rematch</b><span class="small muted">${missed} missed question${missed===1?'':'s'} waiting</span></button></div></div>
<div class="two"><div class="card titled" style="--rc:#3b4a9a"><span class="wtitle">Spell cards</span><p style="margin-top:0">Read what a command does, then recall the spell. ${CARDS.length} cards in the deck, +3 EXP each.</p><button class="btn" data-act="cards">Draw 10 cards</button></div>
<div class="card titled" style="--rc:#8a6200"><span class="wtitle">Grand Tournament</span><p style="margin-top:0">60 questions weighted like the real exam, no feedback until the end. Estimated score on the 100 to 900 scale.</p>
<div class="row"><button class="btn" data-act="exam">Enter the tournament</button><label class="row small" style="gap:6px"><input type="checkbox" id="timed" ${V.timed?'checked':''}> 60-minute timer (optional)</label></div>
${P.exams.length?`<p class="small muted" style="margin-bottom:0">Past scores: ${P.exams.slice(-5).map(x=>x.s).join(', ')}</p>`:''}</div></div>
<div class="card titled" style="--rc:#b3302a"><span class="wtitle">Region bosses</span><p style="margin-top:0">10 questions against the region's guardian. Win with 70% for +100 EXP, +150 bits and a ticket.</p><div class="foes">${Object.keys(DOMAINS).map(d=>`<button class="foetile" data-act="boss" data-d="${d}" style="--rc:${RC(d)}">${spr(+d,P.boss[d]>=70?'cheer':'boss',120)}<b>${CREW[d].name}</b><span class="small muted">${P.boss[d]?(P.boss[d]>=70?'✓ Defeated · best '+P.boss[d]+'%':'Best '+P.boss[d]+'%'):REGION_NAME[d]}</span></button>`).join('')}</div></div>`}
  if(Q.mode==='cards')return vCards();
  if(Q.mode==='end')return vEnd(Q);
  const it=Q.list[Q.i],q=it.q,boss=Q.kind==='boss',exam=Q.kind==='exam',shown=it.pick!==null&&!exam;
  const left=Q.timed?Math.max(0,Math.round((Q.end-Date.now())/60000)):null;const cd=boss?+Q.d:q.d;
  return `<div style="--rc:${RC(cd)}"><div class="row between" style="margin-bottom:8px"><span class="tag">${boss?'Boss battle · ':exam?'Grand Tournament · ':''}Turn ${Q.i+1} of ${Q.list.length}</span><span class="row" style="gap:8px">${Q.combo>=5&&!exam?'<span class="feverbadge">FEVER x2</span>':''}${Q.combo>=2?`<span class="combo">COMBO x${Q.combo}</span>`:''}${left!==null?`<span class="pill">${left} min left</span>`:''}<span class="pill" style="color:${RC(q.d)}">${REGION_NAME[q.d]}</span></span></div>
${arena(Q,it)}
<div class="card battlewin ${Q.combo>=5&&!exam?'fever':''}"><h2 style="margin:0 0 6px;font-family:var(--body);font-weight:700;font-size:1.25em">${esc(q.q)}</h2><div class="menu">
${it.ord.map((k,j)=>{let c='opt';if(shown){if(k===q.a)c+=' right';else if(k===it.pick)c+=' wrong'}else if(exam&&it.pick===k)c+=' chosen';
  return `<button class="${c}" data-act="pick" data-k="${k}" ${shown?'disabled':''}><span class="key">${shown&&k===q.a?'✓':j+1}</span><span>${esc(q.o[k])}</span></button>`}).join('')}</div>
${exam?`<div class="row"><button class="btn" data-act="qnext" ${it.pick===null?'disabled':''}>${Q.i+1<Q.list.length?'Next':'Finish tournament'}</button>${Q.i?'<button class="btn alt" data-act="qprev">Back</button>':''}<button class="btn alt" data-act="pick" data-k="-1">Skip</button></div>`
 :it.pick===null?`<button class="btn alt" data-act="pick" data-k="-1">I do not know yet</button>`:
 `<div class="box ${it.pick===q.a?'why':'trap'}"><b class="l">${it.pick===q.a?(boss?'Direct hit!':'Critical hit! Correct'):it.pick===-1?'No problem. Here is the answer':'Missed! Here is why'}</b>${esc(q.e)}</div>
 <button class="btn" data-act="qnext">${Q.i+1<Q.list.length?'Next turn':'End battle'} <span class="kbd">Enter</span></button>`}</div></div>`}
function pick(k){const Q=V.quiz,it=Q.list[Q.i],q=it.q;if(Q.kind==='exam'){it.pick=k;if(k===-1){it.pick=-1;return next()}render();return}
  if(it.pick!==null)return;it.pick=k;const r=P.q[q.q]=P.q[q.q]||{s:0,m:0};
  if(k===q.a){Q.ok++;Q.combo++;Q.best=Math.max(Q.best,Q.combo);let xp=r.ok?2:10;if(r.m>0&&!r.fix){r.fix=1;badge('comeback');xp=10}r.ok=1;r.s++;if(Q.combo>=3)xp+=2;
    if(Q.combo>=5)xp*=2;V.react='hit';V.dmg=xp;Q.bits=(Q.bits||0)+(Q.combo>=5?10:5);Q.gained+=xp;addXP(xp,Q.combo>=5?'FEVER x2':Q.combo>=3?'combo x'+Q.combo:'');emit('answer',{ok:1,d:q.d,combo:Q.combo,xp,fever:Q.combo>=5});if(Q.combo>=5)badge('combo5');if(Q.combo>=10)badge('combo10');beep(990,.08)}
  else{Q.combo=0;r.m++;r.fix=0;r.s=0;V.react='miss';markActive()}save();render()}
function next(){const Q=V.quiz;if(Q.i+1<Q.list.length){Q.i++}else finishQuiz();render();window.scrollTo(0,0)}
function finishQuiz(){const Q=V.quiz;Q.mode='end';
  if(Q.kind==='exam'){Q.ok=0;for(const it of Q.list){const r=P.q[it.q.q]=P.q[it.q.q]||{s:0,m:0};if(it.pick===it.q.a){Q.ok++;if(!r.ok){r.ok=1;Q.gained+=10}if(r.m>0)r.fix=1}else{r.m++;r.fix=0}}
    Q.score=Math.round(100+800*Q.ok/Q.list.length);P.exams.push({s:Q.score,t:Date.now()});emit('exam',{score:Q.score});if(Q.gained)addXP(Q.gained,'exam answers');
    if(Q.score>=720){if(!P.badges.final){addXP(200,'passing score');}badge('final');confetti()}save();return}
  const p=pct(Q.ok,Q.list.length);if(Q.kind==='boss'){const first=(P.boss[Q.d]||0)<70;emit('boss',{d:+Q.d,win:p>=70,first});P.boss[Q.d]=Math.max(P.boss[Q.d]||0,p);if(p>=70){if(first)addXP(100,'boss defeated');confetti()}save();checkBadges()}}
function vEnd(Q){const p=pct(Q.ok,Q.list.length);
  if(Q.kind==='exam'){const by={};for(const it of Q.list){const d=it.q.d;by[d]=by[d]||{o:0,n:0};by[d].n++;if(it.pick===it.q.a)by[d].o++}const wrong=Q.list.filter(it=>it.pick!==it.q.a);
    const weak=Object.keys(by).sort((a,b)=>by[a].o/by[a].n-by[b].o/by[b].n)[0];const pass=Q.score>=720;
    return `<div class="victory">${pass?'CHAMPION!':'TOURNAMENT OVER'}</div><div class="row" style="justify-content:center;gap:2px">${[1,2,3,0,4,5,6,7].map(d=>spr(d,pass?'cheer':'idle',90)).join('')}</div>
${pip(`Estimated score <b class="pix" style="font-size:1.4em">${Q.score}</b>. ${pass?'That is at or above the 720 passing line. Well done.':`The passing line is 720. ${CREW[weak].name}'s region, ${REGION_NAME[weak]}, is the best place to train next.`}`,pass?'happy':'think')}
<div class="card titled rise"><span class="wtitle">Results by region</span>${Object.keys(by).map(d=>`<div class="row" style="flex-wrap:nowrap;margin:6px 0">${chr(+d,by[d].o/by[d].n>=.75?'happy':'think',44)}<div style="flex:1"><div class="row between"><b class="pix">${REGION_NAME[d]}</b><span>${by[d].o}/${by[d].n}</span></div><div class="bar"><i style="width:${pct(by[d].o,by[d].n)}%;background:${RC(d)}"></i></div></div></div>`).join('')}
<p class="small muted" style="margin-bottom:0">Real exam scores are scaled in ways CompTIA does not publish, so treat this as a rough guide.</p></div>
${wrong.length?`<h2>Review (${wrong.length})</h2>`+wrong.map(it=>`<div class="card" style="--rc:${RC(it.q.d)}"><b>${esc(it.q.q)}</b><p style="margin:.4em 0">Answer: <b>${esc(it.q.o[it.q.a])}</b></p><p class="muted small" style="margin:0">${esc(it.q.e)}</p></div>`).join(''):''}
<div class="row"><button class="btn" data-go="practice">Back to Battle</button></div>`}
  const boss=Q.kind==='boss',won=boss?p>=70:p>=60,d=boss?+Q.d:(+Q.d||0),fd=d||(Q.list[0]?Q.list[0].q.d:1);
  const title=boss?(won?'BOSS DEFEATED!':'THE GUARDIAN HOLDS'):won?'VICTORY!':'IT ESCAPED!';
  const text=`You got <b>${Q.ok} of ${Q.list.length}</b> right. ${Q.best>=3?`Best combo: x${Q.best}. `:''}${boss?(won?'You beat me fair and square. My region is open to you.':'You need 70% to win. The questions you missed come back as rematches, so try again after a short break.'):won?(Q.ok===Q.list.length?'A flawless battle!':'The missed ones return later as rematches.'):'No harm done. Read the explanations, then fight it again. Missed questions return as rematches.'}`;
  return `<div style="--rc:${RC(fd)}"><div class="victory">${title}</div>
<div class="arena pat pat${fd} rise" style="--rc:${RC(fd)};border-radius:10px"><div class="ground"></div><div class="side">${spr(0,won?'cheer':'idle',140)}${!boss&&d?spr(d,won?'cheer':'think',140):''}</div><div class="foe">${boss?spr(d,won?'hurt':'boss',150,'flip'):mon(fd,won?'dead':'idle',140)}</div></div>
<div class="rewards rise" style="--i:1"><span class="xp">+${Q.gained} EXP</span><span class="xp">+${Q.bits||0} bits</span>${boss&&won?'<span class="xp">+1 ticket</span><span class="xp">+150 bits</span>':''}</div>
${say(d,text,boss?(won?'happy':'boss'):won?'happy':'think')}
<div class="rise" style="--i:2">${dailyBox(true)}</div><div class="row rise" style="--i:3;margin-top:16px;justify-content:center"><button class="btn" data-act="again">${boss?'Challenge again':'Battle again'}</button><button class="btn alt" data-go="practice">Battle menu</button><button class="btn alt" data-go="map">World map</button></div></div>`}
/* ---- Command cards (spaced repetition with 5 boxes) ---- */
const CARDS=[];for(const l of LESSONS)for(const c of l.cmds)CARDS.push({k:c[0],front:c[1],back:c[0],d:l.d,from:l.t});
function startCards(){const order=shuf(CARDS).sort((a,b)=>(P.cards[a.k]||0)-(P.cards[b.k]||0)).slice(0,10);V.quiz={mode:'cards',list:order,i:0,flip:false,known:0}}
function vCards(){const Q=V.quiz;if(Q.i>=Q.list.length)return `<div class="victory">CARDS MASTERED</div>${pip(`You knew <b>${Q.known} of ${Q.list.length}</b>. Cards you did not know come back sooner next time.`,'happy')}<div class="row" style="margin-top:14px;justify-content:center"><button class="btn" data-act="cards">Draw 10 more</button><button class="btn alt" data-go="practice">Battle menu</button></div>`;
  const c=Q.list[Q.i];return `<div style="--rc:${RC(c.d)}"><div class="row between"><span class="tag">Spell card ${Q.i+1} of ${Q.list.length}</span><span class="pill" style="color:${RC(c.d)}">${REGION_NAME[c.d]}</span></div><div class="bar" style="margin:10px 0"><i style="width:${pct(Q.i,Q.list.length)}%;background:${RC(c.d)}"></i></div>
<div class="row" style="flex-wrap:nowrap;align-items:flex-end;gap:14px">${spr(c.d,Q.flip?'cheer':'think',130)}<button class="flash ${Q.flip?'flipped':''}" data-act="flip" aria-live="polite">${Q.flip?`<span><span class="tag" style="color:#6e5c43">The spell</span><br><code style="font-size:1.2em">${esc(c.back)}</code><br><span class="small" style="color:#6e5c43">From the tome: ${esc(c.from)}</span></span>`:`<span><span class="tag" style="color:#6e5c43">${CREW[c.d].name} asks: which spell does this?</span><br><b class="pix" style="font-size:1.15em">${esc(c.front)}</b><br><span class="small" style="color:#6e5c43">Think of it, then flip (Space)</span></span>`}</button></div>
<div class="row" style="margin-top:16px">${Q.flip?`<button class="btn" data-act="card-yes">I knew it · +3 EXP <span class="kbd">1</span></button><button class="btn alt" data-act="card-no">Not yet <span class="kbd">2</span></button>`:`<button class="btn" data-act="flip">Flip card</button>`}</div></div>`}
