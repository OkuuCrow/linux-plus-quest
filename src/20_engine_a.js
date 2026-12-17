/* ---- Tiny pretend Linux: virtual filesystem + shell ---- */
function newSys(spec){
  const s={user:'student',cwd:'/home/student',hist:[],fs:{t:'d',m:0o755,o:'root',g:'root',ch:{}},
    users:{root:{uid:0,home:'/root'},student:{uid:1000,home:'/home/student'}},
    groups:{root:{gid:0,m:[]},student:{gid:1000,m:[]},sudo:{gid:27,m:['student']}},
    svc:{},disks:{},procs:[],cron:'',mounts:{},nextUid:1001,nextGid:1001,host:'lab01',
    vars:{PATH:'/usr/local/bin:/usr/bin:/bin',HOME:'/home/student',USER:'student',SHELL:'/bin/bash'},alias:{},
    fw:{rt:{svc:['ssh','dhcpv6-client'],ports:[]},perm:{svc:['ssh','dhcpv6-client'],ports:[]}},se:'Enforcing',avc:[],
    lvm:{pv:{},vg:{}},mods:['ext4','xfs','e1000','nf_tables','sd_mod'],git:null,gitcfg:{}};
  s.svc.sshd={desc:'OpenSSH server daemon',state:'active',enabled:true,port:22,log:['Server listening on 0.0.0.0 port 22.'],check:s=>{const n=get(s,'/etc/ssh/sshd_config');return n&&/^\s*PermitRootLogin\s+(yes|no|prohibit-password)\s*$/m.test(n.c)||!n?null:'/etc/ssh/sshd_config: Bad configuration option'}};
  s.mounts['/']={dev:'/dev/sda2',fs:'ext4'};s.mounts['/boot/efi']={dev:'/dev/sda1',fs:'vfat'};
  s.disks={sda:{size:'20G',parts:{sda1:{size:'512M',fs:'vfat',mp:'/boot/efi'},sda2:{size:'19.5G',fs:'ext4',mp:'/'}}},
           sdb:{size:'10G',parts:{sdb1:{size:'10G',fs:null,mp:null}}}};
  ['/home/student','/root','/etc','/var/log','/tmp','/usr/bin','/mnt','/dev','/boot'].forEach(p=>mk(s,p,null));
  setOwner(s,'/home/student','student','student');
  w(s,'/etc/hostname','lab01\n');w(s,'/etc/os-release','NAME="Lab Linux"\nVERSION="1.0"\n');
  w(s,'/etc/fstab','UUID=aaaa-1111 / ext4 defaults 0 1\nUUID=bbbb-2222 /boot/efi vfat umask=0077 0 1\n');
  w(s,'/etc/resolv.conf','# no DNS servers set\n');
  w(s,'/etc/passwd','root:x:0:0:root:/root:/bin/bash\nstudent:x:1000:1000::/home/student:/bin/bash\n');
  w(s,'/etc/ssh/sshd_config','# OpenSSH server settings\nPort 22\nPermitRootLogin yes\nPasswordAuthentication yes\nPubkeyAuthentication yes\n');w(s,'/etc/shadow','root:$6$hash:19000:0:99999:7:::\n',0o640);
  if(spec)spec(s);return s}
function split(p){return p.split('/').filter(Boolean)}
function abs(s,p){if(p==='~')p=home(s);else if(p.startsWith('~/'))p=home(s)+p.slice(1);
  const parts=(p.startsWith('/')?[]:split(s.cwd));for(const x of split(p)){if(x==='.')continue;if(x==='..')parts.pop();else parts.push(x)}return '/'+parts.join('/')}
