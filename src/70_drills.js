/* ==== 7.0 Phase 1A: "Read the Signs" output drills ====
   A drill shows real-looking command output above the question. After answering, the evidence step asks which
   lines prove the answer (setting: evidence, on by default). Drills also mix into region battles (setting: mixDrills). */
function odPanel(q,it,shown){const lines=String(q.out).split('\n'),evOn=P.set.evidence!==false&&q.ev&&q.ev.length,ask=shown&&evOn&&!it.evDone,res=shown&&it.evDone==='done';
  const pick=it.evPick||[];
  const body=lines.map((l,i)=>{let c='odl';if(ask&&pick.includes(i))c+=' pick';if(res){if(q.ev.includes(i))c+=' ev';else if(pick.includes(i))c+=' miss'}
    const inner=`<span class="ln" aria-hidden="true">${i+1}</span><span class="tx">${esc(l)||'&nbsp;'}</span>`;
    return ask?`<button class="${c}" data-act="px-evl" data-i="${i}" aria-pressed="${pick.includes(i)}" aria-label="Line ${i+1}: ${esc(l)}">${inner}</button>`:`<div class="${c}">${inner}</div>`}).join('');
  return `<div class="odterm ${q.wrap?'wrap':''}" role="group" aria-label="Command output"><div class="odbar"><i></i><i></i><i></i><span>terminal</span></div><div class="odcmd"><span class="pr">$</span> ${esc(q.cmd)}</div><div class="odout">${body}</div></div>
${ask?`<div class="odask" aria-live="polite"><b>Evidence:</b> tap the line${q.ev.length>1?'s':''} that prove${q.ev.length>1?'':'s'} the answer, then check. <span class="small muted">(${q.ev.length} line${q.ev.length>1?'s':''})</span><div class="row" style="margin-top:6px"><button class="btn small" data-act="px-ev" ${pick.length?'':'disabled'}>Check my lines</button><button class="btn alt small" data-act="px-evskip">Skip</button></div></div>`:''}
${res?`<div class="odask small" aria-live="polite">${it.evOk?px('check',14)+' Spot on: those are the lines that prove it.':`The lines that prove it are highlighted: ${q.ev.map(i=>i+1).join(', ')}.`}</div>`:''}`}
function evCurrent(){const Q=V.quiz;return Q&&Q.list?Q.list[Q.i]:null}
const DRILLS=()=>QS.filter(q=>q.drill);
function drillStats(){const S=S6();S.ev=S.ev||{tried:0,ok:0};return S.ev}

/* drills quiz kind, and the option to keep drills out of region battles */
const _sq7=startQuiz;startQuiz=function(kind,d,n){
  if(kind==='drills'){const all=DRILLS().filter(q=>!d||d==='0'||(String(d).includes('.')?q.ob===d:q.d===+d));const rank=q=>isMissed(q)?0:!P.q[q.q]?1:2;
    const pool=shuf(all).sort((a,b)=>rank(a)-rank(b)).slice(0,n||5);if(!pool.length){V.quiz={mode:'menu',note:'No drills here yet.'};return}
    V.quiz={mode:'run',kind:'drills',d:String(d).includes('.')?+String(d)[0]:+d||0,obj:String(d).includes('.')?d:undefined,t0:Date.now(),list:pool.map(q=>({q,ord:shuf([0,1,2,3]),pick:null})),i:0,ok:0,combo:0,best:0,gained:0,mp:2,guard:false,timed:false,end:0};return}
  _sq7(kind,d,n);const Q=V.quiz;
  if(P.set.mixDrills===false&&Q&&Q.list&&kind!=='exam'&&kind!=='exam7'){const have=new Set(Q.list.map(x=>x.q.q));
    Q.list=Q.list.map(x=>{if(!x.q.drill)return x;const alt=shuf(QS.filter(q=>!q.drill&&q.d===x.q.d&&!have.has(q.q)))[0];if(!alt)return x;have.add(alt.q);return {q:alt,ord:shuf([0,1,2,3]),pick:null}})}};

