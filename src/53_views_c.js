/* ---- Labs ---- */
function startLab(id){const def=LABS.find(l=>l.id===id);return {def,sys:newSys(def.setup),out:'',cur:0,hints:0,used:false,h:[],hi:0,fin:false}}
const ps1=s=>{const h=home(s),c=s.cwd===h?'~':s.cwd.startsWith(h+'/')?'~'+s.cwd.slice(h.length):s.cwd;return `${s.user}@${s.host}:${c}$ `};
function labXP(l){return l.steps.length*10+50}
const DOOR='<svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true"><path d="M3 23V9q0-7 8-7t8 7v14z" fill="#5a3b22" stroke="#1b1a24" stroke-width="2"/><path d="M11 3v20M5 12h12" stroke="#3e2815" stroke-width="1.5"/><circle cx="15" cy="15" r="1.5" fill="#ffd34d"/></svg>';
function vLabs(){const L=V.lab;
  if(!L){let k=0;return `<h1 class="rise">Dungeons</h1>${pip('Every lab is a dungeon with a story. You type real Linux commands into a practice terminal, and nothing can break. Stuck? Open a hint. Hints never cost EXP.','idle')}
${Object.entries(DOMAINS).map(([d,D])=>{const bs=LABS.filter(l=>l.d==d);const dn=bs.filter(l=>P.labs[l.id]&&P.labs[l.id].done).length;return bs.length?`<div class="banner pat pat${d} rise" style="--rc:${RC(d)};--i:${k++}">${spr(+d,'idle',80)}<div style="flex:1"><h2>${REGION_NAME[d]}</h2><span class="small">Dungeons guarded by ${CREW[d].name}</span></div><span class="pix">${dn}/${bs.length} cleared</span></div>
<div class="lablist list rise" style="--rc:${RC(d)};--i:${k++}">`+bs.map(l=>{const st=P.labs[l.id]||{};return `<button class="trow" data-act="open-lab" data-id="${l.id}">${st.done?px('check',22):l.boss?px('crown',22):px('door',22)}<b>${esc(l.t)}${l.boss?' <span class="pill" style="color:var(--bad)">boss dungeon</span>':''}${st.solo?' <span class="pill" style="color:var(--good)">solo clear</span>':''}</b><span class="xp">+${labXP(l)} EXP</span><span class="sub">${esc(l.story)} · ${l.m} min · ${l.steps.length} steps</span></button>`}).join('')+'</div>':''}).join('')}`}
  const d=L.def.d,T=TERMS[P.term]||{};
  return `<div style="--rc:${RC(d)}"><div class="row between rise"><button class="btn alt" data-go="labs">${px('back',16)} All dungeons</button><span class="tag">${REGION_NAME[d]} · ${L.def.m} min · +${labXP(L.def)} EXP</span></div>
<h1 class="rise" style="--i:1">${esc(L.def.t)}</h1>
<div class="row rise" style="flex-wrap:nowrap;align-items:flex-end;gap:10px;--i:2"><div id="labhero">${spr(d,L.def.boss?'boss':'idle',130)}</div><div style="flex:1">${say(d,esc(L.def.story),L.def.boss?'boss':'idle')}</div></div>
<div class="labgrid rise" style="--i:3"><div class="steps" id="steps" style="margin-top:20px"></div>
<div><div class="console" style="${T.bg?`--term:${T.bg};--termink:${T.fg};--tp:${T.p}`:''}">${['left:6px;top:6px','right:6px;top:6px','left:6px;bottom:6px','right:6px;bottom:6px'].map(s=>`<i class="rivet" style="${s}"></i>`).join('')}
<div class="term" id="term" tabindex="0" aria-label="Practice terminal output" role="log"></div>
<label class="tin"><span id="ps1"></span><input id="cmd" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type a command and press Enter"></label></div>
<div class="row small" style="margin-top:14px"><button class="btn alt small" data-act="lab-reset">Restart lab</button><span class="muted"><span class="kbd">help</span> lists commands · <span class="kbd">man ls</span> examples · <span class="kbd">Up</span> repeats · <span class="kbd">Tab</span> completes</span></div></div></div></div>`}
function labPaint(){const L=V.lab;if(!L)return;const st=document.getElementById('steps');if(!st)return;const S=L.def.steps,cur=L.cur;
  st.innerHTML=`<span class="wtitle" style="--rc:var(--btn)">Quest log</span><div class="row between"><b class="pix">Objective ${Math.min(cur+1,S.length)} of ${S.length}</b><span class="xp">+10 EXP each</span></div><div class="bar" style="margin:8px 0 10px"><i style="width:${pct(cur,S.length)}%"></i></div>`+
  S.map((s,i)=>`<div class="step ${i<cur?'done':i===cur&&!L.fin?'cur':''}"><span class="n">${i<cur?'':i+1}</span><div style="min-width:0"><div class="t">${esc(s.t)}</div>${i===cur&&!L.fin?`
<div class="row" style="margin-top:8px"><button class="btn alt" data-act="hint">${L.hints===0?'Give me a hint':L.hints===1?'Another hint':L.hints===2?'Show the answer':'Answer shown'}</button></div>
${L.hints>=1?`<div class="box"><b class="l">Hint</b>${esc(s.h1)}</div>`:''}${L.hints>=2?`<div class="box"><b class="l">Nearly there</b>${esc(s.h2)}</div>`:''}${L.hints>=3?`<div class="box trap"><b class="l">Answer</b><code>${esc(s.ans)}</code><br><span class="small muted">Type it yourself. Typing it is the practice.</span></div>`:''}`:''}</div></div>`).join('')
  +(L.fin?`<div class="victory" style="font-size:2em">DUNGEON CLEARED!</div><div class="rewards"><span class="xp">+${labXP(L.def)} EXP</span><span class="xp">+${L.def.steps.length*8+40} bits</span></div><div class="box why"><b class="l">What you learned</b>${esc(L.def.learned)}</div>${dailyBox(true)}<div style="height:10px"></div><div class="row"><button class="btn" data-act="lab-next">Next lab</button><button class="btn alt" data-go="map">Map</button></div>`:'');
  const t=document.getElementById('term');t.innerHTML='<div class="bar3"><i></i><i></i><i></i></div>'+(L.out||`<span style="color:#9a96a6">Connected to ${L.sys.host}. Type your first command below and press Enter.</span>\n`);t.scrollTop=t.scrollHeight;document.getElementById('ps1').textContent=ps1(L.sys)}
