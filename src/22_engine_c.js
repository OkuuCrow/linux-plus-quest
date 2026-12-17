/* ---- More commands: links, archives, env, editors, ssh, firewall, selinux, lvm, git, modules, acl ---- */
const needRoot=(r,n)=>r?null:ERR(`${n}: Permission denied. This needs admin rights. Try: sudo ${n} ...`);
function parentOk(s,pa,r){const pn=get(s,pa.slice(0,pa.lastIndexOf('/'))||'/');return pn&&pn.t==='d'&&can(s,pn,2,r)?pn:null}
C.ln=(s,a,i,r)=>{const p=parseArgs(a);if(p.pos.length<2)return ERR('ln: missing file operand');const [tg,ln]=p.pos;const la=abs(s,ln);
  if(lget(s,la))return ERR(`ln: failed to create link '${ln}': File exists`);if(!parentOk(s,la,r))return ERR(`ln: failed to create link '${ln}': Permission denied`);
  if(p.f.has('s')){put(s,la,{t:'l',to:tg,m:0o777,o:r?'root':s.user,g:r?'root':s.user});return {}}
  const n=get(s,abs(s,tg));if(!n)return ERR(`ln: failed to access '${tg}': No such file or directory`);if(n.t==='d')return ERR(`ln: ${tg}: hard link not allowed for directory`);put(s,la,n);return {}};
C.readlink=(s,a)=>{const n=lget(s,abs(s,a[a.length-1]||''));return n&&n.t==='l'?{o:n.to+'\n'}:{c:1}};
C.tar=(s,a,i,r)=>{let fl=a[0]||'';const rest=a.slice(1);if(fl.startsWith('-'))fl=fl.slice(1);
  const mode=fl.includes('c')?'c':fl.includes('x')?'x':fl.includes('t')?'t':null;if(!mode)return ERR('tar: You must specify one of the -c, -x, -t options');
  if(!fl.includes('f'))return ERR('tar: in this lab always name the archive with f, for example: tar -czf backup.tar.gz folder');
  if(!fl.endsWith('f'))return ERR('tar: the f must be the LAST letter, because the archive name comes right after it');
  const file=rest[0];if(!file)return ERR('tar: option requires an argument -- f');let dir=null;const k=rest.indexOf('-C');if(k>=0)dir=rest[k+1];
  const items=rest.slice(1).filter((x,j)=>x!=='-C'&&rest[j]!=='-C');const fa=abs(s,file);
  if(mode==='c'){if(!items.length)return ERR('tar: Cowardly refusing to create an empty archive');const ent={};
    for(const it of items){const n=get(s,abs(s,it));if(!n)return ERR(`tar: ${it}: Cannot stat: No such file or directory`);if(!can(s,n,4,r))return ERR(`tar: ${it}: Cannot open: Permission denied`);ent[it.replace(/^\/+/,'').replace(/\/$/,'')]=copy(n)}
    if(!parentOk(s,fa,r))return ERR(`tar: ${file}: Cannot open: Permission denied`);
    w(s,fa,'\x00TAR'+JSON.stringify({z:fl.includes('z')||fl.includes('j')||fl.includes('J'),ent}),0o644,r?'root':s.user);
    return {o:fl.includes('v')?Object.keys(ent).join('\n')+'\n':''}}
  const n=get(s,fa);if(!n)return ERR(`tar: ${file}: Cannot open: No such file or directory`);if(!(n.c||'').startsWith('\x00TAR'))return ERR('tar: This does not look like a tar archive');
  const A=JSON.parse(n.c.slice(4));const list=[];(function f(x,p){list.push(p+(x.t==='d'?'/':''));if(x.t==='d')for(const k in x.ch)f(x.ch[k],p+'/'+k)})
  ;for(const k in A.ent)(function f(x,p){list.push(p+(x.t==='d'?'/':''));if(x.t==='d')for(const q in x.ch)f(x.ch[q],p+'/'+q)})(A.ent[k],k);
  if(mode==='t')return {o:list.join('\n')+'\n'};
  const base=abs(s,dir||'.');const bn=get(s,base);if(!bn)return ERR(`tar: ${dir}: Cannot open: No such file or directory`);if(!can(s,bn,2,r))return ERR('tar: Cannot extract here: Permission denied');
  for(const k in A.ent){const dst=norm(base+'/'+k);mk(s,dst.slice(0,dst.lastIndexOf('/'))||'/',null);put(s,dst,copy(A.ent[k],r?'root':s.user,r?'root':s.user))}
  return {o:fl.includes('v')?list.join('\n')+'\n':''}};