/* Training Hall station */
const _hall7=sixHallStations;sixHallStations=function(){const st=drillStats(),n=DRILLS().length,seen=DRILLS().filter(q=>P.q[q.q]).length;
  return _hall7()+`<div class="station rise" style="--rc:var(--r5)"><div class="st-art">${chr(5,'happy',96)}</div><div class="st-body"><span class="tag">${CREW[5].name} hosts</span><h2>${px('scroll',22)} Read the Signs</h2><p>Real command output, one question. Then point at the lines that prove your answer, the way you would on a real server.</p><p class="small muted">${seen} / ${n} drills seen${st.tried?` · evidence ${Math.round(st.ok*100/st.tried)}% right`:''}</p><button class="btn" data-go="drills">Begin drill</button></div></div>`};

function vDrills(){const st=drillStats(),all=DRILLS();
  const groups=[1,2,3,4,5].map(d=>{const objs=OBJ.filter(o=>o[0][0]===String(d)).map(([o,name])=>{const ds=all.filter(q=>q.ob===o),done=ds.filter(q=>P.q[q.q]&&P.q[q.q].s>0).length;
      return ds.length?`<div class="sylrow"><div class="syid">${o}</div><div class="syl-main"><b>${esc(name)}</b><div class="small muted">${ds.map(q=>esc(q.cmd.split(' ')[0])).filter((x,i,a)=>a.indexOf(x)===i).join(' · ')}</div></div><div class="sy-side"><span class="small">${done}/${ds.length} solved</span><button class="btn small" data-act="px-drill" data-d="${o}">Practice</button></div></div>`:''}).join('');
    return `<div class="card titled syl rise" style="--rc:var(--r${d})"><span class="wtitle">Domain ${d}.0 · ${esc(DOMAINS[d].n)}</span><div class="sylrows">${objs}</div></div>`}).join('');
  return `<div class="row between rise"><button class="btn alt" data-go="arcade">${px('back',16)} Training Hall</button><span class="tag">${all.length} drills</span></div><h1 class="rise">Read the Signs</h1>
${say(5,'On the exam, and at work, the answer is usually sitting in the output. Read slowly: the first line that looks wrong is often the clue.','idle')}
<div class="card rise"><div class="row"><button class="btn" data-act="px-drill" data-d="0">5 mixed drills</button>${[1,2,3,4,5].map(d=>`<button class="btn alt" data-act="px-drill" data-d="${d}">Domain ${d}</button>`).join('')}</div>
<p class="small muted" style="margin-bottom:0">Evidence step: ${P.set.evidence!==false?'on':'off'} · drills in region battles: ${P.set.mixDrills!==false?'on':'off'} (change both in Options).${st.tried?` You have picked the right lines ${st.ok} of ${st.tried} times.`:''}</p></div>${groups}`}


const _sixAct7d=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-drill':V.lastK='drills';V.lastQ=d.d;startQuiz('drills',d.d,5);go('practice',1);return;
  case 'px-evl':{const it=evCurrent();if(!it)return;it.evPick=it.evPick||[];const i=+d.i,k=it.evPick.indexOf(i);if(k>=0)it.evPick.splice(k,1);else it.evPick.push(i);render();return}
  case 'px-ev':{const it=evCurrent();if(!it)return;const ev=it.q.ev,pk=(it.evPick||[]).slice().sort((x,y)=>x-y);it.evOk=pk.length===ev.length&&ev.every(i=>pk.includes(i));it.evDone='done';
    const st=drillStats();st.tried++;if(it.evOk){st.ok++;addXP(2,'Evidence found')}save();render();return}
  case 'px-evskip':{const it=evCurrent();if(it)it.evDone='skip';render();return}
}return _sixAct7d(a,d,b)};
