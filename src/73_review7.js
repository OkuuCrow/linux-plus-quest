/* ==== 7.0 Phase 3: deep-dive cards in spaced review, and printable cheat sheets ==== */
/* ---------- deep-dive cards ----------
   Every "Check yourself" card of a lesson you have finished joins spaced review as deep:<lessonId>:<index>.
   Again = 10 minutes, Good = next step, Easy = skip a step. New cards per day are capped (Options, default 15). */
const DC_GAP=[0,1,3,7,16,35,80,180];const DC_DAY=86400000;
function dcS(){const S=S6();S.dc=S.dc||{};S.dcNew=S.dcNew||{day:'',n:0};if(S.dcNew.day!==dayKey())S.dcNew={day:dayKey(),n:0};return S}
function dcLessons(){const out=[];for(const l of LESSONS)if(P.lessons[l.id]&&DEEP[l.id]&&DEEP[l.id].check)out.push(l);
  for(const l of (typeof RH_LESSONS!=='undefined'?RH_LESSONS:[]))if(S6().rh&&S6().rh[l.id]&&DEEP[l.id])out.push(l);return out}
function dcAll(){const r=[];for(const l of dcLessons())DEEP[l.id].check.forEach((c,i)=>r.push({k:`deep:${l.id}:${i}`,l,q:c[0],a:c[1]}));return r}
function dcDue(){const S=dcS(),now=Date.now(),all=dcAll();const due=all.filter(c=>S.dc[c.k]&&S.dc[c.k].due<=now);
  const room=Math.max(0,(P.set.cap||15)-S.dcNew.n),fresh=all.filter(c=>!S.dc[c.k]).slice(0,room);return {due,fresh,all}}
function dcCount(){const d=dcDue();return d.due.length+d.fresh.length}
function dcRate(k,g){const S=dcS(),r=S.dc[k]||(S.dcNew.n++,{b:0,due:0,n:0});r.n=(r.n||0)+1;
  if(g==='again'){r.b=0;r.due=Date.now()+10*60000}else{r.b=Math.min(DC_GAP.length-1,(r.b||0)+(g==='easy'?2:1));r.due=Date.now()+DC_GAP[r.b]*DC_DAY}S.dc[k]=r;
  if(typeof dayLog==='function'){const lg=dayLog();lg.q=(lg.q||0)+1;if(g!=='again')lg.ok=(lg.ok||0)+1}save()}
