/* ---- Control flow, tests, awk, sizes, swap, accounts ---- */
function runLine(s,line,nohist){const t=line.trim();let m;
  if((m=t.match(/^for\s+([A-Za-z_]\w*)\s+in\s+(.*?)\s*;\s*do\s+(.*?)\s*;?\s*done\s*$/))){if(!nohist)s.hist.push(line);
    const items=[];for(const w of expand(s,m[2]).split(/\s+/).filter(Boolean))items.push(...(/[*?]/.test(w)?glob(s,w):[w]));
    let o='';for(const it of items){s.vars[m[1]]=it;o+=runLine(s,m[3],true)}return o}
  if((m=t.match(/^if\s+(.*?)\s*;\s*then\s+(.*?)(?:\s*;\s*else\s+(.*?))?\s*;?\s*fi\s*$/))){if(!nohist)s.hist.push(line);
    let o=runLine(s,m[1],true);o+=s.last===0?runLine(s,m[2],true):(m[3]?runLine(s,m[3],true):'');return o}
  if(/^(for|if|while)\s/.test(t)&&!/(done|fi)\s*$/.test(t)){if(!nohist)s.hist.push(line);return 'bash: in this lab, write the whole block on one line, for example:\n  for f in *.log; do echo "$f"; done\n  if [ -f file ]; then echo yes; else echo no; fi\n(In a script file, normal multi-line blocks work.)\n'}
  return runLine0(s,line,nohist)}
C.test=(s,a,i,r)=>{let neg=false;if(a[0]==='!'){neg=true;a=a.slice(1)}let ok=false;const [x,y,z]=a;
  const file=p=>get(s,abs(s,p||''));
  if(a.length===0)ok=false;else if(a.length===1)ok=x!=='';
  else if(a.length===2){const n=file(y);ok={'-f':n&&n.t==='f','-d':n&&n.t==='d','-e':!!n,'-s':n&&n.t==='f'&&(n.c||'').length>0,'-r':n&&can(s,n,4,r),'-w':n&&can(s,n,2,r),'-x':n&&can(s,n,1,r),'-z':y==='','-n':y!=='','-L':(lget(s,abs(s,y))||{}).t==='l'}[x];if(ok===undefined)return ERR(`test: ${x}: unary operator expected`,2)}
  else{const A=+x,B=+z;ok={'=':x===z,'==':x===z,'!=':x!==z,'-eq':A===B,'-ne':A!==B,'-lt':A<B,'-le':A<=B,'-gt':A>B,'-ge':A>=B}[y];if(ok===undefined)return ERR(`test: ${y}: binary operator expected`,2)}
  return {c:(!!ok)!==neg?0:1}};