function labRun(line){const L=V.lab;if(!line.trim())return;const p=ps1(L.sys);L.h.push(line);L.hi=L.h.length;P.stats.cmds++;
  let o=runLine(L.sys,line);let ed=null;o=o.replace(/\x00EDIT:(\d):(\w+):([^\x00]*)\x00/,(m,r,name,path)=>{ed={r:r==='1',name,path};return ''});
  if(o.includes('\x00CLEAR'))L.out='';else L.out=L.out.replace(/ class="blk"/g,'')+`<div class="blk"><span class="p">${esc(p)}</span>${esc(line)}\n${esc(o)}</div>`;
  const S=L.def.steps;let gained=0;while(L.cur<S.length&&S[L.cur].ok(L.sys)){L.cur++;L.hints=0;gained+=10;beep(784,.08);emit('step',{d:L.def.d})}
  if(gained){addXP(gained,'lab step');setTimeout(()=>{if(C3D.cue('#labhero canvas','cheer',1600))return;const h=document.querySelector('#labhero .spr');if(h){h.classList.remove('cheer');h.getBoundingClientRect();h.classList.add('cheer');setTimeout(()=>h.classList.remove('cheer'),1500)}},30)}
  if(L.cur>=S.length&&!L.fin){L.fin=true;const st=P.labs[L.def.id]=P.labs[L.def.id]||{};const first=!st.done;st.done=1;if(!L.used)st.solo=1;
    L.out+='\n<span class="ok">Lab complete. Nice work.</span>\n';if(first){addXP(50,'lab complete');emit('labdone',{d:L.def.d})}if(!L.used){badge('solo')}confetti()}
  save();checkBadges();labPaint();if(ed)openEditor(ed)}
function openEditor(ed){const L=V.lab;const n=get(L.sys,ed.path);V.ed=ed;
  modal(`<h2 style="margin-top:0">${esc(ed.name)}: ${esc(ed.path)}</h2><p class="small muted">This is a simple editor standing in for ${esc(ed.name)}. ${ed.name==='nano'?'In real nano: Ctrl+O saves, Ctrl+X exits.':'In real vim: press i to type, Esc then :wq to save and quit, :q! to quit without saving.'}</p>
<textarea id="edtext" spellcheck="false" aria-label="File contents">${esc(n?n.c:'')}</textarea>
<div class="row" style="margin-top:12px"><button class="btn" data-act="ed-save">Save and close</button><button class="btn alt" data-act="close-modal">Close without saving</button></div>`)}
function edSave(){const L=V.lab,ed=V.ed;let t=document.getElementById('edtext').value;if(t&&!t.endsWith('\n'))t+='\n';const n=get(L.sys,ed.path);
  if(n)n.c=t;else w(L.sys,ed.path,t,0o644,ed.r?'root':L.sys.user);L.sys.hist.push(`(saved ${ed.path} in ${ed.name})`);closeModal();
  L.out+=`<span class="muted">[saved ${esc(ed.path)}]</span>\n`;const S=L.def.steps;let g=0;while(L.cur<S.length&&S[L.cur].ok(L.sys)){L.cur++;L.hints=0;g+=10;emit('step',{d:L.def.d})}if(g)addXP(g,'lab step');labPaint();document.getElementById('cmd').focus()}