function home(s){return (s.users[s.user]||{}).home||'/'}
function norm(p){const r=[];for(const x of split(p)){if(x==='.')continue;if(x==='..')r.pop();else r.push(x)}return '/'+r.join('/')}
function get(s,a,nf,hop){hop=hop||0;if(hop>20)return null;let n=s.fs,cur='';const ps=split(a);
  for(let i=0;i<ps.length;i++){if(!n||n.t!=='d')return null;let c=n.ch[ps[i]];
    if(c&&c.t==='l'&&(i<ps.length-1||!nf)){c=get(s,norm(c.to.startsWith('/')?c.to:cur+'/'+c.to),false,hop+1)}
    cur=cur+'/'+ps[i];n=c}return n||null}
function lget(s,a){return get(s,a,true)}
function mk(s,a,content,mode,own){const ps=split(a);let n=s.fs;
  for(let i=0;i<ps.length;i++){const last=i===ps.length-1;
    if(!n.ch[ps[i]])n.ch[ps[i]]=last&&content!==null?{t:'f',c:content,m:mode??0o644,o:own||'root',g:own||'root'}:{t:'d',m:0o755,o:'root',g:'root',ch:{}};
    n=n.ch[ps[i]]}return n}
function w(s,a,c,mode,own){const d=a.slice(0,a.lastIndexOf('/'));if(d)mk(s,d,null);const n=mk(s,a,c,mode,own);n.c=c;if(mode!==undefined)n.m=mode;if(own){n.o=own;n.g=own}return n}
function setOwner(s,a,o,g){const n=get(s,a);if(n){n.o=o;n.g=g}}
const INO=new WeakMap();let inoN=131000;function inode(n){if(!INO.has(n))INO.set(n,++inoN);return INO.get(n)}
function links(s,m){let c=0;(function f(x){if(x===m)c++;if(x.t==='d')Object.values(x.ch).forEach(f)})(s.fs);return c||1}
function defCtx(p){if(/^\/var\/www(\/|$)/.test(p))return 'httpd_sys_content_t';if(/^\/home(\/|$)/.test(p))return 'user_home_t';if(/^\/etc(\/|$)/.test(p))return 'etc_t';if(/^\/tmp(\/|$)/.test(p))return 'user_tmp_t';if(/^\/var\/log/.test(p))return 'var_log_t';return 'default_t'}
function ctxOf(s,n,p){return n.ctx||defCtx(p)}
function ugroups(s,u){const r=[];for(const g in s.groups)if(s.groups[g].m.includes(u)||(s.users[u]&&s.users[u].pg===g)||g===u)r.push(g);return r}
function can(s,n,bit,asRoot){if(n.imm&&bit===2)return false;if(asRoot||s.user==='root')return true;const m=n.m;
  if(n.o===s.user)return !!((m>>6)&bit);if(n.acl&&n.acl['u:'+s.user])return n.acl['u:'+s.user].includes('rwx'[bit===4?0:bit===2?1:2]);if(ugroups(s,s.user).includes(n.g))return !!((m>>3)&bit);return !!(m&bit)}
function modeStr(n){if(n.t==='l')return 'lrwxrwxrwx';const c=n.m;let r=n.t==='d'?'d':'-';for(let i=2;i>=0;i--){const b=(c>>(i*3))&7;r+=(b&4?'r':'-')+(b&2?'w':'-')+(b&1?'x':'-')}return r+(n.acl&&Object.keys(n.acl).length?'+':'')}
function toks(line){const t=[];let cur='',q=false,iq=null,has=false;
  const push=()=>{if(has){t.push({s:cur,q});cur='';q=false;has=false}};
  for(let i=0;i<line.length;i++){const c=line[i];
    if(iq){if(c===iq)iq=null;else cur+=c;continue}
    if(c==="'"||c==='"'){iq=c;q=true;has=true;continue}
    if(/\s/.test(c)){push();continue}
    if(c==='|'||c===';'||c==='>'||(c==='&'&&line[i+1]==='&')){push();let op=c;
      if(c==='>'&&line[i+1]==='>'){op='>>';i++}else if(c==='&'){op='&&';i++}t.push({op});continue}
    cur+=c;has=true}
  if(iq)throw new Error('unterminated quote');push();return t}