C.gzip=(s,a,i,r)=>{for(const x of a.filter(x=>!x.startsWith('-'))){const pa=abs(s,x),n=get(s,pa);if(!n)return ERR(`gzip: ${x}: No such file or directory`);put(s,pa+'.gz',n);delete get(s,pa.slice(0,pa.lastIndexOf('/'))||'/').ch[pa.split('/').pop()]}return {}};
C.gunzip=(s,a)=>{for(const x of a){const pa=abs(s,x),n=get(s,pa);if(!n||!x.endsWith('.gz'))return ERR(`gunzip: ${x}: unknown suffix -- ignored`);put(s,pa.slice(0,-3),n);delete get(s,pa.slice(0,pa.lastIndexOf('/'))||'/').ch[pa.split('/').pop()]}return {}};
C.du=(s,a)=>{const t=a.filter(x=>!x.startsWith('-'));const sz=n=>n.t==='d'?Object.values(n.ch).reduce((q,x)=>q+sz(x),4):(n.c||'').length/1024;
  return {o:(t.length?t:['.']).map(x=>{const n=get(s,abs(s,x));return n?`${Math.max(4,Math.ceil(sz(n)))}K\t${x}`:`du: cannot access '${x}'`}).join('\n')+'\n'}};
C.export=(s,a)=>{if(!a.length)return {o:Object.entries(s.vars).map(([k,v])=>`declare -x ${k}="${v}"`).join('\n')+'\n'};
  for(const x of a){const k=x.indexOf('=');if(k>0)s.vars[x.slice(0,k)]=x.slice(k+1);(s.exp=s.exp||new Set()).add(k>0?x.slice(0,k):x)}return {}};
C.unset=(s,a)=>{a.forEach(x=>delete s.vars[x]);return {}};
C.env=s=>({o:Object.entries(s.vars).filter(([k])=>['PATH','HOME','USER','SHELL'].includes(k)||(s.exp&&s.exp.has(k))).map(([k,v])=>`${k}=${v}`).join('\n')+'\n'});
C.alias=(s,a)=>{if(!a.length)return {o:Object.entries(s.alias).map(([k,v])=>`alias ${k}='${v}'`).join('\n')+(Object.keys(s.alias).length?'\n':'')};
  for(const x of a){const k=x.indexOf('=');if(k<0){if(!s.alias[x])return ERR(`bash: alias: ${x}: not found`);continue}s.alias[x.slice(0,k)]=x.slice(k+1)}return {}};
C.unalias=(s,a)=>{a.forEach(x=>delete s.alias[x]);return {}};
C.source=(s,a,i,r)=>{const p=abs(s,a[0]||'');const n=get(s,p);if(!n)return ERR(`bash: ${a[0]}: No such file or directory`);
  let o='';for(const l of n.c.split('\n')){const t=l.trim();if(t&&!t.startsWith('#'))o+=runLine(s,t,true)}return {o}};C['.']=C.source;