/* ---- Trophies ---- */
function vTrophies(){const got=Object.keys(P.badges).length;return `<h1>Achievements</h1>${pip(`You have <b>${got} of ${BADGES.length}</b> achievements. Every one can be earned with no time pressure.`,got?'happy':'idle')}
<div class="bgrid" style="margin-top:16px">${BADGES.map((b,i)=>`<div class="bdg rise ${P.badges[b[0]]?'on':''}" style="--i:${i%10};--tilt:${[-2,1.5,-1,2,0][i%5]}deg"><div class="m">${esc(b[3])}</div><b class="pix">${esc(b[1])}</b><div class="small muted">${esc(b[2])}</div></div>`).join('')}</div>
<div class="card titled"><span class="wtitle">Ranks</span>${RANKS.map((r,i)=>`<div class="row between" style="padding:4px 0;border-bottom:2px dotted var(--hair);${lvl(P.xp).n===i+1?'font-weight:700;color:var(--gold)':''}"><span class="pix">LV ${i+1}${i===RANKS.length-1?'+':''} · ${esc(r)}</span><span class="small muted">${need(i)} EXP</span></div>`).join('')}</div>`}
/* ---- Settings ---- */
function vSettings(){const S=P.set;const rb=(k,v,l)=>`<button class="btn ${String(S[k])===String(v)?'':'alt'}" data-act="set" data-k="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${l}</button>`;
  const row=(h,ctl,note)=>`<div class="optrow"><h2>${h}</h2><div><div class="row">${ctl}</div>${note?`<p class="small muted" style="margin:6px 0 0">${note}</p>`:''}</div></div>`;
  return `<h1>Options</h1><div class="card titled"><span class="wtitle">Adventurer</span>
${row('Your name',`<input class="txt" id="pname" value="${esc(P.name)}" maxlength="30" aria-label="Your name"><button class="btn alt" data-act="save-name">Save name</button>`,'Pip uses it to greet you. Optional.')}
${row('Text size',rb('size',.9,'Smaller')+rb('size',1,'Normal')+rb('size',1.15,'Larger')+rb('size',1.3,'Largest'))}
${row('Font',rb('font','book','Book serif')+rb('font','atk','Easy-to-read font')+rb('font','sys','Your system font'),'Easy-to-read uses Atkinson Hyperlegible, made by the Braille Institute for low vision readers.')}
${row('Colors',rb('theme','auto','Match my device')+rb('theme','light','Parchment')+rb('theme','dark','Night'))}
${row('Motion',rb('fx','full','Full')+rb('fx','simple','Calm'),'Full: the 3D party moves, blinks and talks, battles animate, dialog types out. Calm: everything stays still and text appears at once.')}
${row('Sounds',rb('sound',true,'On')+rb('sound',false,'Off'))}
${row('Focus session',rb('focusMin',10,'10 min')+rb('focusMin',15,'15 min')+rb('focusMin',25,'25 min'),'The Focus button under the menu starts a quiet timer. Finishing one earns 30 XP.')}</div>
<div class="two"><div class="card titled"><span class="wtitle">Save crystal</span><h2 style="margin-top:4px">Back up your progress</h2><p class="small">Progress is saved on this device. To move it to another device, copy the code, then paste it there.</p>
<div class="row"><button class="btn alt" data-act="backup">Copy backup code</button><button class="btn alt" data-act="restore-open">Restore from a code</button></div><div id="bk"></div></div>
<div class="card titled" style="--rc:var(--bad)"><span class="wtitle">New game</span><h2 style="margin-top:4px">Start over</h2>${V.confirmReset?`<p>This clears all XP, badges and progress. Are you sure?</p><div class="row"><button class="btn" data-act="reset-yes">Yes, clear everything</button><button class="btn alt" data-act="reset-no">No, keep it</button></div>`:`<p class="small">Clears every level, item and badge. This cannot be undone.</p><button class="btn alt" data-act="reset-ask">Clear my progress</button>`}</div></div>`}