function vDeepCards(){const D=dcDue(),list=D.due.concat(D.fresh);if(!V.dc||V.dc.done)V.dc={list:shuf(list).slice(0,20),i:0,flip:false,done:false,n:0};const C=V.dc;
  const top=`<div class="row between rise"><button class="btn alt" data-go="practice">${px('back',16)} Battle</button><span class="tag">${D.all.length} cards from ${dcLessons().length} lessons</span></div><h1 class="rise">Deep-dive cards</h1>`;
  if(!C.list.length)return top+say(3,D.all.length?'Nothing is due right now. Cards come back on a schedule: tomorrow, in three days, in a week, and so on.':'Finish a lesson with a deep dive and its "Check yourself" cards join here.','happy');
  if(C.i>=C.list.length){C.done=true;return top+say(3,`Done: ${C.n} card${C.n===1?'':'s'} reviewed. They will come back when you are about to forget them.`,'happy')+`<button class="btn" data-go="practice">Back to Battle</button>`}
  const c=C.list[C.i];return top+`<div class="card rise dcard"><span class="tag">${esc(c.l.t)} · card ${C.i+1} of ${C.list.length}</span><h2>${esc(c.q)}</h2>
${C.flip?`<div class="box why"><b class="l">Answer</b>${esc(c.a)}</div><p class="small muted">How did that go?</p><div class="row"><button class="btn alt" data-act="px-dcr" data-g="again">Again <span class="kbd">1</span></button><button class="btn" data-act="px-dcr" data-g="good">Good <span class="kbd">2</span></button><button class="btn alt" data-act="px-dcr" data-g="easy">Easy <span class="kbd">3</span></button></div>`
  :`<p class="small muted">Answer in your head first.</p><button class="btn" data-act="px-dcflip">Show the answer <span class="kbd">Space</span></button>`}</div>
<p class="small muted">${P.set.cap||15} new cards a day at most (change it in Options). ${dcS().dcNew.n} new today.</p>`}
document.addEventListener('keydown',e=>{if(V.view!=='deepcards'||!V.dc||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const C=V.dc;
  if(!C.flip&&(e.key===' '||e.key==='Enter')){const b=document.querySelector('[data-act=px-dcflip]');if(b){e.preventDefault();b.click()}return}
  if(C.flip&&/^[123]$/.test(e.key)){const b=document.querySelector(`[data-act=px-dcr][data-g=${['again','good','easy'][+e.key-1]}]`);if(b){e.preventDefault();b.click()}}});

/* ---------- cheat sheets ---------- */
function cheatData(d){const ls=(d==='rh'?RH_LESSONS:LESSONS.filter(l=>l.d===+d));
  return ls.map(l=>{const D=DEEP[l.id];return {t:l.t,o:l.d<=5?lObj(l):'',cmds:(l.cmds||[]).slice(0,8),trap:l.trap||(D&&D.traps?D.traps[0]:''),tbl:D&&D.tbl}})}
function cheatTitle(d){return d==='rh'?'RHCSA starter':`${d<=5?'Domain '+d+'.0: ':''}${DOMAINS[d].n}`}
function cheatHTML(d,full){const rows=cheatData(d),t=cheatTitle(d);
  const body=`<h1>${esc(t)}</h1><p class="sub">Linux+ Quest cheat sheet · ${rows.length} lessons${d<=5?' · '+DOMAINS[d].p+'% of the XK0-006 exam':''}</p><div class="cols">${rows.map(r=>`<section><h2>${esc(r.t)}${r.o?` <span>${r.o}</span>`:''}</h2><table>${r.cmds.map(c=>`<tr><td><code>${esc(c[0])}</code></td><td>${esc(c[1])}</td></tr>`).join('')}</table>${r.trap?`<p class="trap"><b>Trap:</b> ${esc(r.trap)}</p>`:''}</section>`).join('')}</div>`;
  if(!full)return body;
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t)} cheat sheet</title><style>${CHEAT_CSS}</style></head><body><p class="noprint"><button onclick="print()">Print or save as PDF</button></p>${body}</body></html>`}
const CHEAT_CSS=`body{font:10.5pt/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;color:#111;margin:14mm}h1{font-size:18pt;margin:0}.sub{color:#555;margin:2px 0 10px}.cols{columns:2;column-gap:8mm}
section{break-inside:avoid;margin:0 0 8px;border-top:2px solid #222;padding-top:4px}h2{font-size:11pt;margin:0 0 3px}h2 span{font-weight:400;color:#555;font-size:9pt}table{border-collapse:collapse;width:100%}td{vertical-align:top;padding:1px 4px 1px 0;font-size:9.5pt}
td:first-child{white-space:nowrap;padding-right:8px}code{font:9pt ui-monospace,Menlo,Consolas,monospace}.trap{margin:3px 0 0;font-size:9pt;color:#7a1b1b}@media print{.noprint{display:none}body{margin:10mm}}@media(max-width:640px){.cols{columns:1}}`;
function vCheat(){const d=V.cheat||1,can=!(window.claude&&typeof window.claude.use==='function');
  return `<div class="row between rise noprint"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Cheat sheets</span></div><h1 class="rise noprint">Cheat sheets</h1>
<div class="card rise noprint"><p style="margin-top:0">One page per domain with the key commands and the biggest trap of every lesson. Print it, save it as a PDF, or download it to keep on your phone.</p>
<div class="row">${[1,2,3,4,5,6,7].map(x=>`<button class="btn small ${+d===x?'':'alt'}" data-act="px-cheat" data-d="${x}" aria-pressed="${+d===x}">${x<=5?'Domain '+x:x===6?'Good to know':'Enterprise'}</button>`).join('')}<button class="btn small ${d==='rh'?'':'alt'}" data-act="px-cheat" data-d="rh">RHCSA</button></div>
<div class="row" style="margin-top:8px">${can?`<button class="btn" data-act="px-cheatprint">Print or save as PDF</button>`:''}<button class="btn ${can?'alt':''}" data-act="px-cheatdl">Download this sheet</button></div>
${can?'':'<p class="small muted" style="margin:6px 0 0">Printing is not available inside this viewer. Download the sheet, open it, and use its Print button.</p>'}</div>
<div class="card cheatsheet rise">${cheatHTML(d,false)}</div>`}
async function cheatDownload(d){const data=cheatHTML(d,true),fn=`linux-plus-quest-cheat-sheet-${d==='rh'?'rhcsa':'domain-'+d}.html`;
  if(window.claude&&typeof window.claude.use==='function'){try{const dl=await window.claude.use('downloads');if(dl){await dl.save({filename:fn,data,mimeType:'text/html'});toast('Cheat sheet downloaded');return}}catch(e){toast('The download was cancelled.');return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/html'}));a.download=fn;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Cheat sheet downloaded')}

/* entry points */
const _pp7r=plusPractice;plusPractice=function(){const n=dcCount();return `<div class="card titled" style="--rc:#2f4f6b"><span class="wtitle">Deep-dive cards</span><p style="margin-top:0">The "Check yourself" cards from lessons you have finished, brought back on a schedule so they stick.</p><div class="row"><button class="btn" data-go="deepcards" ${n?'':'disabled'}>${n?`Review ${Math.min(n,20)} card${n===1?'':'s'}`:'Nothing due'}</button><button class="btn alt" data-go="cheat">Cheat sheets</button></div></div>`+_pp7r()};
const _rhRead7=rhRead;rhRead=function(id){_rhRead7(id);const l=RH_LESSONS.find(x=>x.id===id),m=document.querySelector('#modal [role=dialog]');if(l&&m&&DEEP[id]){const w=document.createElement('div');w.innerHTML=deepBlock(l);m.append(w)}};
const _sixAct7r=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-dcflip':if(V.dc){V.dc.flip=true;render()}return;
  case 'px-dcr':{const C=V.dc;if(!C)return;const c=C.list[C.i];dcRate(c.k,d.g);C.n++;if(d.g==='again'&&C.list.length<40)C.list.push(c);C.i++;C.flip=false;render();return}
  case 'px-cheat':V.cheat=d.d==='rh'?'rh':+d.d;render();return;
  case 'px-cheatdl':cheatDownload(V.cheat||1);return;
  case 'px-cheatprint':window.print();return;
}return _sixAct7r(a,d,b)};
