/* ==== 8.0: Log detective ==== */
function csS(){const S=S6();S.cases=S.cases||{};return S.cases}
function csStart(id){const C=CASES.find(x=>x.id===id);const n=C.timeline.length;let ord=shuf([...Array(n).keys()]);if(ord.every((x,i)=>x===i))ord.reverse();
  V.cs={id,step:0,ord,tab:Object.keys(C.logs)[0],pick:null,first:[],msg:'',mc:{cause:shuf([0,1,2,3]),fix:shuf([0,1,2,3])},chosen:{},tries:0};go('cases')}
function csProofOK(C,tab,line){const [f,l]=C.proof;return tab===f&&(Array.isArray(l)?l.includes(line):l===line)}
function csLogView(C,S){const lines=C.logs[S.tab].split('\n');const proofStep=S.step===1;
  return `<div class="cstabs row" role="tablist">${Object.keys(C.logs).map(k=>`<button class="btn small ${k===S.tab?'':'alt'}" role="tab" aria-selected="${k===S.tab}" data-act="px-cstab" data-k="${esc(k)}"><code>${esc(k)}</code></button>`).join('')}</div>
<div class="odterm wrap"><div class="odbar"><i></i><i></i><i></i><span>${esc(S.tab)}</span></div><div class="odcmd"><span class="pr">$</span> ${esc(S.tab.startsWith('/')?'less '+S.tab:S.tab)}</div><div class="odout">${lines.map((l,i)=>{const sel=proofStep&&S.pick&&S.pick[0]===S.tab&&S.pick[1]===i;const done=S.step>1&&csProofOK(C,S.tab,i);
  const inner=`<span class="ln">${i+1}</span><span class="tx">${esc(l)||'&nbsp;'}</span>`;return proofStep?`<button class="odl ${sel?'pick':''}" data-act="px-csline" data-i="${i}" aria-pressed="${!!sel}">${inner}</button>`:`<div class="odl ${done?'ev':''}">${inner}</div>`}).join('')}</div></div>`}