C['[']=(s,a,i,r)=>a[a.length-1]!==']'?ERR('[: missing `]\'',2):C.test(s,a.slice(0,-1),i,r);
C['[[']=(s,a,i,r)=>a[a.length-1]!==']]'?ERR('[[: missing `]]\'',2):C.test(s,a.slice(0,-1),i,r);
C.true=()=>({c:0});C.false=()=>({c:1});
C.printf=(s,a)=>{if(!a.length)return ERR('printf: usage: printf FORMAT [ARGUMENTS]');let k=1;const o=a[0].replace(/%s/g,()=>a[k++]??'').replace(/\\n/g,'\n').replace(/\\t/g,'\t');return {o}};
C.awk=(s,a,i,r)=>{let fs=null,prog=null;const files=[];for(let k=0;k<a.length;k++){const x=a[k];if(x.startsWith('-F')){fs=x.length>2?x.slice(2):a[++k];continue}if(prog===null){prog=x;continue}files.push(x)}
  if(!prog)return ERR("usage: awk [-F SEP] 'PATTERN {print $1}' FILE");const m=prog.trim().match(/^([^{]*?)\s*(\{([\s\S]*)\})?\s*$/);if(!m)return ERR('awk: syntax error');
  const pat=m[1].trim(),act=m[3]!==undefined?m[3].trim():'print';if(act&&!/^print\b/.test(act))return ERR("awk: this lab supports print actions, for example: awk -F: '{print $1}' FILE");
  const items=act.replace(/^print\s*/,'').split(',').map(x=>x.trim()).filter(Boolean);const x=fileText(s,files,i,r,'awk');if(x.err)return ERR(x.err);
  let out='',bad=null;x.t.replace(/\n$/,'').split('\n').forEach((ln,idx)=>{if(bad)return;const f=fs?ln.split(fs):ln.trim().split(/\s+/);const NR=idx+1,NF=f.length;
    const val=e=>{e=e.trim();let q;if(e==='$0')return ln;if(e==='NR')return String(NR);if(e==='NF')return String(NF);if(e==='$NF')return f[NF-1]??'';if((q=e.match(/^\$(\d+)$/)))return +q[1]===0?ln:(f[+q[1]-1]??'');if((q=e.match(/^"(.*)"$/)))return q[1];return e};
    let ok=true;if(pat){let q;if((q=pat.match(/^\/(.*)\/$/)))ok=new RegExp(q[1]).test(ln);
      else if((q=pat.match(/^(\$\d+|\$NF|NR|NF)\s*(==|!=|>=|<=|>|<|~)\s*(.+)$/))){const L=val(q[1]),R=q[3].trim().replace(/^"(.*)"$/,'$1');const num=L!==''&&!isNaN(+L)&&!isNaN(+R);
        if(q[2]==='~')ok=new RegExp(R.replace(/^\/|\/$/g,'')).test(L);else{const A=num?+L:L,B=num?+R:R;ok={'==':A==B,'!=':A!=B,'>=':A>=B,'<=':A<=B,'>':A>B,'<':A<B}[q[2]]}}
      else{bad=`awk: this lab supports patterns like /text/ or $3 >= 1000`;return}}
    if(ok)out+=(items.length?items.map(val).join(' '):ln)+'\n'});return bad?ERR(bad):{o:out}};
/* sizes: files can carry a pretend size (sz, in bytes) */
const UNIT={K:1024,M:1024**2,G:1024**3,T:1024**4};
const parseSz=v=>{const m=String(v).match(/^(\d+(?:\.\d+)?)([KMGT])?/i);return m?parseFloat(m[1])*(UNIT[(m[2]||'').toUpperCase()]||1):0};
const hum=b=>{for(const u of ['T','G','M','K'])if(b>=UNIT[u])return (b/UNIT[u]).toFixed(b/UNIT[u]<10?1:0).replace(/\.0$/,'')+u;return Math.ceil(b)+'B'};
const szOf=n=>n.t==='d'?Object.values(n.ch).reduce((q,x)=>q+(x.t==='l'?0:szOf(x)),4096):(n.sz??(n.c||'').length);
function rootUsed(s){return 4.2*UNIT.G+szOf(s.fs)+(s.delOpen||[]).reduce((q,x)=>q+x.sz,0)}
C.df=(s,a)=>{const inode=a.includes('-i');let o=inode?'Filesystem   Inodes  IUsed  IFree IUse% Mounted on\n':'Filesystem   Size  Used Avail Use% Mounted on\n';
  for(const v of Object.values(s.disks))for(const[pn,pv]of Object.entries(v.parts))if(pv.mp){
    if(inode){o+=`/dev/${pn.padEnd(8)} 1.3M   ${pv.mp==='/'?'210K':'11'}   1.1M   ${pv.mp==='/'?'17':'1'}% ${pv.mp}\n`;continue}
    let size=parseSz(pv.fsz||pv.size),used=pv.mp==='/'?rootUsed(s):0.1*UNIT.G;used=Math.min(used,size);
    o+=`/dev/${pn.padEnd(8)} ${hum(size).padStart(5)} ${hum(used).padStart(5)} ${hum(size-used).padStart(5)} ${String(Math.round(used/size*100)).padStart(3)}% ${pv.mp}\n`}return {o}};
C.du=(s,a)=>{const p=parseArgs(a,['--max-depth']);const H=p.f.has('h');const t=p.pos.length?p.pos:['.'];let o='';
  for(const x of t){const n=get(s,abs(s,x));if(!n){o+=`du: cannot access '${x}': No such file or directory\n`;continue}const z=szOf(n);o+=`${H?hum(z):Math.ceil(z/1024)}\t${x}\n`}return {o}};
const _sort=C.sort;C.sort=(s,a,i,r)=>{const p=parseArgs(a);if(!p.f.has('h'))return _sort(s,a,i,r);const x=fileText(s,p.pos,i,r,'sort');if(x.err)return ERR(x.err);
  const L=x.t.replace(/\n$/,'').split('\n').sort((m,n)=>parseSz(m.trim().split(/\s+/)[0])-parseSz(n.trim().split(/\s+/)[0]));if(p.f.has('r'))L.reverse();return {o:L.join('\n')+'\n'}};
C.find=(s,a)=>{const st=a[0]&&a[0][0]!=='-'?a[0]:'.';let name=null,type=null,size=null;
  for(let k=0;k<a.length;k++){if(a[k]==='-name'||a[k]==='-iname')name=a[++k];else if(a[k]==='-type')type=a[++k];else if(a[k]==='-size')size=a[++k]}
  const base=abs(s,st);const n0=get(s,base);if(!n0)return ERR(`find: '${st}': No such file or directory`);
  const re=name?new RegExp('^'+name.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$','i'):null;
  let sf=null;if(size){const m=size.match(/^([+-]?)(\d+)([kMG]?)$/);if(!m)return ERR(`find: invalid -size '${size}'. Example: -size +100M`);const lim=+m[2]*({k:1024,M:UNIT.M,G:UNIT.G}[m[3]]||512);sf=z=>m[1]==='+'?z>lim:m[1]==='-'?z<lim:Math.abs(z-lim)<1024}
  const out=[];(function walk(n,disp){const nm=disp.split('/').pop();if((!re||re.test(nm))&&(!type||(type==='d'?n.t==='d':type==='l'?n.t==='l':n.t==='f'))&&(!sf||(n.t==='f'&&sf(szOf(n)))))out.push(disp);
    if(n.t==='d')for(const k of Object.keys(n.ch).sort())walk(n.ch[k],(disp==='/'?'':disp)+'/'+k)})(n0,st==='.'?'.':st.replace(/\/$/,'')||'/');
  return {o:out.join('\n')+(out.length?'\n':'')}};
C.truncate=(s,a,i,r)=>{const p=parseArgs(a,['-s']);const f=p.pos[0];const n=f&&get(s,abs(s,f));if(!n)return ERR(`truncate: cannot open '${f}' for writing: No such file or directory`);
  if(!can(s,n,2,r))return ERR(`truncate: cannot open '${f}' for writing: Permission denied`);if(p.val['-s']!=='0')return ERR('truncate: in this lab use -s 0 to empty a file');n.c='';n.sz=0;return {}};
const _rm2=C.rm;C.rm=(s,a,i,r)=>{const p=parseArgs(a);const nodes=p.pos.map(x=>[x,lget(s,abs(s,x))]);const res=_rm2(s,a,i,r);
  for(const [x,n] of nodes)if(n&&n.openBy&&!lget(s,abs(s,x))&&s.svc[n.openBy]&&s.svc[n.openBy].state==='active')(s.delOpen=s.delOpen||[]).push({svc:n.openBy,path:abs(s,x),sz:szOf(n)});return res};
C.lsof=(s,a,i,r)=>{if(!a.includes('+L1'))return ERR('lsof: in this lab use lsof +L1 to list deleted files that are still open');const L=s.delOpen||[];
  return {o:'COMMAND  PID USER  FD  SIZE/OFF NLINK NAME\n'+L.map((x,k)=>`${x.svc.padEnd(8)} ${2300+k} root  3w  ${hum(x.sz).padStart(8)}     0 ${x.path} (deleted)`).join('\n')+(L.length?'\n':'')}};
const _sc=C.systemctl;C.systemctl=(s,a,i,r)=>{const res=_sc(s,a,i,r);const act=a[0],nm=a[1]&&a[1].replace(/\.service$/,'');if(r&&(act==='restart'||act==='stop')&&s.delOpen)s.delOpen=s.delOpen.filter(x=>x.svc!==nm);return res};
C.fallocate=(s,a,i,r)=>{const p=parseArgs(a,['-l']);const f=p.pos[0];if(!p.val['-l']||!f)return ERR('fallocate: usage: fallocate -l SIZE FILE');const pa=abs(s,f);if(!parentOk(s,pa,r))return ERR(`fallocate: cannot open ${f}: Permission denied`);
  const n=w(s,pa,'',0o644,r?'root':s.user);n.sz=parseSz(p.val['-l']);return {}};
C.mkswap=(s,a,i,r)=>{const x=needRoot(r,'mkswap');if(x)return x;const f=a[0];const n=f&&get(s,abs(s,f));if(!n)return ERR(`mkswap: cannot open ${f}: No such file or directory`);
  n.swap=true;return {o:((n.m&0o077)?`mkswap: ${f}: insecure permissions 0${(n.m&0o777).toString(8)}, fix with: chmod 0600 ${f}\n`:'')+`Setting up swapspace version 1, size = ${hum(szOf(n))}\n`}};
C.swapon=(s,a,i,r)=>{s.swaps=s.swaps||[];if(!a.length||a.includes('--show'))return {o:s.swaps.length?'NAME      TYPE SIZE USED PRIO\n'+s.swaps.map(x=>`${x.p.padEnd(9)} file ${hum(x.sz)}   0B   -2`).join('\n')+'\n':''};
  const x=needRoot(r,'swapon');if(x)return x;const f=a[0],n=get(s,abs(s,f));if(!n)return ERR(`swapon: cannot open ${f}: No such file or directory`);if(!n.swap)return ERR(`swapon: ${f}: read swap header failed. Run mkswap first.`);
  if(!s.swaps.find(q=>q.p===abs(s,f)))s.swaps.push({p:abs(s,f),sz:szOf(n)});return {o:(n.m&0o077)?`swapon: ${f}: insecure permissions 0${(n.m&0o777).toString(8)}, 0600 suggested.\n`:''}};
C.swapoff=(s,a,i,r)=>{const x=needRoot(r,'swapoff');if(x)return x;s.swaps=(s.swaps||[]).filter(q=>q.p!==abs(s,a[0]||''));return {}};
C.free=s=>{const sw=(s.swaps||[]).reduce((q,x)=>q+x.sz,0);return {o:`               total        used        free\nMem:           7.7Gi       2.1Gi       4.2Gi\nSwap:          ${(hum(sw)+'i').replace('0Bi','0B').padStart(5)}          0B       ${(hum(sw)+'i').replace('0Bi','0B').padStart(5)}\n`}};
