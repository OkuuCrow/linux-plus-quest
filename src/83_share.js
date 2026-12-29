/* ==== 8.0: community packs and Anki export ====
   Community packs come from packs/ in the repo; the build inlines them as COMMUNITY_PACKS.
   Anki export writes a tab-separated text file with Anki's import headers (deck, note type, tags). */
const CPACKS=()=>typeof COMMUNITY_PACKS!=='undefined'?COMMUNITY_PACKS:[];
function cpHave(id){return S6().packs.some(p=>p.cp===id)}
function vCommunity(){const L=CPACKS(),open=V.cpOpen;
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">${L.length} packs</span></div><h1 class="rise">Community packs</h1>
${say(5,'Question packs other people wrote and shared. Add one and it shows up with your own packs, ready to play, edit or export.','happy')}
<div class="lablist list rise">${L.map(p=>`<div class="card cpcard"><div class="row between"><b>${esc(p.t)}</b><span class="tag">${p.qs.length} questions · ${esc(p.obj==='rhcsa'?'RHCSA':p.obj+' '+objName(p.obj))}</span></div>
<p class="small" style="margin:4px 0">${esc(p.about)}</p><p class="small muted" style="margin:0 0 6px">By ${esc(p.by)}</p>
<div class="row">${cpHave(p.id)?`<button class="btn alt small" data-act="px-cpplay" data-id="${p.id}">Play</button><span class="small good">Added</span>`:`<button class="btn small" data-act="px-cpadd" data-id="${p.id}">Add to my packs</button>`}<button class="btn alt small" data-act="px-cpprev" data-id="${p.id}" aria-expanded="${open===p.id}">${open===p.id?'Hide':'Preview'}</button></div>
${open===p.id?`<ol class="small cpprev">${p.qs.slice(0,3).map(q=>`<li>${esc(q.q)}</li>`).join('')}</ol>`:''}</div>`).join('')}</div>
<div class="card rise"><b>Share your own pack</b><p class="small" style="margin:4px 0 0">Make a pack in My question packs, then Export it. To get it into the app for everyone, open a pull request that adds the file to the packs folder of the GitHub repo (the format and checks are in packs/README.md there). Anyone can also load a pack file directly in My question packs.</p></div>`}

/* ---------- Anki ---------- */
const ANKI_SRC={all:'Every exam question (domains 1 to 5)',d1:'Domain 1 only',d2:'Domain 2 only',d3:'Domain 3 only',d4:'Domain 4 only',d5:'Domain 5 only',missed:'Only questions I have got wrong',rhcsa:'RHCSA questions',packs:'My question packs',cmds:'Spellbook: command, what it does'};
function ankiCards(src){const out=[];const tag=s=>s.replace(/[^\w.:-]+/g,'_');
  const qcard=(q,tags)=>{const o=q.o.map((x,i)=>({x,i}));const ok=q.o[q.a];out.push([`${esc(q.q)}<ol type="A">${o.map(y=>`<li>${esc(y.x)}</li>`).join('')}</ol>`,`<b>${esc(ok)}</b><br>${esc(q.e||'')}`,tags])};
  const objOf=q=>{try{return qObj(q)||''}catch(e){return ''}};
  if(src==='packs'){for(const p of S6().packs)for(const q of p.qs)qcard({q:q.q,o:q.o,a:0,e:q.e},`LPQ pack::${tag(p.t)}`);return out}
  if(src==='cmds'){for(const e of spellIndex())if(e.ex&&e.ex.length)out.push([`<code>${esc(e.name)}</code>`,e.ex.slice(0,3).map(([c,d])=>`<code>${esc(c)}</code> ${esc(d)}`).join('<br>'),'LPQ command']);return out}
  let pool=src==='rhcsa'?RH_QS.concat(QS.filter(q=>q.d===7)):QS.filter(q=>q.d>=1&&q.d<=5&&!q.drill);
  if(/^d\d$/.test(src))pool=pool.filter(q=>q.d===+src[1]);
  if(src==='missed')pool=QS.concat(RH_QS).filter(q=>P.q[q.q]&&(P.q[q.q].m>0||P.q[q.q].s<=0)&&!q.drill);
  for(const q of pool){const o=objOf(q);qcard(q,['LPQ',q.d<=5?`domain${q.d}`:q.d===7||q.rh?'rhcsa':'extra',o?`obj${o}`:''].filter(Boolean).join(' '))}return out}
function ankiTSV(src){const clean=s=>String(s).replace(/[\t\r\n]+/g,' ');const cards=ankiCards(src);
  return ['#separator:tab','#html:true','#notetype:Basic',`#deck:Linux+ Quest::${src==='cmds'?'Commands':src==='rhcsa'?'RHCSA':src==='packs'?'My packs':'XK0-006'}`,'#tags column:3',...cards.map(c=>c.map(clean).join('\t'))].join('\n')+'\n'}
function vAnki(){const src=V.ankiSrc||'all',n=ankiCards(src).length;
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Anki export</span></div><h1 class="rise">Export to Anki</h1>
<div class="card rise"><p style="margin-top:0">Makes a text file that Anki (desktop, AnkiDroid or AnkiMobile) imports in one go. Each card shows the question and its options on the front, and the right answer with the explanation on the back. Cards are tagged by domain and objective.</p>
<fieldset class="ankiopts"><legend class="small">Which cards</legend>${Object.entries(ANKI_SRC).map(([k,t])=>`<label class="row small"><input type="radio" name="ankisrc" value="${k}" ${k===src?'checked':''} data-act="px-ankisrc"> ${esc(t)}</label>`).join('')}</fieldset>
<p><b>${n}</b> card${n===1?'':'s'}</p><button class="btn" data-act="px-anki" ${n?'':'disabled'}>Download for Anki (.txt)</button>
<p class="small muted" style="margin-bottom:0">In Anki: File, Import, pick the file. The deck and note type are set by the file; Anki 2.1.55 or newer reads them automatically. Importing the same file again updates the cards instead of copying them.</p></div>`}

const _sixAct8sh=sixAct;sixAct=function(a,d,b){const S=S6();switch(a){
  case 'px-cpadd':{const p=CPACKS().find(x=>x.id===d.id);if(!p||cpHave(p.id))return;S.packs.push({id:'pk'+Date.now().toString(36),cp:p.id,t:p.t,qs:p.qs.map(q=>({q:q.q,o:q.o.slice(0,4),e:q.e||''}))});save();render();toast(`${p.t} added to your packs`);return}
  case 'px-cpplay':{const p=S.packs.find(x=>x.cp===d.id);if(p)return _sixAct8sh('px-pkplay',{id:p.id},b);return}
  case 'px-cpprev':V.cpOpen=V.cpOpen===d.id?null:d.id;render();return;
  case 'px-ankisrc':V.ankiSrc=b&&b.value||d.value||'all';render();return;
  case 'px-anki':{const src=V.ankiSrc||'all';lpqDownload(`linux-plus-quest-anki-${src}.txt`,ankiTSV(src),'text/plain','Anki file ready');return}
}return _sixAct8sh(a,d,b)};
const _vLib8c=vLibrary;vLibrary=function(){const h=_vLib8c(),i=h.lastIndexOf('</div>');return h.slice(0,i)+[['community','scroll','Community packs',`${CPACKS().length} question packs other people shared.`],['anki','cards','Export to Anki','Turn the question bank into Anki flashcards.']].map(([g,ic,n,t],k)=>`<button class="card libcard rise" style="--i:${15+k}" data-go="${g}">${px(ic,26)}<b class="pix">${n}</b><span class="small">${t}</span></button>`).join('')+h.slice(i)};
