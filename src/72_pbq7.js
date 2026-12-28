/* ==== 7.0: new hands-on task types ====
   fix:   a config file with wrong lines. Tap a line to rewrite it. Graded by rule: every listed line must match one of
          its accepted patterns, and every other line must be left as it was.
   build: fill the fields of a command or config line from dropdowns, with a live preview.
   pair:  match symptoms to causes (works like drag-and-drop matching). */
function pbq7Init(p){
  if(p.k==='fix')return {lines:p.file.split('\n'),sel:null};
  if(p.k==='build')return {v:p.fields.map(()=>'')};
  return null}
const p7norm=x=>String(x).trim().replace(/\s+/g,' ');
function pbq7FixState(p,s){const orig=p.file.split('\n');return orig.map((o,i)=>{const fx=p.fix.find(f=>f.line===i),now=s.lines[i];
  if(fx){const ok=fx.ok.some(re=>new RegExp('^\\s*(?:'+re+')\\s*$').test(now));return {bad:true,ok,changed:p7norm(now)!==p7norm(o)}}
  return {bad:false,ok:p7norm(now)===p7norm(o)||(p.keepOk||[]).some(re=>new RegExp(re).test(now)),changed:p7norm(now)!==p7norm(o)}})}
function pbq7Grade(p,s){
  if(p.k==='fix'){const st=pbq7FixState(p,s);s.fst=st;return st.every(x=>x.ok)}
  if(p.k==='build'){s.okk=p.fields.map((f,i)=>s.v[i]===f.right);return s.okk.every(Boolean)}
  return undefined}
function pbq7Collect(p,s){if(p.k==='fix'&&s.sel!==null){const el=document.getElementById('fixin');if(el)s.lines[s.sel]=el.value;s.sel=null}}
function p7preview(p,s){return p.tpl.replace(/\{(\d)\}/g,(m,n)=>{const v=s.v[+n];return v?`<b class="p7v">${esc(v)}</b>`:`<span class="p7gap">${esc(p.fields[+n].n)}</span>`})}
function pbq7Body(W,p,s,dis){
  if(p.k==='fix'){const orig=p.file.split('\n'),st=s.done?(s.fst||pbq7FixState(p,s)):null;
    return `<p class="small muted" style="margin:0 0 6px">${esc(p.hint||`${p.fix.length} line${p.fix.length>1?'s are':' is'} wrong. Tap a line to rewrite it.`)}</p>
<div class="p7file" role="list" aria-label="${esc(p.name||'file')}"><div class="p7name">${esc(p.name||'file')}</div>${s.lines.map((l,i)=>{const ch=p7norm(l)!==p7norm(orig[i]);
  let cls='p7line'+(ch?' changed':'')+(s.sel===i?' sel':'');if(st)cls+=st[i].bad?(st[i].ok?' right':' wrong'):(st[i].ok?'':' wrong');
  if(s.sel===i&&!s.done)return `<div class="${cls}" role="listitem"><span class="ln">${i+1}</span><input id="fixin" class="p7in" value="${esc(l)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Line ${i+1}"><span class="p7btns"><button class="btn small" data-act="px-fixsave">Save</button><button class="btn alt small" data-act="px-fixundo" data-i="${i}">Undo</button></span></div>`;
  return `<button class="${cls}" role="listitem" data-act="px-fixsel" data-i="${i}" ${dis} aria-label="Line ${i+1}: ${esc(l)||'(empty)'}"><span class="ln">${i+1}</span><code>${esc(l)||'&nbsp;'}</code>${ch&&!s.done?'<span class="small p7tag">edited</span>':''}</button>`}).join('')}</div>
${s.done&&!s.ok?`<div class="box"><b class="l">A correct version of the wrong lines</b>${p.fix.map(f=>`<div><span class="small muted">Line ${f.line+1}:</span> ${f.del?`<i>${esc(f.show)}</i>`:`<code>${esc(f.show)}</code>`}</div>`).join('')}</div>`:''}`}
  if(p.k==='build')return `<div class="p7build">${p.fields.map((f,i)=>{const c=s.done?(s.okk&&s.okk[i]?'right':'wrong'):'';return `<label class="p7field ${c}"><span class="small">${esc(f.n)}</span><select class="pbqsel" data-i="${i}" ${dis} aria-label="${esc(f.n)}"><option value="">Choose…</option>${f.opts.map(o=>`<option ${s.v[i]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`}).join('')}</div>
<div class="p7prev" aria-live="polite"><span class="small muted">Result</span><pre class="ex">${p7preview(p,s)}</pre></div>
${s.done&&!s.ok?`<div class="box"><b class="l">Correct choices</b>${p.fields.map(f=>`<div><span class="small muted">${esc(f.n)}:</span> <code>${esc(f.right)}</code></div>`).join('')}</div>`:''}`;
  return ''}
/* select boxes and typed fields update the task state as you go (so the exam simulator keeps them too) */
document.addEventListener('change',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('pbqsel')&&V.pbq){const s=V.pbq.st[V.pbq.pi];s.v[+t.dataset.i]=t.value;if(typeof ex7Touch==='function')ex7Touch();render()}});
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.classList||!V.pbq)return;const s=V.pbq.st[V.pbq.pi];
  if(t.classList.contains('pbqin')&&s.v){s.v[+t.dataset.i]=t.value;if(typeof ex7Touch==='function')ex7Touch()}});
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='fixin'&&e.key==='Enter'){e.preventDefault();const b=document.querySelector('[data-act=px-fixsave]');b&&b.click()}});
const _sixAct7p=sixAct;sixAct=function(a,d,b){const W=V.pbq;switch(a){
  case 'px-fixsel':{if(!W)return;const s=W.st[W.pi];pbq7Collect(W.T.parts[W.pi],s);s.sel=+d.i;render();setTimeout(()=>{const el=document.getElementById('fixin');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}},0);return}
  case 'px-fixsave':{if(!W)return;const s=W.st[W.pi];pbq7Collect(W.T.parts[W.pi],s);if(typeof ex7Touch==='function')ex7Touch();render();return}
  case 'px-fixundo':{if(!W)return;const s=W.st[W.pi];s.lines[+d.i]=W.T.parts[W.pi].file.split('\n')[+d.i];s.sel=null;render();return}
}return _sixAct7p(a,d,b)};
