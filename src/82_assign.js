/* ==== 8.0: classroom assignments ====
   A teacher builds an assignment (lessons, labs, objective practice, Real Linux labs, scripts, log cases, an exam
   form) with a due date and downloads it as a small file. Students load the file; the app ticks items off from
   their own progress, and the progress file they send back says how far they got and whether it was on time. */
const ASG_KINDS={lesson:'Lesson',lab:'Dungeon lab',obj:'Objective practice',vmlab:'Real Linux lab',wb:'Script',case:'Log case',exam:'Exam day form'};
function asgChoices(k){switch(k){case 'lesson':return LESSONS.filter(l=>l.d<=5).map(l=>[l.id,`${l.d}.0 ${l.t}`]);case 'lab':return LABS.map(l=>[l.id,l.t]);case 'obj':return OBJ.map(o=>[o[0],`${o[0]} ${o[1]}`]);
  case 'vmlab':return VMLABS.map(l=>[l.id,l.t]);case 'wb':return WBENCH.map(w=>[w.id,w.t]);case 'case':return CASES.map(c=>[c.id,c.t]);case 'exam':return [['any','Any form'],['A','Form A'],['B','Form B'],['C','Form C']]}return []}
function asgLabel(it){const c=asgChoices(it.k).find(x=>x[0]===it.id);let t=`${ASG_KINDS[it.k]}: ${c?c[1]:it.id}`;if(it.k==='obj')t+=` (${it.n||10} answers, ${it.min||70}% of the last 10 right)`;if(it.k==='exam'&&it.min)t+=` (score ${it.min} or more)`;return t}
function asgDone(it,since){const S=S6();switch(it.k){
  case 'lesson':return !!P.lessons[it.id];case 'lab':return !!(P.labs&&P.labs[it.id]&&P.labs[it.id].done);
  case 'obj':{const st=S.obj[it.id];if(!st||st.r+st.w<(it.n||10))return false;const r=st.recent.length?st.recent.reduce((x,y)=>x+y,0)/st.recent.length:0;return r*100>=(it.min||70)}
  case 'vmlab':return !!(S.vml&&S.vml[it.id]&&S.vml[it.id].done);case 'wb':return !!(S.wb&&S.wb[it.id]&&S.wb[it.id].done);
  case 'case':return !!(S.cases&&S.cases[it.id]&&S.cases[it.id].best!==undefined);
  case 'exam':return (S.ex7hist||[]).some(h=>h.at>=since&&(it.id==='any'||h.form===it.id)&&(!it.min||h.scaled>=it.min))}return false}
function asgState(A){const C=clsS();C.asgDone=C.asgDone||{};const done=A.items.map(it=>asgDone(it,A.loaded||A.made));const n=done.filter(Boolean).length;
  if(n===A.items.length&&!C.asgDone[A.id]){C.asgDone[A.id]=dayKey();save()}const at=C.asgDone[A.id]||null;
  return {done,n,of:A.items.length,at,late:at?at>A.due:dayKey()>A.due,over:!at&&dayKey()>A.due,left:dnum(A.due)-dnum(dayKey())}}
function asgFile(A){const b={app:'linux-plus-quest-assignment',v:1,cls:A.cls,id:A.id,t:A.t,due:A.due,note:A.note||'',made:A.made,items:A.items};b.check=clsSum(JSON.stringify(b));return b}
function asgRead(text){const j=JSON.parse(text);if(j.app!=='linux-plus-quest-assignment'||!Array.isArray(j.items)||!/^\d{4}-\d\d-\d\d$/.test(j.due))throw new Error('not an assignment file');
  const c=j.check;delete j.check;if(clsSum(JSON.stringify(j))!==c)throw new Error('the file was changed');j.items=j.items.filter(it=>ASG_KINDS[it.k]&&asgChoices(it.k).some(x=>x[0]===it.id)).slice(0,40);j.t=String(j.t).slice(0,80);j.note=String(j.note||'').slice(0,400);return j}
function asgMine(){const C=clsS();C.asg=C.asg||[];return C.asg}

/* student side */
function asgStart(it){switch(it.k){case 'lesson':return `data-act="open-lesson" data-id="${it.id}"`;case 'lab':return `data-act="open-lab" data-id="${it.id}"`;case 'obj':return `data-act="px-dpobj" data-id="${it.id}"`;
  case 'vmlab':return `data-act="px-asgvm" data-id="${it.id}"`;case 'wb':return `data-act="px-asgwb" data-id="${it.id}"`;case 'case':return `data-act="px-case" data-id="${it.id}"`;case 'exam':return 'data-go="examday"'}return ''}