function csMC(C,S,key){const Q=C[key],ord=S.mc[key],ch=S.chosen[key];return `<h3>${esc(Q.q)}</h3><div class="menu">${ord.map((k,j)=>`<button class="opt ${ch!==undefined?(k===0?'right':k===ch?'wrong':''):''}" data-act="px-csmc" data-k="${k}" data-q="${key}" ${ch!==undefined?'disabled':''}><span class="key">${j+1}</span><span>${esc(Q.o[k])}</span></button>`).join('')}</div>
${ch!==undefined?`<div class="box ${ch===0?'':'trap'}"><b class="l">${ch===0?'Right.':'Not quite.'}</b>${esc(Q.e)}${ch!==0&&Q.w&&Q.w[ch]?`<p class="small" style="margin:6px 0 0">Why not "${esc(Q.o[ch])}": ${esc(Q.w[ch])}</p>`:''}</div><button class="btn" data-act="px-csnext">Next</button>`:''}`}
function vCases(){const st=csS(),S=V.cs,C=S&&CASES.find(x=>x.id===S.id);
  if(!C)return `<div class="row between rise"><button class="btn alt" data-go="arcade">${px('back',16)} Training Hall</button><span class="tag">${CASES.filter(c=>st[c.id]).length}/${CASES.length} solved</span></div><h1 class="rise">Log detective</h1>
${say(5,'Every outage leaves footprints in the logs. Read them all, put the events in order, point at the proof, then name the cause and the fix. No rush: the server is already down.','idle')}
<div class="card rise"><div class="vmlgrid">${CASES.map(c=>`<button class="vmlitem ${st[c.id]?'done':''}" data-act="px-case" data-id="${c.id}" style="--rc:var(--r${c.d})"><b>${st[c.id]?px('check',14)+' ':''}${esc(c.t)}</b><span class="small muted">${Object.keys(c.logs).length} logs${st[c.id]?` · best ${st[c.id].best}/4`:''}</span></button>`).join('')}</div></div>`;
  const steps=['Put the events in order','Point at the proof','Name the root cause','Choose the fix'];
  let body='';
  if(S.step===0)body=`<h3>${steps[0]}: earliest at the top.</h3><ol class="csord">${S.ord.map((k,j)=>`<li><span>${esc(C.timeline[k])}</span><span class="row" style="gap:4px"><button class="btn alt small" data-act="px-csmv" data-i="${j}" data-d="-1" ${j?'':'disabled'} aria-label="Move up">↑</button><button class="btn alt small" data-act="px-csmv" data-i="${j}" data-d="1" ${j<S.ord.length-1?'':'disabled'} aria-label="Move down">↓</button></span></li>`).join('')}</ol><button class="btn" data-act="px-csord">Check the order</button>`;
  else if(S.step===1)body=`<h3>${steps[1]}: open the logs above and tap the single line that best proves the cause.</h3><button class="btn" data-act="px-csproof" ${S.pick?'':'disabled'}>That is the line</button>`;
  else if(S.step===2)body=csMC(C,S,'cause');else if(S.step===3)body=csMC(C,S,'fix');
  else{const sc=S.first.filter(Boolean).length;body=`<div class="box"><b class="l">Case closed: ${sc}/4 right first time</b>${esc(C.cause.e)}</div><ol class="small">${C.timeline.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><div class="row"><button class="btn" data-act="px-case" data-id="${C.id}">Play again</button><button class="btn alt" data-act="px-csleave">All cases</button></div>`}
  return `<div class="row between rise"><button class="btn alt" data-act="px-csleave">${px('back',16)} All cases</button><span class="tag">Step ${Math.min(S.step+1,4)} of 4</span></div><h1 class="rise">${esc(C.t)}</h1><p class="rise">${esc(C.brief)}</p>
<div class="card rise">${csLogView(C,S)}</div><div class="card rise">${S.msg?`<p class="small" aria-live="polite">${esc(S.msg)}</p>`:''}${body}</div>`}
function csFinish(C,S){const st=csS();const sc=S.first.filter(Boolean).length;const r=st[C.id]=st[C.id]||{best:0,n:0};r.n++;r.best=Math.max(r.best,sc);addXP(30+sc*10,'Log detective');save()}
const _hall8c=sixHallStations;sixHallStations=function(){return _hall8c()+`<div class="station rise" style="--rc:var(--r5)"><div class="st-art">${chr(5,'idle',96)}</div><div class="st-body"><span class="tag">${CREW[5].name} hosts</span><h2>${px('scroll',22)} Log detective</h2><p>An outage, several logs, one root cause. Build the timeline, point at the proof, choose the fix.</p><button class="btn" data-go="cases">Open a case</button></div></div>`};
const _sixAct8c=sixAct;sixAct=function(a,d,b){const S=V.cs,C=S&&CASES.find(x=>x.id===S.id);switch(a){
  case 'px-case':csStart(d.id);return;
  case 'px-csleave':V.cs=null;render();return;
  case 'px-cstab':S.tab=d.k;render();return;
  case 'px-csmv':{const i=+d.i,j=i+ +d.d;[S.ord[i],S.ord[j]]=[S.ord[j],S.ord[i]];render();return}
  case 'px-csord':{const ok=S.ord.every((k,i)=>k===i);if(S.first[0]===undefined)S.first[0]=ok;if(ok){S.step=1;S.msg='Right order.'}else{S.msg=`${S.ord.filter((k,i)=>k===i).length} of ${S.ord.length} are in the right place. Read the times in the logs again.`}render();return}
  case 'px-csline':S.pick=[S.tab,+d.i];render();return;
  case 'px-csproof':{const ok=csProofOK(C,S.pick[0],S.pick[1]);if(S.first[1]===undefined)S.first[1]=ok;if(ok){S.step=2;S.msg='Yes: that line is the proof.'}else S.msg='That line is part of the story, but not the clearest proof. Try another log.';render();return}
  case 'px-csmc':{const k=+d.k,q=d.q;S.chosen[q]=k;const idx=q==='cause'?2:3;if(S.first[idx]===undefined)S.first[idx]=k===0;S.msg='';render();return}
  case 'px-csnext':{const q=S.step===2?'cause':'fix';if(S.chosen[q]!==0){S.chosen[q]=undefined;S.mc[q]=shuf([0,1,2,3]);S.msg='Have another look and choose again.';render();return}S.step++;S.msg='';if(S.step===4)csFinish(C,S);render();return}
}return _sixAct8c(a,d,b)};