function glob(s,a){if(!/[*?]/.test(a))return [a];const i=a.lastIndexOf('/');const dir=i>=0?a.slice(0,i+1):'';
  const pat=a.slice(i+1);const dn=get(s,abs(s,dir||'.'));if(!dn||dn.t!=='d')return [a];
  const re=new RegExp('^'+pat.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$');
  const r=Object.keys(dn.ch).filter(k=>re.test(k)&&(k[0]!=='.'||pat[0]==='.')).sort().map(k=>dir+k);return r.length?r:[a]}
function parseArgs(args,withVal){const f=new Set(),pos=[],val={};
  for(let i=0;i<args.length;i++){const a=args[i];
    if(a.length>1&&a[0]==='-'&&!/^-\d/.test(a)){if(withVal&&withVal.includes(a)){val[a]=args[++i]}else for(const ch of a.slice(1))f.add(ch)}else pos.push(a)}
  return {f,pos,val}}
function expand(s,line){let o='',q=null;const V=s.vars||{};
  for(let i=0;i<line.length;i++){const c=line[i];
    if(c==="'"&&q!=='"'){q=q?null:"'";o+=c;continue}if(c==='"'&&q!=="'"){q=q?null:'"';o+=c;continue}
    if(c==='$'&&q!=="'"){const r=line.slice(i+1);let m;
      if((m=r.match(/^\{(\w+)\}/))||(m=r.match(/^([A-Za-z_]\w*)/))){o+=V[m[1]]??'';i+=m[0].length;continue}
      if(r[0]==='?'){o+=String(s.last||0);i++;continue}
      if(r[0]==='#'){o+=String((s.args||[]).length);i++;continue}
      if(/^\d/.test(r)){o+=(r[0]==='0'?(s.script||'bash'):(s.args||[])[+r[0]-1]??'');i++;continue}}
    o+=c}return o}
function runLine0(s,line,nohist){if(!nohist)s.hist.push(line);let out='';line=expand(s,line);
  let T;try{T=toks(line)}catch(e){return 'bash: '+e.message+'\n'}
  const segs=[];let cur=[],conn=';';
  for(const t of T){if(t.op===';'||t.op==='&&'){segs.push({conn,t:cur});cur=[];conn=t.op}else cur.push(t)}segs.push({conn,t:cur});
  let last=0;
  for(const sg of segs){if(!sg.t.length)continue;if(sg.conn==='&&'&&last!==0)break;
    const r=runPipe(s,sg.t);out+=r.o;last=r.c}
  s.last=last;return out}
function runPipe(s,T){const stages=[[]];for(const t of T){if(t.op==='|')stages.push([]);else stages[stages.length-1].push(t)}
  let input=null,text='',code=0;
  for(let k=0;k<stages.length;k++){let st=stages[k],red=null,args=[];
    for(let i=0;i<st.length;i++){const t=st[i];if(t.op==='>'||t.op==='>>'){const f=st[++i];red={ap:t.op==='>>',f:f&&f.s}}
      else if(!t.op){if(!t.q&&/[*?]/.test(t.s))args.push(...glob(s,t.s));else args.push(t.s)}}
    if(!args.length)continue;
    if(s.alias&&s.alias[args[0]]&&!s.inAlias){args=[...s.alias[args[0]].split(/\s+/).filter(Boolean),...args.slice(1)]}
    const r=runCmd(s,args,input,false);code=r.c;
    if(r.e)text+=r.e;
    if(red){const a=abs(s,red.f||'');let n=get(s,a);
      if(n&&n.t==='d'){text+=`bash: ${red.f}: Is a directory\n`}
      else if(n&&!can(s,n,2)){text+=`bash: ${red.f}: Permission denied\n`;code=1}
      else{const pn=get(s,a.slice(0,a.lastIndexOf('/'))||'/');
        if(!pn||!can(s,pn,2)&&!n){text+=`bash: ${red.f}: ${pn?'Permission denied':'No such file or directory'}\n`;code=1}
        else if(n){n.c=red.ap?n.c+r.o:r.o}else{w(s,a,r.o,0o644,s.user)}}
      input=''}
    else{input=r.o;if(k===stages.length-1)text+=r.o}}
  return {o:text,c:code}}
const C={};
function runCmd(s,args,stdin,root){let cmd=args[0];
  if(cmd==='sudo'){if(args.length<2)return {o:'',e:'usage: sudo command\n',c:1};
    if(!ugroups(s,s.user).includes('sudo')&&s.user!=='root')return {o:'',e:`${s.user} is not in the sudoers file.\n`,c:1};
    return runCmd(s,args.slice(1),stdin,true)}
  if(/^[A-Za-z_]\w*=/.test(cmd)&&args.length===1){const k=cmd.indexOf('=');s.vars[cmd.slice(0,k)]=cmd.slice(k+1);return {o:'',e:'',c:0}}
  if(cmd.includes('/')){const p=abs(s,cmd),n=get(s,p);
    if(!n){const b=cmd.split('/').pop();if(/^\/(usr\/)?s?bin\//.test(cmd)&&C[b])cmd=b;else return {o:'',e:`bash: ${cmd}: No such file or directory\n`,c:127}}
    else if(n.t==='d')return {o:'',e:`bash: ${cmd}: Is a directory\n`,c:126};
    else if(!can(s,n,1,root))return {o:'',e:`bash: ${cmd}: Permission denied\n`,c:126};
    else return runScript(s,p,args.slice(1),root)}
  let f=C[cmd];
  if(!f){for(const d of String((s.vars||{}).PATH||'').split(':')){if(!d)continue;const p=norm(d.startsWith('/')?d:'/'+d)+'/'+cmd,n=get(s,p);
      if(n&&n.t==='f'&&can(s,n,1,root))return runScript(s,p,args.slice(1),root)}
    return {o:'',e:`bash: ${cmd}: command not found\n`,c:127}}
  try{const r=f(s,args.slice(1),stdin,root||s.user==='root');return {o:r.o||'',e:r.e||'',c:r.c||0}}
  catch(e){return {o:'',e:cmd+': '+e.message+'\n',c:1}}}
const ERR=(m,c=1)=>({o:'',e:m+'\n',c});
function runScript(s,p,args,root){const n=get(s,p);if(!n||n.t!=='f')return ERR(`bash: ${p}: No such file or directory`,127);
  if((s.depth||0)>5)return ERR('bash: too many nested scripts');
  const sv={a:s.args,sc:s.script,u:s.user};s.depth=(s.depth||0)+1;s.args=args;s.script=p;if(root)s.user='root';
  let o='',buf='',depth=0;for(const raw of n.c.split('\n')){const l=raw.trim();if(!l||l.startsWith('#'))continue;
    if(!depth&&/^exit(\s|$)/.test(l)){s.last=+(l.split(/\s+/)[1]||0);break}
    const opens=(l.match(/(^|;\s*)(for|if|while)\s/g)||[]).length,closes=(l.match(/(^|;\s*)(done|fi)\s*(;|$)/g)||[]).length;
    if(depth||opens){buf=buf?(/(\bdo|\bthen|\belse)$/.test(buf)?buf+' '+l:buf+'; '+l):l;depth+=opens-closes;if(depth<=0){depth=0;o+=runLine(s,buf,true);buf=''}continue}
    o+=runLine(s,l,true)}if(buf)o+=runLine(s,buf,true)
  s.depth--;s.args=sv.a;s.script=sv.sc;s.user=sv.u;return {o,e:'',c:s.last||0}}
const NEED='Permission denied (try with sudo)';
C.pwd=s=>({o:s.cwd+'\n'});
C.whoami=(s,a,i,r)=>({o:(r?'root':s.user)+'\n'});
C.hostname=s=>({o:s.host+'\n'});
C.clear=()=>({o:'\x00CLEAR'});
C.echo=(s,a)=>{let n=true;if(a[0]==='-n'){n=false;a=a.slice(1)}return {o:a.join(' ')+(n?'\n':'')}};
C.date=()=>({o:'Thu Dec 17 12:30:00 EST 2026\n'});
C.uname=(s,a)=>({o:a.includes('-r')?'6.8.0-lab\n':'Linux\n'});
C.cd=(s,a)=>{const p=abs(s,a[0]||'~');const n=get(s,p);if(!n)return ERR(`bash: cd: ${a[0]}: No such file or directory`);
  if(n.t!=='d')return ERR(`bash: cd: ${a[0]}: Not a directory`);if(!can(s,n,1))return ERR(`bash: cd: ${a[0]}: Permission denied`);s.cwd=p;return {}};
C.ls=(s,a)=>{const {f,pos}=parseArgs(a);const L=f.has('l'),A=f.has('a'),I=f.has('i'),Z=f.has('Z');let o='';const targets=pos.length?pos:['.'];
  for(const t of targets){const p=abs(s,t);let n=get(s,p);if(n&&n.t!=='d'||!n)n=lget(s,p)||n;if(!n){o+=`ls: cannot access '${t}': No such file or directory\n`;continue}
    if(targets.length>1&&n.t==='d')o+=t+':\n';
    let ents=n.t==='d'?Object.keys(n.ch).sort():[t];if(n.t==='d'&&!A)ents=ents.filter(x=>x[0]!=='.');
    if(n.t==='d'&&A)ents=['.','..',...ents];
    const nodeOf=e=>n.t==='d'?(e==='.'||e==='..'?n:n.ch[e]):n,pathOf=e=>n.t==='d'?norm(p+'/'+e):p;
    if(L||Z&&!L){for(const e of ents){const m=nodeOf(e);const sz=m.t==='d'?4096:m.t==='l'?m.to.length:(m.c||'').length;
      const ino=I?String(inode(m)).padStart(6)+' ':'';const ctx=Z?`unconfined_u:object_r:${ctxOf(s,m,pathOf(e))}:s0 `:'';
      o+=L?`${ino}${modeStr(m)} ${m.t==='f'?links(s,m):1} ${m.o} ${m.g} ${ctx}${String(sz).padStart(5)} Dec 17 12:00 ${e}${m.t==='l'?' -> '+m.to:''}\n`:`${ino}${ctx}${e}\n`}}
    else o+=ents.map(e=>(I?inode(nodeOf(e))+' ':'')+e).join('  ')+(ents.length?'\n':'')}
  return {o}};
C.cat=(s,a,i,r)=>{if(!a.length)return {o:i||''};let o='',e='';
  for(const x of a){const n=get(s,abs(s,x));if(!n)e+=`cat: ${x}: No such file or directory\n`;
    else if(n.t==='d')e+=`cat: ${x}: Is a directory\n`;else if(!can(s,n,4,r))e+=`cat: ${x}: Permission denied\n`;else o+=n.c}
  return {o,e,c:e?1:0}};
function fileText(s,a,i,r,name){if(!a.length)return {t:i||''};const x=a[0],n=get(s,abs(s,x));
  if(!n)return {err:`${name}: cannot open '${x}': No such file or directory`};if(!can(s,n,4,r))return {err:`${name}: cannot open '${x}': Permission denied`};return {t:n.c}}
C.head=(s,a,i,r)=>{const p=parseArgs(a,['-n']);const n=+(p.val['-n']||10);const x=fileText(s,p.pos,i,r,'head');if(x.err)return ERR(x.err);return {o:x.t.split('\n').slice(0,n).join('\n')+'\n'}};
C.tail=(s,a,i,r)=>{const p=parseArgs(a,['-n']);const n=+(p.val['-n']||10);const x=fileText(s,p.pos,i,r,'tail');if(x.err)return ERR(x.err);
  const L=x.t.replace(/\n$/,'').split('\n');return {o:L.slice(-n).join('\n')+'\n'}};
C.wc=(s,a,i,r)=>{const p=parseArgs(a);const x=fileText(s,p.pos,i,r,'wc');if(x.err)return ERR(x.err);const t=x.t;
  const l=(t.match(/\n/g)||[]).length,wd=t.split(/\s+/).filter(Boolean).length;
  return {o:p.f.has('l')?l+'\n':p.f.has('w')?wd+'\n':`${l} ${wd} ${t.length}\n`}};
C.sort=(s,a,i,r)=>{const p=parseArgs(a);const x=fileText(s,p.pos,i,r,'sort');if(x.err)return ERR(x.err);
  let L=x.t.replace(/\n$/,'').split('\n');L.sort((m,n)=>p.f.has('n')?parseFloat(m)-parseFloat(n):(m<n?-1:m>n?1:0));if(p.f.has('r'))L.reverse();return {o:L.join('\n')+'\n'}};
C.uniq=(s,a,i,r)=>{const p=parseArgs(a);const x=fileText(s,p.pos,i,r,'uniq');if(x.err)return ERR(x.err);
  const L=x.t.replace(/\n$/,'').split('\n');const o=[];for(const l of L){const q=o[o.length-1];if(q&&q.l===l)q.n++;else o.push({l,n:1})}
  return {o:o.map(q=>p.f.has('c')?`${String(q.n).padStart(7)} ${q.l}`:q.l).join('\n')+'\n'}};
C.tee=(s,a,i,r)=>{const p=parseArgs(a);const x=p.pos[0];if(!x)return {o:i||''};const pa=abs(s,x);let n=get(s,pa);
  if(n&&!can(s,n,2,r))return {o:'',e:`tee: ${x}: Permission denied\n`,c:1};
  if(!n){const pn=get(s,pa.slice(0,pa.lastIndexOf('/'))||'/');if(!pn||!can(s,pn,2,r))return {o:'',e:`tee: ${x}: Permission denied\n`,c:1};w(s,pa,i||'',0o644,r?'root':s.user)}
  else n.c=p.f.has('a')?n.c+(i||''):(i||'');return {o:i||''}};
C.grep=(s,a,i,r)=>{const p=parseArgs(a);const pat=p.pos[0];if(pat===undefined)return ERR('Usage: grep PATTERN [FILE]...',2);
  let re;try{re=new RegExp(pat,p.f.has('i')?'i':'')}catch(e){return ERR('grep: bad pattern')}
  const files=p.pos.slice(1);const srcs=[];
  const addFile=(path,label)=>{const n=get(s,abs(s,path));if(!n)return;if(n.t==='d'){if(p.f.has('r'))for(const k of Object.keys(n.ch).sort())addFile(path.replace(/\/$/,'')+'/'+k,true);return}if(can(s,n,4,r))srcs.push({l:label?path:null,t:n.c})};
  let e='';
  if(!files.length)srcs.push({l:null,t:i||''});else for(const f of files){const n=get(s,abs(s,f));if(!n)e+=`grep: ${f}: No such file or directory\n`;else if(n.t==='f'&&!can(s,n,4,r))e+=`grep: ${f}: Permission denied\n`;else addFile(f,files.length>1||p.f.has('r'))}
  let o='',cnt=0;for(const sr of srcs)for(const l of sr.t.split('\n')){if(l==='')continue;if(re.test(l)!==p.f.has('v')){cnt++;o+=(sr.l?sr.l+':':'')+l+'\n'}}
  if(p.f.has('c'))o=cnt+'\n';return {o,e,c:cnt?0:1}};
C.touch=(s,a,i,r)=>{let e='';for(const x of a){const p=abs(s,x);if(get(s,p))continue;const pn=get(s,p.slice(0,p.lastIndexOf('/'))||'/');
  if(!pn)e+=`touch: cannot touch '${x}': No such file or directory\n`;else if(!can(s,pn,2,r))e+=`touch: cannot touch '${x}': Permission denied\n`;else w(s,p,'',0o644,r?'root':s.user)}return {e,c:e?1:0}};
C.mkdir=(s,a,i,r)=>{const p=parseArgs(a);let e='';for(const x of p.pos){const pa=abs(s,x);if(get(s,pa)){if(!p.f.has('p'))e+=`mkdir: cannot create directory '${x}': File exists\n`;continue}
  const par=pa.slice(0,pa.lastIndexOf('/'))||'/';const pn=get(s,par);if(!pn&&!p.f.has('p')){e+=`mkdir: cannot create directory '${x}': No such file or directory\n`;continue}
  if(pn&&!can(s,pn,2,r)){e+=`mkdir: cannot create directory '${x}': Permission denied\n`;continue}
  const n=mk(s,pa,null);n.o=r?'root':s.user;n.g=n.o}return {e,c:e?1:0}};
function copy(n,o,g){const c=JSON.parse(JSON.stringify(n));(function f(x){delete x.ctx;if(o){x.o=o;x.g=g}if(x.ch)Object.values(x.ch).forEach(f)})(c);return c}
function put(s,destAbs,node){const par=get(s,destAbs.slice(0,destAbs.lastIndexOf('/'))||'/');par.ch[destAbs.split('/').pop()]=node}
C.cp=(s,a,i,r)=>{const p=parseArgs(a);if(p.pos.length<2)return ERR('cp: missing destination file operand');const dst=p.pos[p.pos.length-1];let e='';
  for(const x of p.pos.slice(0,-1)){const n=get(s,abs(s,x));if(!n){e+=`cp: cannot stat '${x}': No such file or directory\n`;continue}
    if(n.t==='d'&&!p.f.has('r')&&!p.f.has('R')){e+=`cp: -r not specified; omitting directory '${x}'\n`;continue}
    if(!can(s,n,4,r)){e+=`cp: cannot open '${x}' for reading: Permission denied\n`;continue}
    let d=abs(s,dst);const dn=get(s,d);if(dn&&dn.t==='d')d=d+'/'+x.split('/').filter(Boolean).pop();
    const pd=get(s,d.slice(0,d.lastIndexOf('/'))||'/');if(!pd){e+=`cp: cannot create '${dst}': No such file or directory\n`;continue}
    if(!can(s,pd,2,r)){e+=`cp: cannot create '${dst}': Permission denied\n`;continue}put(s,d,copy(n,r?'root':s.user,r?'root':s.user))}return {e,c:e?1:0}};
C.mv=(s,a,i,r)=>{const p=parseArgs(a);if(p.pos.length<2)return ERR('mv: missing destination file operand');const dst=p.pos[p.pos.length-1];let e='';
  for(const x of p.pos.slice(0,-1)){const xa=abs(s,x),n=lget(s,xa);if(!n){e+=`mv: cannot stat '${x}': No such file or directory\n`;continue}
    let d=abs(s,dst);const dn=get(s,d);if(dn&&dn.t==='d')d=d+'/'+xa.split('/').pop();
    const pd=get(s,d.slice(0,d.lastIndexOf('/'))||'/');if(!pd){e+=`mv: cannot move '${x}' to '${dst}': No such file or directory\n`;continue}
    if(!can(s,pd,2,r)){e+=`mv: cannot move '${x}': Permission denied\n`;continue}
    if(!n.ctx&&n.t!=='l')n.ctx=defCtx(xa);const sp=get(s,xa.slice(0,xa.lastIndexOf('/'))||'/');delete sp.ch[xa.split('/').pop()];put(s,d,n)}return {e,c:e?1:0}};
C.rm=(s,a,i,r)=>{const p=parseArgs(a);let e='';for(const x of p.pos){const xa=abs(s,x),n=lget(s,xa);
  if(!n){if(!p.f.has('f'))e+=`rm: cannot remove '${x}': No such file or directory\n`;continue}
  if(n.t==='d'&&!p.f.has('r')&&!p.f.has('R')){e+=`rm: cannot remove '${x}': Is a directory\n`;continue}
  if(xa==='/'||xa==='/etc'||xa==='/home'){e+=`rm: it is dangerous to operate recursively on '${x}'. The lab refuses this.\n`;continue}
  const sp=get(s,xa.slice(0,xa.lastIndexOf('/'))||'/');if(!can(s,sp,2,r)){e+=`rm: cannot remove '${x}': Permission denied\n`;continue}
  delete sp.ch[xa.split('/').pop()]}return {e,c:e?1:0}};
C.chmod=(s,a,i,r)=>{if(a.length<2)return ERR('chmod: missing operand');const m=a[0];let e='';
  for(const x of a.slice(1)){const n=get(s,abs(s,x));if(!n){e+=`chmod: cannot access '${x}': No such file or directory\n`;continue}
    if(!r&&n.o!==s.user){e+=`chmod: changing permissions of '${x}': Operation not permitted\n`;continue}
    if(/^[0-7]{3,4}$/.test(m))n.m=parseInt(m.slice(-3),8);
    else{const mm=m.match(/^([ugoa]*)([+\-=])([rwx]+)$/);if(!mm)return ERR(`chmod: invalid mode: '${m}'`);
      const who=mm[1]||'a',bits=[...mm[3]].reduce((t,c)=>t|(c==='r'?4:c==='w'?2:1),0);
      for(const wc of (who.includes('a')?'ugo':who)){const sh=wc==='u'?6:wc==='g'?3:0;
        if(mm[2]==='+')n.m|=bits<<sh;else if(mm[2]==='-')n.m&=~(bits<<sh);else n.m=(n.m&~(7<<sh))|(bits<<sh)}}}
  return {e,c:e?1:0}};
C.chown=(s,a,i,r)=>{const p=parseArgs(a);if(p.pos.length<2)return ERR('chown: missing operand');if(!r)return ERR("chown: changing ownership: Operation not permitted (try with sudo)");
  const [o,g]=p.pos[0].split(':');if(o&&!s.users[o])return ERR(`chown: invalid user: '${p.pos[0]}'`);if(g&&!s.groups[g])return ERR(`chown: invalid group: '${p.pos[0]}'`);
  for(const x of p.pos.slice(1)){const n=get(s,abs(s,x));if(!n)return ERR(`chown: cannot access '${x}': No such file or directory`);if(o)n.o=o;if(g)n.g=g}return {}};
C.find=(s,a)=>{const st=a[0]&&a[0][0]!=='-'?a[0]:'.';let name=null,type=null;
  for(let k=0;k<a.length;k++){if(a[k]==='-name')name=a[++k];else if(a[k]==='-type')type=a[++k]}
  const base=abs(s,st);const n0=get(s,base);if(!n0)return ERR(`find: '${st}': No such file or directory`);
  const re=name?new RegExp('^'+name.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$'):null;const out=[];
  (function walk(n,p,disp){const nm=p.split('/').pop();if((!re||re.test(nm))&&(!type||(type==='d'?n.t==='d':n.t==='f')))out.push(disp);
    if(n.t==='d')for(const k of Object.keys(n.ch).sort())walk(n.ch[k],(p==='/'?'':p)+'/'+k,(disp==='/'?'':disp)+'/'+k)})(n0,base,st==='.'?'.':st.replace(/\/$/,'')||'/');
  return {o:out.join('\n')+(out.length?'\n':'')}};