C.bash=(s,a,i,r)=>{const p=parseArgs(a);if(!p.pos.length)return {o:'(a new shell would start here. In the lab, run scripts like: bash script.sh)\n'};
  const fp=abs(s,p.pos[0]),n=get(s,fp);if(!n)return ERR(`bash: ${p.pos[0]}: No such file or directory`,127);if(!can(s,n,4,r))return ERR(`bash: ${p.pos[0]}: Permission denied`,126);
  if(p.f.has('x')){let o='';for(const l of n.c.split('\n')){const t=l.trim();if(!t||t.startsWith('#'))continue;o+='+ '+t+'\n'+runLine(s,t,true)}return {o}}
  return runScript(s,fp,p.pos.slice(1),r)};C.sh=C.bash;
C.which=(s,a)=>{let o='',c=0;for(const x of a){if(C[x]){o+=`/usr/bin/${x}\n`;continue}let hit=null;
  for(const d of String(s.vars.PATH||'').split(':')){const p=norm(d)+'/'+x,n=get(s,p);if(n&&n.t==='f'&&(n.m&0o111)){hit=p;break}}
  if(hit)o+=hit+'\n';else{o+=`which: no ${x} in (${s.vars.PATH})\n`;c=1}}return {o,c}};
C.type=C.which;
function edit(s,a,r,name){const x=a.filter(q=>!q.startsWith('-'))[0];if(!x)return ERR(`${name}: in this lab, name a file: ${name} notes.txt`);const pa=abs(s,x);const n=get(s,pa);
  if(n&&n.t==='d')return ERR(`${name}: ${x} is a directory`);if(n&&!can(s,n,2,r))return ERR(`${name}: ${x} is read-only for you. Try: sudo ${name} ${x}`);
  if(!n&&!parentOk(s,pa,r))return ERR(`${name}: cannot create ${x}: Permission denied. Try: sudo ${name} ${x}`);return {o:'\x00EDIT:'+(r?1:0)+':'+name+':'+pa+'\x00'}}
C.nano=(s,a,i,r)=>edit(s,a,r,'nano');C.vim=(s,a,i,r)=>edit(s,a,r,'vim');C.vi=(s,a,i,r)=>edit(s,a,r,'vi');C.sudoedit=(s,a)=>edit(s,a,true,'sudoedit');
C.sed=(s,a,i,r)=>{const p=parseArgs(a);const ex=p.pos[0];if(!ex)return ERR('Usage: sed [-i] \'s/old/new/\' [FILE]');
  const m=ex.match(/^s(.)(.*?)\1(.*?)\1([gi]*)$/);if(!m)return ERR(`sed: -e expression #1: this lab supports only s/old/new/ (and the g flag)`);
  let re;try{re=new RegExp(m[2],m[4].includes('g')?(m[4].includes('i')?'gim':'gm'):(m[4].includes('i')?'im':'m'))}catch(e){return ERR('sed: bad pattern')}
  const fix=t=>m[4].includes('g')?t.replace(re,m[3]):t.split('\n').map(l=>l.replace(new RegExp(m[2],m[4].includes('i')?'i':''),m[3])).join('\n');
  const f=p.pos[1];if(!f)return {o:fix(i||'')};const n=get(s,abs(s,f));if(!n)return ERR(`sed: can't read ${f}: No such file or directory`,2);
  if(!can(s,n,4,r))return ERR(`sed: couldn't open file ${f}: Permission denied`,4);
  if(p.f.has('i')){if(!can(s,n,2,r))return ERR(`sed: couldn't edit ${f}: Permission denied. Try with sudo`,4);n.c=fix(n.c);return {}}return {o:fix(n.c)}};
C.cut=(s,a,i,r)=>{let d='\t',f=null;const files=[];for(let k=0;k<a.length;k++){const x=a[k];
    if(x.startsWith('-d'))d=x.length>2?x.slice(2):a[++k];else if(x.startsWith('-f'))f=x.length>2?x.slice(2):a[++k];else files.push(x)}
  if(!f)return ERR('cut: you must specify a list of fields, for example -f1');const x=fileText(s,files,i,r,'cut');if(x.err)return ERR(x.err);
  const want=f.split(',').map(Number);return {o:x.t.replace(/\n$/,'').split('\n').map(l=>{const q=l.split(d);return want.map(k=>q[k-1]??'').join(d)}).join('\n')+'\n'}};
