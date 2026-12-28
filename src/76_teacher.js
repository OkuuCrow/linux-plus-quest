/* ==== 7.0 Phase 5: Classroom (teacher mode) with no server ====
   A teacher makes a class code. Students type the code, then send the teacher a small progress file
   (email, a shared folder, a school learning system: any way files travel). The teacher loads the files into
   a dashboard and can export it as CSV. Nothing leaves the device unless someone sends a file.
   The CertForge export is separate and unchanged. */
const CLS_ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function clsCheck(body){let h=7;for(const c of body)h=(h*31+CLS_ABC.indexOf(c)+1)%CLS_ABC.length;return CLS_ABC[h]}
function clsMake(){let b='';const r=new Uint32Array(8);(window.crypto||{getRandomValues:a=>a.map(()=>Math.random()*4294967296>>>0)}).getRandomValues(r);for(const x of r)b+=CLS_ABC[x%CLS_ABC.length];return `LPQ1-${b.slice(0,4)}-${b.slice(4)}${clsCheck(b)}`}
function clsValid(code){const m=String(code||'').toUpperCase().replace(/\s/g,'').match(/^LPQ1-([A-Z2-9]{4})-([A-Z2-9]{4})([A-Z2-9])$/);if(!m)return null;const b=m[1]+m[2];if([...b].some(c=>!CLS_ABC.includes(c)))return null;return clsCheck(b)===m[3]?`LPQ1-${m[1]}-${m[2]}${m[3]}`:null}
function clsS(){const S=S6();S.cls=S.cls||{join:null,teach:{}};return S.cls}
function clsSum(s){let h=0;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)}
function clsProgress(){const by={};for(const d of [1,2,3,4,5]){const qs=QS.filter(q=>q.d===d),a=qs.filter(q=>P.q[q.q]);const ok=a.filter(q=>P.q[q.q].s>0).length;by[d]={answered:a.length,of:qs.length,acc:a.length?Math.round(ok*100/a.length):null,lessons:LESSONS.filter(l=>l.d===d&&P.lessons[l.id]).length,lessonsOf:LESSONS.filter(l=>l.d===d).length}}
  const ex=(S6().ex7hist||[]).map(x=>({at:x.at,form:x.form,score:x.scaled})).concat((P.exams||[]).filter(x=>x.s).map(x=>({at:new Date(x.t||0).toISOString().slice(0,10),form:'mock',score:x.s})));
  const labs=Object.keys(P.labs||{}).filter(k=>P.labs[k]&&P.labs[k].done).length;
  const body={app:'linux-plus-quest-progress',v:1,cls:clsS().join,student:P.name||'Student',at:new Date().toISOString(),appVersion:typeof APPVER!=='undefined'?APPVER:'7',domains:by,exams:ex.slice(-10),labs,labsOf:LABS.length,streak:P.streak||0,xp:P.xp||0,
    pbq:Object.keys(P.pbq||{}).filter(k=>P.pbq[k].full).length};
  body.check=clsSum(JSON.stringify(body));return body}
function clsReadFile(text){const j=JSON.parse(text);if(j.app!=='linux-plus-quest-progress')throw new Error('not a Linux+ Quest progress file');const c=j.check;delete j.check;j.edited=clsSum(JSON.stringify(j))!==c;return j}
function clsRows(code){const T=clsS().teach[code];return T?Object.values(T.students).sort((a,b)=>a.student.localeCompare(b.student)):[]}
function clsAcc(r){const a=Object.values(r.domains).filter(d=>d.answered);if(!a.length)return null;const n=a.reduce((x,d)=>x+d.answered,0);return Math.round(a.reduce((x,d)=>x+(d.acc||0)*d.answered,0)/n)}
function clsWeak(r){const a=Object.entries(r.domains).filter(([,d])=>d.answered>=5&&d.acc!==null).sort((x,y)=>x[1].acc-y[1].acc);return a.length?`${a[0][0]}.0 (${a[0][1].acc}%)`:'not enough answers yet'}
function clsCSV(code){const rows=clsRows(code),esc2=v=>`"${String(v??'').replace(/"/g,'""')}"`;
  const h=['Student','Updated','Lessons done','Questions answered','Accuracy %',...[1,2,3,4,5].map(d=>`Domain ${d} %`),'Best exam score','Last exam score','Labs done','Hands-on tasks cleared','Weakest domain','File edited'];
  return [h.map(esc2).join(',')].concat(rows.map(r=>{const L=Object.values(r.domains).reduce((x,d)=>x+d.lessons,0),Q=Object.values(r.domains).reduce((x,d)=>x+d.answered,0),sc=r.exams.map(e=>e.score);
    return [r.student,r.at.slice(0,10),L,Q,clsAcc(r)??'',...[1,2,3,4,5].map(d=>r.domains[d].acc??''),sc.length?Math.max(...sc):'',sc.length?sc[sc.length-1]:'',r.labs,r.pbq,clsWeak(r),r.edited?'yes':'no'].map(esc2).join(',')})).join('\r\n')+'\r\n'}
