/* ==== 8.0: full RHCSA track and the timed two-node practice exam ==== */
const RHX={on:false,starting:false,res:null,tab:'n2',t:null};
function rhxPick(pool,n){const out=[],seen=new Set();for(const t of shuf(pool.slice()))if(out.length<n&&!seen.has(t.g)){out.push(t);seen.add(t.g)}for(const t of shuf(pool.slice()))if(out.length<n&&!out.includes(t))out.push(t);return out}
const rhxLeft=()=>Math.max(0,RHX.end-Date.now());
const rhxClock=()=>{const s=Math.ceil(rhxLeft()/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60;return `${h}:${String(m).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
setInterval(()=>{if(!RHX.on)return;const el=document.getElementById('rhxclock');if(el)el.textContent=rhxClock();const b=document.getElementById('rhxbanner');if(b)b.textContent=rhxClock();if(rhxLeft()<=0&&!RHX.grading){toast('Time is up. Grading your exam.');rhxGrade()}},1000);
async function rhxStart(min,n1){RHX.starting=true;RHX.msg='';render();let useN1=false;
  if(n1){try{await rvmAgent();useN1=true}catch(e){RHX.msg='Real Linux could not start here, so this attempt uses node2 only.'}}
  const t2=rhxPick(RHX_N2,useN1?10:12),t1=useN1?rhxPick(RHX_N1,5):[];const sys=rhxSys();for(const t of t2)if(t.pre)t.pre(sys);
  if(useN1){for(const t of t1){try{await rvmRun(t.pre,30000)}catch(e){}}try{await rvmRun('cd /root; clear 2>/dev/null; true',5000)}catch(e){}}
  RHX.lab={def:{id:'rhcsa-exam',d:7,steps:[],t:'RHCSA practice exam'},sys,out:'<span class="muted">node2.localdomain (Rocky Linux). You are root. Type help for the command list.</span>\n',cur:0,hints:0,used:false,h:[],hi:0,fin:true,seen:0};
  Object.assign(RHX,{on:true,starting:false,res:null,min,start:Date.now(),end:Date.now()+min*60000,t2,t1,n1:useN1,mark:{},tab:'n2',grading:false});V.lab=RHX.lab;render()}
async function rhxGrade(){if(!RHX.on||RHX.grading)return;RHX.grading=true;render();const res=[];
  for(const t of RHX.t2){let ok=false;try{ok=!!t.check(RHX.lab.sys)}catch(e){}res.push({t,node:2,ok})}
  const vmUp=typeof RVM!=='undefined'&&RVM.agent;for(const t of RHX.t1){let ok=false,note='';if(!vmUp)note='Real Linux was not running when the exam was graded.';else{try{ok=(await rvmRun(t.check,20000)).rc===0}catch(e){note='The check could not run.'}}res.push({t,node:1,ok,note})}
  const n=res.length,ok=res.filter(r=>r.ok).length,score=Math.round(300*ok/n),used=Math.round((Date.now()-RHX.start)/60000);
  const by={};for(const r of res){const b=by[r.t.g]=by[r.t.g]||{n:0,ok:0};b.n++;if(r.ok)b.ok++}
  const rec={at:dayKey(),score,pass:score>=210,min:RHX.min,used,n,ok,n1:RHX.n1,tasks:res.map(r=>({id:r.t.id,ok:r.ok}))};const S=S6();S.rhxHist=S.rhxHist||[];S.rhxHist.push(rec);if(S.rhxHist.length>30)S.rhxHist.shift();
  addXP(60+Math.round(score/5),'RHCSA practice exam');if(rec.pass)confetti();save();
  Object.assign(RHX,{on:false,grading:false,res:{rec,res,by}});V.lab=null;render();window.scrollTo&&window.scrollTo(0,0)}
function rhxPaint(){const L=RHX.lab,t=document.getElementById('term');if(!L||!t)return;t.innerHTML=L.out;t.scrollTop=t.scrollHeight;const p=document.getElementById('ps1');if(p)p.textContent=ps1(L.sys)}
const _labPaint8=labPaint;labPaint=function(){if(V.view==='rhexam'){rhxPaint();return}return _labPaint8.apply(this,arguments)};
function rhxTask(t,i,node){const m=RHX.mark[t.id];return `<li class="rhxtask ${m?'done':''}"><div><b>${node===2?'node2':'node1'}:</b> ${esc(t.t)}</div><label class="small row" style="gap:6px;margin-top:4px"><input type="checkbox" data-act="px-rhxmark" data-id="${t.id}" ${m?'checked':''}> I think this one is done</label></li>`}
function vRhExam(){const T=TERMS[P.term]||{},H=(S6().rhxHist||[]);
  const top=`<div class="row between rise"><button class="btn alt" data-go="rhcsa">${px('back',16)} RHCSA track</button>${RHX.on?`<span class="tag" role="timer" aria-live="off">Time left <b id="rhxclock">${rhxClock()}</b></span>`:`<span class="tag">${H.length} attempt${H.length===1?'':'s'}</span>`}</div><h1 class="rise">RHCSA practice exam</h1>`;
  if(RHX.res){const {rec,res,by}=RHX.res;return top+`<div class="card titled rise" style="--rc:${rec.pass?'#2f6b4f':'#7a1b1b'}"><span class="wtitle">${rec.pass?'Pass':'Not yet'}</span><p class="pix" style="font-size:2em;margin:4px 0">${rec.score} / 300</p>
<p style="margin-top:0">${rec.ok} of ${rec.n} tasks correct in ${rec.used} min. 210 is the pass mark people usually report for the real exam. Everything was checked from the saved settings, the way the real exam checks after a reboot.</p>
<div class="dtwrap"><table class="dtable"><thead><tr><th>Objective</th><th>Tasks right</th></tr></thead><tbody>${Object.entries(by).sort((a,b)=>a[0]-b[0]).map(([g,b])=>`<tr><th scope="row">${esc((RH_OBJ.find(o=>o[0]==+g)||[0,'?'])[1])}</th><td class="${b.ok===b.n?'good':b.ok?'':'bad'}">${b.ok}/${b.n}</td></tr>`).join('')}</tbody></table></div></div>
<div class="card rise"><h2 style="margin-top:0">Every task, with a model answer</h2><ol class="rhxres">${res.map(r=>`<li class="${r.ok?'good':'bad'}"><b>${r.ok?'✓':'✗'} node${r.node}:</b> ${esc(r.t.t)}${r.note?`<br><span class="small">${esc(r.note)}</span>`:''}<details><summary class="small">Model answer</summary><pre class="bcode">${esc(r.t.how)}</pre></details></li>`).join('')}</ol>
<div class="row"><button class="btn" data-act="px-rhxagain">Take another attempt</button><button class="btn alt" data-go="rhcsa">Back to the track</button></div></div>`}
  if(RHX.starting)return top+`<div class="card rise"><p>${px('hourglass',20)} Setting up node1 and node2…</p><p class="small muted">Starting Real Linux can take up to a minute the first time.</p></div>`;
  if(!RHX.on)return top+`${say(7,'Two servers, one clock. node2 is a Rocky Linux machine for storage, services, SELinux, the firewall and networking. node1 is Real Linux for files, scripts, users and cron. Every change has to be saved so it would survive a reboot, because that is how the real exam checks your work.','idle')}
<div class="card rise"><h2 style="margin-top:0">Before you start</h2><ul class="small"><li>You get 15 tasks (12 if Real Linux is not available here), picked across the RHCSA objectives.</li><li>Nothing is checked until you press Grade, or the time runs out. No hints during the exam.</li><li>node1 is a small Alpine system, so some commands differ: adduser and addgroup instead of useradd, for example. The model answers show both.</li><li>Keep this window open: leaving the app ends the attempt.</li></ul>
<fieldset class="ankiopts"><legend class="small">Time</legend>${[[60,'1 hour'],[90,'1 hour 30'],[150,'2 hours 30 (like the real exam)']].map(([m,l],i)=>`<label class="row small"><input type="radio" name="rhxmin" value="${m}" ${m===(V.rhxMin||150)?'checked':''} data-act="px-rhxmin"> ${l}</label>`).join('')}</fieldset>
<label class="row small" style="gap:6px"><input type="checkbox" id="rhxn1" ${V.rhxN1===false?'':'checked'}> Include node1 on Real Linux</label>
${RHX.msg?`<p class="small">${esc(RHX.msg)}</p>`:''}<div class="row" style="margin-top:8px"><button class="btn gold" data-act="px-rhxgo">Start the exam</button></div>
<p class="small muted" style="margin-bottom:0">Check the current length of the real exam on Red Hat's EX200 page before you book.</p></div>
${H.length?`<div class="card rise"><h2 style="margin-top:0">Your attempts</h2><div class="dtwrap"><table class="dtable"><thead><tr><th>Date</th><th>Score</th><th>Tasks</th><th>Time</th></tr></thead><tbody>${H.slice().reverse().map(h=>`<tr><td>${h.at}</td><td class="${h.pass?'good':'bad'}">${h.score}</td><td>${h.ok}/${h.n}</td><td>${h.used} of ${h.min} min</td></tr>`).join('')}</tbody></table></div></div>`:''}`;
  const L=RHX.lab,tab=RHX.tab;let i2=0,i1=0;V.lab=L;if(tab==='n2')setTimeout(rhxPaint,0);
  return top+`<div class="row rise" role="tablist" style="margin-bottom:26px"><button class="btn ${tab==='n2'?'':'alt'}" data-act="px-rhxtab" data-t="n2" role="tab" aria-selected="${tab==='n2'}">node2 terminal</button><button class="btn ${tab==='tasks'?'':'alt'}" data-act="px-rhxtab" data-t="tasks" role="tab" aria-selected="${tab==='tasks'}">All tasks (${RHX.t1.length+RHX.t2.length})</button>${RHX.n1?`<button class="btn alt" data-act="px-rhxn1">Open node1 (Real Linux)</button>`:''}</div>
${tab==='tasks'?`<div class="card rise"><ol class="rhxlist">${RHX.t2.map(t=>rhxTask(t,++i2,2)).join('')}${RHX.t1.map(t=>rhxTask(t,++i1,1)).join('')}</ol></div>`:
`<div class="labgrid rise"><div class="steps"><span class="wtitle" style="--rc:var(--btn)">node2 tasks</span><ol class="rhxlist small">${RHX.t2.map(t=>rhxTask(t,++i2,2)).join('')}</ol>${RHX.n1?`<p class="small muted">node1 has ${RHX.t1.length} more tasks: see All tasks.</p>`:''}</div>
<div><div class="console" style="${T.bg?`--term:${T.bg};--termink:${T.fg};--tp:${T.p}`:''}"><div class="term" id="term" tabindex="0" aria-label="node2 terminal output" role="log">${L.out}</div>
<label class="tin"><span id="ps1">${esc(ps1(L.sys))}</span><input id="cmd" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type a command for node2 and press Enter"></label></div>
<p class="small muted" style="margin-top:10px"><span class="kbd">help</span> lists commands · <span class="kbd">Up</span> repeats · <span class="kbd">Tab</span> completes · vi and nano open an editor</p></div></div>`}
<div class="row rise" style="margin-top:10px"><button class="btn" data-act="px-rhxgrade">Grade and finish</button><button class="btn alt" data-act="px-rhxquit">Stop without grading</button></div>
${V.rhxConfirm?`<div class="box trap rise">${V.rhxConfirm==='grade'?'Grade now? You cannot change anything after this.':'Stop this attempt? Nothing is saved.'} <div class="row" style="margin-top:6px"><button class="btn" data-act="px-rhxyes">Yes</button><button class="btn alt" data-act="px-rhxno">No, keep going</button></div></div>`:''}`}

/* the RHCSA track page */
vRhcsa=function(){const R=S6().rh,rd=RH_LESSONS.filter(l=>R[l.id]).length,vm=vmlS(),H=S6().rhxHist||[],best=H.length?Math.max(...H.map(h=>h.score)):null;
  return `<div class="row between rise"><button class="btn alt" data-go="jobs">${px('back',16)} Jobs</button><span class="tag">${rd} / ${RH_LESSONS.length} lessons · ${R.q||0} questions answered</span></div><h1 class="rise">RHCSA track</h1>
${say(7,'The RHCSA (EX200) is Red Hat\'s hands-on exam: real tasks on real systems, no multiple choice. This track follows its ten objective groups with lessons, questions and labs, and ends with a timed practice exam on two machines.','idle')}
<div class="row rise"><button class="btn gold" data-go="rhexam">${RHX.on?'Back to the practice exam':'Timed practice exam'}</button><button class="btn" data-act="px-rhquiz">Practice battle (10 questions)</button>${best!==null?`<span class="tag">Best exam: ${best} / 300</span>`:''}</div>
${RH_TRACK.map(c=>{const ls=c.ls.map(id=>RH_LESSONS.find(l=>l.id===id)).filter(Boolean),lb=c.labs.map(id=>LABS.find(l=>l.id===id)).filter(Boolean),vl=(c.vml||[]).map(id=>VMLABS.find(x=>x.id===id)).filter(Boolean);
  const dn=lb.filter(l=>P.labs[l.id]&&P.labs[l.id].done).length+vl.filter(x=>vm.vml[x.id]&&vm.vml[x.id].done).length,nq=RH_QS.filter(q=>q.g===c.g).length;
  return `<div class="card titled rhch rise"><span class="wtitle">${c.g}. ${esc(c.t)}</span><div class="row" style="gap:6px">${ls.map(l=>`<button class="btn ${R[l.id]?'alt':''} small" data-act="px-rhread" data-id="${l.id}">${R[l.id]?px('check',12)+' ':''}${esc(l.t)}</button>`).join('')}</div>
<p class="small muted" style="margin:8px 0 4px">${nq} questions · matching labs (${dn}/${lb.length+vl.length}):</p><div class="row" style="gap:6px">${lb.map(l=>`<button class="pchip ${P.labs[l.id]&&P.labs[l.id].done?'done':''}" data-go="labs" data-x="${l.id}">${esc(l.t)}</button>`).join('')}${vl.map(x=>`<button class="pchip ${vm.vml[x.id]&&vm.vml[x.id].done?'done':''}" data-act="px-asgvm" data-id="${x.id}">Real Linux: ${esc(x.t)}</button>`).join('')}</div></div>`}).join('')}
<p class="small muted rise">Objective groups follow Red Hat's published EX200 objectives for RHEL 10. Red Hat can change them, so check its page before you book.</p>`};
const _vRealVM8r=vRealVM;vRealVM=function(){const h=_vRealVM8r();if(!RHX.on||!RHX.n1)return h;return `<div class="card rise rhxbar"><b>RHCSA practice exam: you are on node1.</b> Time left <b id="rhxbanner">${rhxClock()}</b> <button class="btn small" data-go="rhexam">Back to the exam</button></div>`+h};
const _sixAct8r=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-rhxmin':V.rhxMin=+(b&&b.value||d.value||150);return;
  case 'px-rhxgo':{const n1=document.getElementById('rhxn1');V.rhxN1=n1?n1.checked:true;const r=document.querySelector('input[name=rhxmin]:checked');const min=r?+r.value:(V.rhxMin||150);rhxStart(min,V.rhxN1);return}
  case 'px-rhxtab':RHX.tab=d.t;render();return;
  case 'px-rhxn1':go('realvm');return;
  case 'px-rhxmark':RHX.mark[d.id]=!RHX.mark[d.id];return;
  case 'px-rhxgrade':V.rhxConfirm='grade';render();return;
  case 'px-rhxquit':V.rhxConfirm='quit';render();return;
  case 'px-rhxno':V.rhxConfirm=null;render();return;
  case 'px-rhxyes':{const c=V.rhxConfirm;V.rhxConfirm=null;if(c==='grade')rhxGrade();else{RHX.on=false;V.lab=null;render()}return}
  case 'px-rhxagain':RHX.res=null;render();return;
}return _sixAct8r(a,d,b)};