function asgCard(A,full){const st=asgState(A);const when=st.at?(st.late?`Finished ${st.at}, after the due date`:`Finished ${st.at}, on time`):st.over?`Was due ${A.due}`:st.left===0?'Due today':st.left===1?'Due tomorrow':`Due ${A.due} (${st.left} days)`;
  return `<div class="card asgcard rise ${st.at?'done':st.over?'over':''}"><div class="row between"><b>${esc(A.t)}</b><span class="tag">${st.n}/${st.of}</span></div><p class="small" style="margin:2px 0 6px">${esc(when)}</p>${A.note?`<p class="small muted" style="margin-top:0">${esc(A.note)}</p>`:''}
${full||!st.at?`<ol class="fwlist">${A.items.map((it,i)=>`<li class="${st.done[i]?'done':''}"><span>${st.done[i]?'✓ ':''}${esc(asgLabel(it))}</span>${st.done[i]?'':`<button class="btn small" ${asgStart(it)}>Start</button>`}</li>`).join('')}</ol>`:''}
${full?`<button class="btn alt small" data-act="px-asgdrop" data-id="${A.id}">Remove from this device</button>`:''}</div>`}
function asgCampCard(){const L=asgMine().filter(A=>{const s=asgState(A);return !s.at&&s.left<=7});if(!L.length)return '';L.sort((a,b)=>a.due.localeCompare(b.due));return `<div class="card titled rise"><span class="wtitle">Class assignments</span>${L.slice(0,2).map(A=>asgCard(A,false)).join('')}${L.length>2?`<button class="btn alt small" data-go="classroom">All ${L.length}</button>`:''}</div>`}
const _qc8a=quickCard;quickCard=function(){return asgCampCard()+_qc8a()};
const _clsProg8=clsProgress;clsProgress=function(){const b=_clsProg8();delete b.check;b.assign={};for(const A of asgMine().filter(A=>A.cls===b.cls)){const s=asgState(A);b.assign[A.id]={t:A.t,n:s.n,of:s.of,at:s.at,due:A.due}}b.check=clsSum(JSON.stringify(b));return b};

