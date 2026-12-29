/* ==== 8.0: graded Real Linux labs and the scripting workbench ==== */
function vmlS(){const S=S6();S.vml=S.vml||{};S.wb=S.wb||{};return S}
const VMG={cur:null,res:null,busy:false,msg:'',hint:{},sol:false};
async function vmlSetup(id){const L=VMLABS.find(x=>x.id===id);VMG.cur=id;VMG.res=null;VMG.hint={};VMG.sol=false;VMG.busy=true;VMG.msg='Setting up the scenario in the VM…';render();
  try{await rvmAgent();const r=await rvmRun(L.setup);VMG.msg=r.rc===254?r.out:'Ready. Work in the terminal, then press Check my work.';if(RVM.term)RVM.term.write(`\r\n\x1b[1;33m[Lab: ${L.t}] ${L.story}\x1b[0m\r\n`);if(RVM.emu)RVM.emu.serial0_send('\n')}
  catch(e){VMG.msg='Could not reach the VM: '+e.message}VMG.busy=false;render()}
async function vmlCheck(){const L=VMLABS.find(x=>x.id===VMG.cur);if(!L)return;VMG.busy=true;VMG.msg='Checking…';render();
  try{const res=[];for(const t of L.tasks)res.push((await rvmRun(t.check)).rc===0);VMG.res=res;const S=vmlS(),r=S.vml[L.id]=S.vml[L.id]||{tries:0};r.tries++;
    if(res.every(Boolean)){VMG.msg='Every task is done. Well fixed!';if(!r.done){r.done=dayKey();r.hints=Object.keys(VMG.hint).length;addXP(40+L.tasks.length*10,'Real Linux lab');if(typeof dayLog==='function'){const g=dayLog();g.labs=(g.labs||0)+1}}}
    else VMG.msg=`${res.filter(Boolean).length} of ${res.length} tasks done.`;save()}catch(e){VMG.msg='Could not check: '+e.message}VMG.busy=false;render()}
function vmlPanel(){const S=vmlS();const L=VMG.cur&&VMLABS.find(x=>x.id===VMG.cur);const done=VMLABS.filter(x=>S.vml[x.id]&&S.vml[x.id].done).length;
  if(!L)return `<div class="card rise"><div class="row between"><h2 style="margin:0">Graded labs</h2><span class="tag">${done}/${VMLABS.length} done</span></div><p class="small" style="margin-top:4px">Each lab breaks something in this real Linux machine. Fix it in the terminal, then press Check my work: the app tests the result inside the VM.</p>
<div class="vmlgrid">${VMLABS.map(x=>{const d=S.vml[x.id]&&S.vml[x.id].done;return `<button class="vmlitem ${d?'done':''}" data-act="px-vml" data-id="${x.id}" style="--rc:var(--r${x.d})"><b>${d?px('check',14)+' ':''}${esc(x.t)}</b><span class="small muted">${DOMAINS[x.d]?esc(DOMAINS[x.d].n):''} · about ${x.m} min</span></button>`}).join('')}</div>
<p class="small muted" style="margin-bottom:0">Starting a lab starts the VM if it is off.</p></div>`;
  return `<div class="card rise vmlcur" style="--rc:var(--r${L.d})"><div class="row between"><h2 style="margin:0">${esc(L.t)}</h2><button class="btn alt small" data-act="px-vmlleave">All labs</button></div>
<p>${esc(L.story)}</p><ol class="vmltasks">${L.tasks.map((t,i)=>`<li class="${VMG.res?(VMG.res[i]?'ok':'no'):''}"><span>${VMG.res?(VMG.res[i]?'✓ ':'✗ '):''}${esc(t.t)}</span>${VMG.hint[i]?`<div class="small muted">Hint: ${esc(t.h)}</div>`:`<button class="lnk small" data-act="px-vmlhint" data-i="${i}">Hint</button>`}</li>`).join('')}</ol>
<div class="row"><button class="btn" data-act="px-vmlcheck" ${VMG.busy?'disabled':''}>Check my work</button><button class="btn alt" data-act="px-vml" data-id="${L.id}" ${VMG.busy?'disabled':''}>Start over</button><button class="btn alt" data-act="px-vmlsol">${VMG.sol?'Hide':'Show'} a solution</button></div>
<p class="small" aria-live="polite">${esc(VMG.msg)}</p>${VMG.sol?`<pre class="ex">${esc(L.solve)}</pre>`:''}${VMG.res&&VMG.res.every(Boolean)?`<div class="box"><b class="l">Remember</b>${esc(L.learned)}</div>`:''}</div>`}
const _vRealVM8=vRealVM;vRealVM=function(){const h=_vRealVM8();const i=h.indexOf('<div class="card rise"><h2 style="margin-top:0">Things to try</h2>');return i<0?h+vmlPanel():h.slice(0,i)+vmlPanel()+h.slice(i)};

/* ---------- scripting workbench ---------- */
const WBG={cur:null,res:null,busy:false,msg:'',sol:false};
function wbCode(W){const S=vmlS();return (S.wb[W.id]&&S.wb[W.id].code)||W.starter||'#!/bin/bash\n'}
async function wbRun(){const W=WBENCH.find(x=>x.id===WBG.cur);if(!W)return;const ta=document.getElementById('wbcode');const code=ta?ta.value:wbCode(W);const S=vmlS();S.wb[W.id]=Object.assign(S.wb[W.id]||{},{code});save();
  WBG.busy=true;WBG.msg=RVM.agent?'Running the tests in Real Linux…':'Starting Real Linux (about 15 seconds the first time)…';render();
  try{await rvmAgent();WBG.msg='Running the tests…';render();const r=await rvmRun(wbScript(W,code),60000);WBG.res=wbJudge(W,r.out);const n=WBG.res.filter(x=>x.ok).length;const st=S.wb[W.id];st.runs=(st.runs||0)+1;
    if(n===W.tests.length){WBG.msg=`All ${n} tests pass.`;if(!st.done){st.done=dayKey();addXP(50,'Script challenge')}}else WBG.msg=`${n} of ${W.tests.length} tests pass.`;save()}
  catch(e){WBG.msg='Real Linux is not available here: '+e.message+'. The workbench needs it (desktop app, Android app or the website).'}WBG.busy=false;render()}