function vClass(){const C=clsS(),tab=V.clsTab||'student',codes=Object.keys(C.teach);
  const top=`<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Classroom</span></div><h1 class="rise">Classroom</h1>
<div class="row rise" role="tablist"><button class="btn ${tab==='student'?'':'alt'}" data-act="px-clstab" data-t="student" role="tab" aria-selected="${tab==='student'}">I am a student</button><button class="btn ${tab==='teacher'?'':'alt'}" data-act="px-clstab" data-t="teacher" role="tab" aria-selected="${tab==='teacher'}">I am a teacher</button></div>`;
  if(tab==='student')return top+`<div class="card rise"><h2 style="margin-top:0">Join a class</h2><p class="small" style="margin-top:0">Your teacher gives you a code like LPQ1-ABCD-EFGHJ. Nothing is sent anywhere: the code just goes into the progress file you send your teacher.</p>
<div class="row"><input class="txt" id="clscode" placeholder="LPQ1-XXXX-XXXXX" maxlength="16" value="${esc(C.join||'')}" aria-label="Class code" autocapitalize="characters" spellcheck="false"><button class="btn" data-act="px-clsjoin">${C.join?'Change class':'Join'}</button>${C.join?`<button class="btn alt" data-act="px-clsleave">Leave class</button>`:''}</div>
${C.join?`<p class="small">You are in class <b>${esc(C.join)}</b> as <b>${esc(P.name||'Student')}</b>. ${P.name?'':'Set your name in Options so your teacher knows it is you.'}</p>`:''}</div>
<div class="card rise"><h2 style="margin-top:0">Send your progress</h2><p class="small" style="margin-top:0">Makes a small file with your lesson, question, exam and lab totals by domain. It does not include your answers, journal or anything else. Send it to your teacher however your class shares files.</p>
<button class="btn" data-act="px-clsexport" ${C.join?'':'disabled'}>Make my progress file</button>${C.join?'':' <span class="small muted">Join a class first.</span>'}</div>`;
  const sel=V.clsSel&&C.teach[V.clsSel]?V.clsSel:codes[0];const rows=sel?clsRows(sel):[];
  return top+`<div class="card rise"><h2 style="margin-top:0">Your classes</h2><div class="row"><input class="txt" id="clsname" placeholder="Class name, e.g. Period 3 Linux" maxlength="40" aria-label="Class name"><button class="btn" data-act="px-clsnew">Make a class code</button></div>
${codes.length?`<div class="row" style="margin-top:8px">${codes.map(c=>`<button class="btn small ${c===sel?'':'alt'}" data-act="px-clssel" data-c="${c}">${esc(C.teach[c].name)}</button>`).join('')}</div>`:'<p class="small muted">No classes yet.</p>'}</div>
${sel?`<div class="card rise"><h2 style="margin-top:0">${esc(C.teach[sel].name)}</h2><p>Class code: <b class="pix clscode">${sel}</b> <button class="btn alt small" data-act="px-clscopy" data-c="${sel}">Copy</button></p>
<p class="small" style="margin-top:0">Give students the code. They join in Library, Classroom, then send you their progress file. Load the files here (several at once is fine); a newer file from the same student replaces the older one.</p>
<div class="row"><button class="btn" data-act="px-clsload">Load progress files</button><input type="file" id="clsfiles" accept=".json,application/json" multiple hidden>${rows.length?`<button class="btn alt" data-act="px-clscsv">Export as CSV</button><button class="btn alt" data-act="px-clsclear">Remove all students</button>`:''}</div>
${V.clsMsg?`<p class="small" aria-live="polite">${esc(V.clsMsg)}</p>`:''}
${rows.length?`<div class="dtwrap"><table class="dtable clstable"><thead><tr><th>Student</th><th>Updated</th><th>Lessons</th><th>Questions</th><th>Accuracy</th>${[1,2,3,4,5].map(d=>`<th>D${d}</th>`).join('')}<th>Best exam</th><th>Labs</th><th>Weakest</th></tr></thead><tbody>
${rows.map(r=>{const sc=r.exams.map(e=>e.score),acc=clsAcc(r);return `<tr><th scope="row">${esc(r.student)}${r.edited?' <span class="small" title="The file was changed after it was made">(edited)</span>':''}</th><td>${esc(r.at.slice(0,10))}</td><td>${Object.values(r.domains).reduce((x,d)=>x+d.lessons,0)}</td><td>${Object.values(r.domains).reduce((x,d)=>x+d.answered,0)}</td><td>${acc===null?'–':acc+'%'}</td>${[1,2,3,4,5].map(d=>{const a=r.domains[d].acc;return `<td class="${a===null?'':a>=80?'good':a<60?'bad':''}">${a===null?'–':a+'%'}</td>`}).join('')}<td>${sc.length?Math.max(...sc):'–'}</td><td>${r.labs}/${r.labsOf}</td><td>${esc(clsWeak(r))}</td></tr>`}).join('')}</tbody></table></div>
<p class="small muted">Progress files are not tamper-proof: "(edited)" only means the file changed after the app made it. Treat the numbers as a conversation starter, not a grade.</p>`:''}
${V.clsConfirm?`<div class="box trap">Remove every student from this class on this device? Their own progress is not affected. <div class="row" style="margin-top:6px"><button class="btn" data-act="px-clsclear2">Yes, remove</button><button class="btn alt" data-act="px-clsno">Cancel</button></div></div>`:''}</div>`:''}`}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='clsfiles'){const files=[...e.target.files],C=clsS(),sel=V.clsSel||Object.keys(C.teach)[0];if(!sel)return;let ok=0,skip=0,bad=0;let left=files.length;
  for(const f of files){const r=new FileReader();r.onload=()=>{try{const j=clsReadFile(r.result);if(j.cls!==sel){skip++}else{const old=C.teach[sel].students[j.student];if(!old||old.at<=j.at)C.teach[sel].students[j.student]=j;ok++}}catch(x){bad++}
    if(--left===0){V.clsMsg=`${ok} file${ok===1?'':'s'} loaded${skip?`, ${skip} from another class skipped`:''}${bad?`, ${bad} not readable`:''}.`;save();render()}};r.readAsText(f)}}});