C.tr=(s,a,i)=>{const [x,y]=a;let o=i||'';if(a[0]==='-d'){for(const c of a[1]||'')o=o.split(c).join('');return {o}}
  if(x==='a-z'&&y==='A-Z')return {o:o.toUpperCase()};if(x==='A-Z'&&y==='a-z')return {o:o.toLowerCase()};for(let k=0;k<(x||'').length;k++)o=o.split(x[k]).join(y[Math.min(k,y.length-1)]);return {o}};
C.chgrp=(s,a,i,r)=>{if(!r)return ERR('chgrp: changing group: Operation not permitted (try with sudo)');const [g,...fs]=a.filter(x=>!x.startsWith('-'));if(!s.groups[g])return ERR(`chgrp: invalid group: '${g}'`);
  for(const x of fs){const n=get(s,abs(s,x));if(!n)return ERR(`chgrp: cannot access '${x}': No such file or directory`);n.g=g}return {}};
C.setfacl=(s,a,i,r)=>{const p=parseArgs(a,['-m','-x']);const f=p.pos[0];const n=f&&get(s,abs(s,f));if(!n)return ERR(`setfacl: ${f}: No such file or directory`);
  if(!r&&n.o!==s.user)return ERR(`setfacl: ${f}: Operation not permitted`);n.acl=n.acl||{};
  if(p.f.has('b')){n.acl={};return {}}if(p.val['-x']){delete n.acl[p.val['-x'].replace(/^user:/,'u:').replace(/^group:/,'g:')];return {}}
  const spec=p.val['-m'];const m=spec&&spec.match(/^(u|g|user|group):([\w.-]+):([rwx-]{1,3})$/);if(!m)return ERR('setfacl: Option -m: Invalid argument. Example: setfacl -m u:bob:rw file');
  const who=m[1][0];if(who==='u'&&!s.users[m[2]])return ERR(`setfacl: Option -m: user '${m[2]}' not found`);if(who==='g'&&!s.groups[m[2]])return ERR(`setfacl: Option -m: group '${m[2]}' not found`);
  const perm=['r','w','x'].map(c=>m[3].includes(c)?c:'-').join('');n.acl[who+':'+m[2]]=perm;return {}};
C.getfacl=(s,a)=>{const f=a.filter(x=>!x.startsWith('-'))[0];const n=f&&get(s,abs(s,f));if(!n)return ERR(`getfacl: ${f}: No such file or directory`);
  const b=k=>'rwx'.split('').map((c,j)=>((n.m>>(k*3))&(4>>j))?c:'-').join('');let o=`# file: ${f}\n# owner: ${n.o}\n# group: ${n.g}\nuser::${b(2)}\n`;
  for(const[k,v]of Object.entries(n.acl||{}))if(k[0]==='u')o+=`user:${k.slice(2)}:${v}\n`;o+=`group::${b(1)}\n`;for(const[k,v]of Object.entries(n.acl||{}))if(k[0]==='g')o+=`group:${k.slice(2)}:${v}\n`;
  if(n.acl&&Object.keys(n.acl).length)o+='mask::rwx\n';return {o:o+`other::${b(0)}\n`}};
C.chattr=(s,a,i,r)=>{const x=needRoot(r,'chattr');if(x)return x;const [fl,f]=a;const n=get(s,abs(s,f||''));if(!n)return ERR(`chattr: No such file or directory while trying to stat ${f}`);n.imm=fl==='+i'?true:fl==='-i'?false:n.imm;return {}};
C.lsattr=(s,a)=>{const f=a[0];const n=get(s,abs(s,f||''));if(!n)return ERR(`lsattr: No such file or directory while trying to stat ${f}`);return {o:`${n.imm?'----i---------e-------':'--------------e-------'} ${f}\n`}};