function vWorkbench(){const S=vmlS();const W=WBG.cur&&WBENCH.find(x=>x.id===WBG.cur);const done=WBENCH.filter(x=>S.wb[x.id]&&S.wb[x.id].done).length;
  const top=`<div class="row between rise"><button class="btn alt" data-go="arcade">${px('back',16)} Training Hall</button><span class="tag">${done}/${WBENCH.length} solved</span></div><h1 class="rise">Scripting workbench</h1>`;
  if(!W)return top+say(4,'Write a real Bash script, then run my tests against it. The tests run in a real Linux machine inside the app, so anything Bash can do works here.','idle')+
    `<div class="card rise"><div class="vmlgrid">${WBENCH.map(x=>{const d=S.wb[x.id]&&S.wb[x.id].done;return `<button class="vmlitem ${d?'done':''}" data-act="px-wb" data-id="${x.id}" style="--rc:var(--r${x.d})"><b>${d?px('check',14)+' ':''}${esc(x.t)}</b><span class="small muted">${x.tests.length} tests</span></button>`}).join('')}</div></div>`;
  return top+`<div class="card rise"><div class="row between"><h2 style="margin:0">${esc(W.t)}</h2><button class="btn alt small" data-act="px-wbleave">All challenges</button></div><p>${esc(W.task)}</p>
<details class="dsec"><summary>The tests</summary><ul class="small">${W.tests.map((t,i)=>`<li>Test ${i+1}: <code>script.sh ${(t.args||[]).map(a=>/\s/.test(a)?`"${esc(a)}"`:esc(a)).join(' ')}</code>${t.stdin?` with input <code>${esc(t.stdin.replace(/\n/g,'⏎'))}</code>`:''}${t.setup?` after <code>${esc(t.setup)}</code>`:''}${t.out!==undefined?`, expects <code>${esc(t.out.replace(/\n/g,'⏎'))||'(no output)'}</code>`:''}${t.rc!==undefined?`, exit code ${t.rc}`:''}${t.after?`, then checks <code>${esc(t.after)}</code>`:''}</li>`).join('')}</ul></details>
<label class="small" for="wbcode">Your script</label><textarea id="wbcode" class="wbcode" spellcheck="false" autocapitalize="off" autocomplete="off" rows="14">${esc(wbCode(W))}</textarea>
<div class="row"><button class="btn" data-act="px-wbrun" ${WBG.busy?'disabled':''}>Run the tests</button><button class="btn alt" data-act="px-wbreset">Start again</button><button class="btn alt" data-act="px-wbsol">${WBG.sol?'Hide':'Show'} a solution</button></div>
<p class="small" aria-live="polite">${esc(WBG.msg)}</p>${WBG.sol?`<pre class="ex">${esc(W.solve)}</pre>`:''}
${WBG.res?`<ol class="vmltasks">${WBG.res.map((r,i)=>`<li class="${r.ok?'ok':'no'}"><span>${r.ok?'✓':'✗'} Test ${i+1}${r.ok?'':' — '+esc(r.why)}</span>${r.ok?'':`<div class="small">Your output: <code>${esc(r.out.slice(0,300))||'(nothing)'}</code>${r.err?` · errors: <code>${esc(r.err.slice(0,200))}</code>`:''} · exit code ${r.rc}</div>`}</li>`).join('')}</ol>`:''}</div>`}
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='wbcode'&&e.key==='Tab'&&!e.shiftKey){e.preventDefault();const t=e.target,a=t.selectionStart;t.value=t.value.slice(0,a)+'  '+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=a+2}});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='wbcode'&&WBG.cur){const S=vmlS();S.wb[WBG.cur]=Object.assign(S.wb[WBG.cur]||{},{code:e.target.value});clearTimeout(wbRun.t);wbRun.t=setTimeout(save,800)}});
const _hall8=sixHallStations;sixHallStations=function(){return _hall8()+`<div class="station rise" style="--rc:var(--r4)"><div class="st-art">${chr(4,'happy',96)}</div><div class="st-body"><span class="tag">${CREW[4].name} hosts</span><h2>${px('scroll',22)} Scripting workbench</h2><p>Write real Bash scripts and run tests against them in a real Linux machine.</p><button class="btn" data-go="workbench">Open the workbench</button></div></div>`};
const _sixAct8v=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-vml':vmlSetup(d.id);return;
  case 'px-vmlcheck':vmlCheck();return;
  case 'px-vmlhint':VMG.hint[+d.i]=1;render();return;
  case 'px-vmlsol':VMG.sol=!VMG.sol;render();return;
  case 'px-vmlleave':VMG.cur=null;VMG.res=null;VMG.msg='';render();return;
  case 'px-wb':WBG.cur=d.id;WBG.res=null;WBG.msg='';WBG.sol=false;render();window.scrollTo(0,0);return;
  case 'px-wbleave':WBG.cur=null;render();return;
  case 'px-wbrun':wbRun();return;
  case 'px-wbsol':WBG.sol=!WBG.sol;render();return;
  case 'px-wbreset':{const S=vmlS();if(S.wb[WBG.cur])S.wb[WBG.cur].code=null;WBG.res=null;save();render();return}
}return _sixAct8v(a,d,b)};