/* teacher side */
function asgDraft(){V.asgDraft=V.asgDraft||{t:'',due:'',note:'',items:[],k:'lesson'};return V.asgDraft}
function asgTeacher(code){const T=clsS().teach[code];T.asg=T.asg||[];const D=asgDraft(),rows=clsRows(code);
  return `<div class="card rise"><h2 style="margin-top:0">Assignments for ${esc(T.name)}</h2>
${T.asg.length?`<div class="dtwrap"><table class="dtable"><thead><tr><th>Assignment</th><th>Due</th><th>Items</th>${rows.map(r=>`<th>${esc(r.student)}</th>`).join('')}<th></th></tr></thead><tbody>${T.asg.map(A=>`<tr><th scope="row">${esc(A.t)}</th><td>${A.due}</td><td>${A.items.length}</td>${rows.map(r=>{const s=r.assign&&r.assign[A.id];return `<td class="${!s?'':s.at?(s.at>A.due?'':'good'):'bad'}">${!s?'–':s.at?(s.at>A.due?'late ':'done ')+s.at.slice(5):`${s.n}/${s.of}`}</td>`}).join('')}<td><button class="btn small" data-act="px-asgdl" data-id="${A.id}">File</button> <button class="btn alt small" data-act="px-asgdel" data-id="${A.id}">Delete</button></td></tr>`).join('')}</tbody></table></div>
<p class="small muted">A cell fills in when you load that student's newest progress file.</p>`:'<p class="small muted" style="margin-top:0">No assignments yet.</p>'}
<details ${D.items.length||V.asgOpen?'open':''}><summary><b>New assignment</b></summary>
<div class="row"><label class="small">Title<input id="asgt" class="txt" maxlength="80" value="${esc(D.t)}" placeholder="Week 3: storage"></label><label class="small">Due<input id="asgdue" type="date" value="${D.due}"></label></div>
<label class="small">Note for students (optional)<input id="asgnote" class="txt" maxlength="400" value="${esc(D.note)}"></label>
<div class="row" style="margin-top:6px"><select id="asgk" aria-label="Kind of item">${Object.entries(ASG_KINDS).map(([k,n])=>`<option value="${k}" ${k===D.k?'selected':''}>${n}</option>`).join('')}</select>
<select id="asgid" aria-label="Item" style="max-width:100%">${asgChoices(D.k).map(([v,n])=>`<option value="${v}">${esc(n)}</option>`).join('')}</select>
${D.k==='obj'?'<label class="small">Answers <input id="asgn" type="number" min="3" max="50" value="10" style="width:4em"></label><label class="small">Right % <input id="asgmin" type="number" min="30" max="100" value="70" style="width:4em"></label>':D.k==='exam'?'<label class="small">Lowest score (optional) <input id="asgmin" type="number" min="100" max="900" step="10" style="width:5em"></label>':''}
<button class="btn alt" data-act="px-asgadd">Add item</button></div>
${D.items.length?`<ol class="fwlist">${D.items.map((it,i)=>`<li><span>${esc(asgLabel(it))}</span><button class="btn alt small" data-act="px-asgrm" data-i="${i}">Remove</button></li>`).join('')}</ol>`:''}
<div class="row" style="margin-top:6px"><button class="btn" data-act="px-asgmake" ${D.items.length?'':'disabled'}>Save and download the assignment file</button></div>
<p class="small muted" style="margin-bottom:0">Send the file to your students the same way they send you progress files. It only opens for students who joined this class.</p></details></div>`}
const _vClass8=vClass;vClass=function(){const h=_vClass8(),C=clsS(),tab=V.clsTab||'student';
  if(tab==='student')return h+`<div class="card rise"><h2 style="margin-top:0">Assignments</h2><div class="row"><button class="btn ${C.join?'':'alt'}" data-act="px-asgload" ${C.join?'':'disabled'}>Load an assignment file</button><input type="file" id="asgfile" accept=".json,application/json" multiple hidden></div>${V.asgMsg?`<p class="small" aria-live="polite">${esc(V.asgMsg)}</p>`:''}</div>`+asgMine().slice().sort((a,b)=>a.due.localeCompare(b.due)).map(A=>asgCard(A,true)).join('');
  const codes=Object.keys(C.teach),sel=V.clsSel&&C.teach[V.clsSel]?V.clsSel:codes[0];return sel?h+asgTeacher(sel):h};
document.addEventListener('change',e=>{if(!e.target)return;
  if(e.target.id==='asgk'){const D=asgDraft();D.t=(document.getElementById('asgt')||{}).value||D.t;D.due=(document.getElementById('asgdue')||{}).value||D.due;D.note=(document.getElementById('asgnote')||{}).value||D.note;D.k=e.target.value;V.asgOpen=1;render();return}
  if(e.target.id==='asgfile'){const files=[...e.target.files],C=clsS();let left=files.length,ok=0,bad=0,other=0;for(const f of files){const r=new FileReader();r.onload=()=>{try{const A=asgRead(r.result);if(A.cls!==C.join)other++;else{const L=asgMine(),i=L.findIndex(x=>x.id===A.id);A.loaded=(i>=0&&L[i].loaded)||dayKey();if(i>=0)L[i]=A;else L.push(A);ok++}}catch(x){bad++}
    if(--left===0){V.asgMsg=`${ok} assignment${ok===1?'':'s'} loaded${other?`, ${other} for another class skipped`:''}${bad?`, ${bad} not readable`:''}.`;save();render()}};r.readAsText(f)}}});
const _sixAct8a=sixAct;sixAct=function(a,d,b){const C=clsS();switch(a){
  case 'px-asgvm':go('realvm');setTimeout(()=>sixAct('px-vml',d,b),0);return;
  case 'px-asgwb':go('workbench');sixAct('px-wb',d,b);return;
  case 'px-asgload':document.getElementById('asgfile').click();return;
  case 'px-asgdrop':C.asg=asgMine().filter(x=>x.id!==d.id);save();render();return;
  case 'px-asgadd':{const D=asgDraft(),g=id=>(document.getElementById(id)||{}).value;D.t=g('asgt')||'';D.due=g('asgdue')||'';D.note=g('asgnote')||'';const it={k:D.k,id:g('asgid')};if(!it.id)return;
    if(D.k==='obj'){it.n=Math.max(3,Math.min(50,+g('asgn')||10));it.min=Math.max(30,Math.min(100,+g('asgmin')||70))}if(D.k==='exam'&&+g('asgmin'))it.min=Math.max(100,Math.min(900,+g('asgmin')));
    if(!D.items.some(x=>x.k===it.k&&x.id===it.id))D.items.push(it);V.asgOpen=1;render();return}
  case 'px-asgrm':asgDraft().items.splice(+d.i,1);render();return;
  case 'px-asgmake':{const D=asgDraft(),g=id=>(document.getElementById(id)||{}).value;D.t=(g('asgt')||'').trim();D.due=g('asgdue')||'';D.note=(g('asgnote')||'').trim();
    if(!D.t||!/^\d{4}-\d\d-\d\d$/.test(D.due)){toast('Give the assignment a title and a due date.');return}const codes=Object.keys(C.teach),sel=V.clsSel&&C.teach[V.clsSel]?V.clsSel:codes[0];const T=C.teach[sel];T.asg=T.asg||[];
    const A={cls:sel,id:'as'+Date.now().toString(36),t:D.t.slice(0,80),due:D.due,note:D.note.slice(0,400),made:dayKey(),items:D.items.slice()};T.asg.push(A);V.asgDraft=null;V.asgOpen=0;save();render();
    lpqDownload(`linux-plus-quest-assignment-${A.t.replace(/[^\w-]+/g,'-').toLowerCase()}.json`,JSON.stringify(asgFile(A),null,1),'application/json','Assignment file ready');return}
  case 'px-asgdl':{const T=Object.values(C.teach).find(t=>(t.asg||[]).some(x=>x.id===d.id)),A=T.asg.find(x=>x.id===d.id);lpqDownload(`linux-plus-quest-assignment-${A.t.replace(/[^\w-]+/g,'-').toLowerCase()}.json`,JSON.stringify(asgFile(A),null,1),'application/json','Assignment file ready');return}
  case 'px-asgdel':{for(const T of Object.values(C.teach))if(T.asg)T.asg=T.asg.filter(x=>x.id!==d.id);save();render();return}
}return _sixAct8a(a,d,b)};
