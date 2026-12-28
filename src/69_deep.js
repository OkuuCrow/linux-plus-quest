/* ==== 6.1 Deep Study: lesson deep dives, "why not the others", objective practice, syllabus ==== */
const deepOf=l=>(typeof DEEP!=='undefined'&&DEEP[l.id])||null;
V.dopen=V.dopen||{};
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.dk)V.dopen[t.dataset.dk]=t.open},true);
const dOpen=(k,def)=>(k in V.dopen?V.dopen[k]:def)?'open':'';
function deepObjTag(l){if(l.d>5)return '';const o=lObj(l);return o?` <span class="tag objtag" title="CompTIA Linux+ XK0-006 objective">Objective ${o} · ${esc(objName(o))}</span>`:''}
function objCount(o){return QS.filter(q=>q.d>=1&&q.d<=5&&qObj(q)===o).length}
function deepPracticeBtn(l){if(l.d>5)return '';const o=lObj(l);if(!o)return '';const n=objCount(o);return n>=3?`<button class="btn alt" data-act="px-dpobj" data-id="${o}">Practice objective ${o} (${n})</button>`:''}
function termBlock(steps){return `<div class="dterm" role="group" aria-label="Worked terminal example">${steps.map((s,i)=>`<div class="dstep"><span class="dn">${i+1}</span><div class="dbody"><pre class="ex dt"><span class="pr">$</span> ${esc(s[0])}${s[1]?'\n<span class="out">'+esc(s[1])+'</span>':''}</pre>${s[2]?`<p class="small dmean">${esc(s[2])}</p>`:''}</div></div>`).join('')}</div>`}
function deepBlock(l){const D=deepOf(l);if(!D)return '';const k=l.id;
  return `<div class="card titled deep rise" style="--i:4"><span class="wtitle">Deep dive</span>
<p class="small muted" style="margin:2px 0 8px">Go further than the key facts: how it really works, a worked example, a comparison table, ${l.d===6?'common mistakes':'more exam traps'}, a real-world story and self-check cards. Open only what you want.${P.set.voice?` <button class="btn alt small" data-act="px-dspeak" data-id="${l.id}">Read the deep dive aloud</button>`:''}</p>
<details class="dsec" data-dk="${k}:how" ${dOpen(k+':how',true)}><summary>${px('book',16)} How it works</summary>${D.how.map(p=>`<p>${esc(p)}</p>`).join('')}</details>
${D.ex?`<details class="dsec" data-dk="${k}:ex" ${dOpen(k+':ex',false)}><summary>${px('scroll',16)} Worked example: ${esc(D.ex.t)}</summary><p class="small muted" style="margin:0 0 6px">Read each step: the command, what the system printed, and what it tells you.</p>${termBlock(D.ex.s)}<div class="row" style="margin-top:8px"><button class="btn alt small" data-go="sandbox">Try commands in the sandbox server</button><button class="btn alt small" data-go="labs">Find a dungeon (lab)</button></div></details>`:''}
${D.tbl?`<details class="dsec" data-dk="${k}:tbl" ${dOpen(k+':tbl',false)}><summary>${px('cards',16)} Compare at a glance</summary><div class="dtwrap"><table class="dtable"><thead><tr>${D.tbl.h.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${D.tbl.r.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div></details>`:''}
${D.traps?`<details class="dsec" data-dk="${k}:traps" ${dOpen(k+':traps',false)}><summary>${px('skull',16)} ${l.d===6?'Watch out for':'More exam traps'}</summary><ul class="dtraps">${D.traps.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`:''}
${D.real?`<details class="dsec" data-dk="${k}:real" ${dOpen(k+':real',false)}><summary>${px('party',16)} In the real world</summary><p>${esc(D.real)}</p></details>`:''}
${D.check?`<details class="dsec" data-dk="${k}:check" ${dOpen(k+':check',true)}><summary>${px('quill',16)} Check yourself</summary><p class="small muted" style="margin:0 0 6px">Answer in your head, then tap a card to flip it.</p><div class="dflips">${D.check.map((c,i)=>`<button class="dflip" data-act="px-dflip" aria-pressed="false"><span class="fq"><b>Q${i+1}.</b> ${esc(c[0])}</span><span class="fa"><b>Answer:</b> ${esc(c[1])}</span></button>`).join('')}</div></details>`:''}
</div>`}
function whyNot(q,it){if(!q.w)return '';const wrong=it.ord.filter(k=>k!==q.a&&q.w[k]);if(!wrong.length)return '';const dk='w:'+q.q.slice(0,60);
  return `<details class="whynot" data-dk="${esc(dk)}" ${dOpen(dk,it.pick!==q.a)}><summary>Why not the others?</summary><ul>${wrong.map(k=>`<li class="${k===it.pick?'picked':''}"><b>${esc(q.o[k])}</b>${k===it.pick?' <span class="small">(your pick)</span>':''}<br>${esc(q.w[k])}</li>`).join('')}</ul></details>`}

/* ---------- Syllabus: every XK0-006 objective ---------- */
function objStats(o){const st=S6().obj[o];const rec=st?st.recent:[];return {n:rec.length,acc:rec.length?Math.round(rec.reduce((a,b)=>a+b,0)/rec.length*100):null,r:st?st.r:0,w:st?st.w:0}}
function vSyllabus(){const exam=LESSONS.filter(l=>l.d<=5);let tl=0,td=0;
  const groups=[1,2,3,4,5].map(d=>{const objs=OBJ.filter(o=>o[0][0]===String(d));
    return `<div class="card titled syl rise" style="--rc:var(--r${d})"><span class="wtitle">Domain ${d}.0 · ${esc(DOMAINS[d].n)} · ${DOMAINS[d].p}% of the exam</span>
<div class="sylrows">${objs.map(([o,name])=>{const ls=exam.filter(l=>lObj(l)===o),dn=ls.filter(l=>P.lessons[l.id]).length,n=objCount(o),S=objStats(o);tl+=ls.length;td+=dn;
  const next=ls.find(l=>!P.lessons[l.id])||ls[0];const col=S.acc===null?'var(--muted)':S.acc>=80?'var(--good)':S.acc>=60?'var(--gold,#c9a227)':'var(--bad)';
  return `<div class="sylrow"><div class="syid">${o}</div><div class="syl-main"><b>${esc(name)}</b><div class="small muted">${ls.length?ls.map(l=>`<button class="lnk ${P.lessons[l.id]?'done':''}" data-act="open-lesson" data-id="${l.id}">${P.lessons[l.id]?px('check',11)+' ':''}${esc(l.t)}</button>`).join(' · '):'No lesson yet'}</div>
<div class="sybar" title="${S.acc===null?'Not practised yet':S.acc+'% of your last '+S.n+' answers'}"><i style="width:${S.acc||0}%;background:${col}"></i></div></div>
<div class="sy-side"><span class="small">${dn}/${ls.length} lessons · ${n} questions · ${S.acc===null?'not practised':S.acc+'% recently'}</span><span class="row" style="gap:6px;justify-content:flex-end">${next?`<button class="btn alt small" data-act="open-lesson" data-id="${next.id}">Study</button>`:''}${n?`<button class="btn small" data-act="px-dpobj" data-id="${o}">Practice</button>`:''}</span></div></div>`}).join('')}</div></div>`}).join('');
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">${OBJ.length} objectives · ${td}/${tl} exam lessons done</span></div><h1 class="rise">Exam objectives</h1>
${say(5,'This is the official CompTIA Linux+ XK0-006 outline: 29 objectives in 5 domains. Each row shows its lessons, how many practice questions there are, and how you did on your last ten answers. Practise the red and grey ones first.','idle')}${groups}`}

const _sixActD=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-dpobj':V.lastK='obj';V.lastQ=d.id;startQuiz('obj',d.id,10);go('practice',1);return;
  case 'px-dflip':{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on?'true':'false');b.classList.toggle('on',on);return}
  case 'px-dspeak':{const l=LESSONS.find(x=>x.id===d.id)||RH_LESSONS.find(x=>x.id===d.id),D=l&&deepOf(l);if(D)speak(l.t+'. How it works. '+D.how.join(' ')+(D.real?' In the real world. '+D.real:''));return}
}return _sixActD(a,d,b)};