const _sixAct7t=sixAct;sixAct=function(a,d,b){const C=clsS();switch(a){
  case 'px-clstab':V.clsTab=d.t;V.clsMsg='';render();return;
  case 'px-clsjoin':{const v=clsValid((document.getElementById('clscode')||{}).value);if(!v){toast('That code does not look right. Check it with your teacher.');return}C.join=v;save();toast('Joined '+v);render();return}
  case 'px-clsleave':C.join=null;save();render();return;
  case 'px-clsexport':{const j=clsProgress();lpqDownload(`linux-plus-quest-progress-${(P.name||'student').replace(/[^\w-]+/g,'-').toLowerCase()}-${dayKey()}.json`,JSON.stringify(j,null,1),'application/json','Progress file ready');return}
  case 'px-clsnew':{const n=((document.getElementById('clsname')||{}).value||'').trim().slice(0,40)||'My class';const c=clsMake();C.teach[c]={name:n,made:dayKey(),students:{}};V.clsSel=c;save();render();return}
  case 'px-clssel':V.clsSel=d.c;V.clsMsg='';render();return;
  case 'px-clscopy':try{navigator.clipboard.writeText(d.c);toast('Code copied')}catch(e){toast(d.c)}return;
  case 'px-clsload':{const f=document.getElementById('clsfiles');f&&f.click();return}
  case 'px-clscsv':{const sel=V.clsSel||Object.keys(C.teach)[0];lpqDownload(`linux-plus-quest-class-${C.teach[sel].name.replace(/[^\w-]+/g,'-').toLowerCase()}-${dayKey()}.csv`,clsCSV(sel),'text/csv','CSV downloaded');return}
  case 'px-clsclear':V.clsConfirm=true;render();return;
  case 'px-clsno':V.clsConfirm=false;render();return;
  case 'px-clsclear2':{const sel=V.clsSel||Object.keys(C.teach)[0];C.teach[sel].students={};V.clsConfirm=false;save();render();return}
}return _sixAct7t(a,d,b)};
const _vLib7=vLibrary;vLibrary=function(){const h=_vLib7(),i=h.lastIndexOf('</div>');const extra=[['cheat','scroll','Cheat sheets','One printable page per domain with the key commands and traps.'],['classroom','party','Classroom','Join your teacher\'s class and send progress, or run a class dashboard.'],['install','gear','Install on your phone','Put Linux+ Quest on your Home Screen, or get the Android app.']]
  .map(([g,ic,n,t],k)=>`<button class="card libcard rise" style="--i:${8+k}" data-go="${g}">${px(ic,26)}<b class="pix">${n}</b><span class="small">${t}</span></button>`).join('');return h.slice(0,i)+extra+h.slice(i)};
