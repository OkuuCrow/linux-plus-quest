C.lsblk=s=>{let o='NAME            SIZE FSTYPE      MOUNTPOINT\n';for(const[d,v]of Object.entries(s.disks)){if(d.startsWith('lvm-'))continue;
  o+=`${d.padEnd(15)} ${v.size.padStart(5)} ${v.pv?'LVM2_member':''}\n`;for(const[pn,pv]of Object.entries(v.parts))o+=`└─${pn.padEnd(13)} ${pv.size.padStart(5)} ${(pv.fs||'').padEnd(11)} ${pv.mp||''}\n`;
  if(v.pv){const pvn='/dev/'+d,vg=(s.lvm.pv[pvn]||{}).vg;if(vg)for(const[ln,lv]of Object.entries(s.disks['lvm-'+vg].parts))o+=`└─${ln.replace('/','-').padEnd(13)} ${lv.size.padStart(5)} ${(lv.fs||'').padEnd(11)} ${lv.mp||''}\n`}}return {o}};
/* git (a small, honest subset) */
function gtree(s){const G=s.git,out={};(function f(n,p){for(const k in n.ch){if(k==='.git')continue;const c=n.ch[k],q=p+'/'+k;if(c.t==='d')f(c,q);else if(c.t==='f')out[q.slice(G.root.length+1)]=c.c}})(get(s,G.root),G.root);return out}
function ghead(s){const G=s.git,c=G.br[G.cur];return c?G.commits.find(x=>x.id===c).tree:{}}
C.git=(s,a,i,r)=>{const sub=a[0];const G=s.git;
  if(sub==='config'){const k=a.find(x=>/^user\.(name|email)$/.test(x));if(!k)return ERR('usage in this lab: git config --global user.name "Your Name"');const v=a[a.indexOf(k)+1];if(v===undefined)return s.gitcfg[k]?{o:s.gitcfg[k]+'\n'}:{c:1};s.gitcfg[k]=v;return {}}
  if(sub==='init'){if(G&&G.root===s.cwd)return {o:`Reinitialized existing Git repository in ${s.cwd}/.git/\n`};mk(s,s.cwd+'/.git',null);s.git={root:s.cwd,idx:{},commits:[],br:{main:null},cur:'main'};return {o:`Initialized empty Git repository in ${s.cwd}/.git/\n`}}
  if(sub==='clone')return ERR('fatal: this lab has no network. Use git init instead.',128);
  if(!G||!(s.cwd===G.root||s.cwd.startsWith(G.root+'/')))return ERR('fatal: not a git repository (or any of the parent directories): .git',128);
  const tree=gtree(s),head=ghead(s),base=Object.assign({},head,G.idx);
  if(sub==='status'){const staged=Object.keys(G.idx).filter(k=>G.idx[k]!==head[k]),mod=Object.keys(tree).filter(k=>k in base&&tree[k]!==base[k]),un=Object.keys(tree).filter(k=>!(k in base));
    let o=`On branch ${G.cur}\n`;if(!G.commits.length)o+='\nNo commits yet\n';
    if(staged.length)o+='\nChanges to be committed:\n'+staged.map(k=>`\tnew file or modified:   ${k}`).join('\n')+'\n';
    if(mod.length)o+='\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n'+mod.map(k=>`\tmodified:   ${k}`).join('\n')+'\n';
    if(un.length)o+='\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n'+un.map(k=>`\t${k}`).join('\n')+'\n';
    if(!staged.length&&!mod.length&&!un.length)o+='nothing to commit, working tree clean\n';return {o}}
  if(sub==='add'){const fs=a.slice(1);if(!fs.length)return ERR('Nothing specified, nothing added.');for(const f of fs){
      if(f==='.'||f==='-A'){Object.assign(G.idx,tree);continue}const rel=abs(s,f).slice(G.root.length+1);if(!(rel in tree))return ERR(`fatal: pathspec '${f}' did not match any files`,128);G.idx[rel]=tree[rel]}return {}}
  if(sub==='commit'){const k=a.indexOf('-m');if(k<0||!a[k+1])return ERR('In this lab, always add a message: git commit -m "what you changed"');
    if(!s.gitcfg['user.name'])return ERR('Author identity unknown\n\n*** Please tell me who you are.\n\nRun\n\n  git config --global user.email "you@example.com"\n  git config --global user.name "Your Name"\n',128);
    const changed=Object.keys(G.idx).filter(x=>G.idx[x]!==head[x]);if(!changed.length)return ERR('nothing added to commit (use "git add" to track files)',1);
    const id=Math.random().toString(16).slice(2,9);G.commits.push({id,msg:a[k+1],tree:Object.assign({},head,G.idx),parent:G.br[G.cur],who:s.gitcfg['user.name']});G.br[G.cur]=id;G.idx={};
    return {o:`[${G.cur}${G.commits.length===1?' (root-commit)':''} ${id}] ${a[k+1]}\n ${changed.length} file(s) changed\n`}}
  if(sub==='log'){let c=G.br[G.cur],o='';if(!c)return ERR(`fatal: your current branch '${G.cur}' does not have any commits yet`,128);
    while(c){const x=G.commits.find(q=>q.id===c);o+=a.includes('--oneline')?`${x.id} ${x.msg}\n`:`commit ${x.id}\nAuthor: ${x.who}\n\n    ${x.msg}\n\n`;c=x.parent}return {o}}
  if(sub==='branch'){const n=a[1];if(!n)return {o:Object.keys(G.br).map(b=>(b===G.cur?'* ':'  ')+b).join('\n')+'\n'};if(!G.br[G.cur])return ERR(`fatal: Not a valid object name: '${G.cur}'. Make a commit first.`,128);G.br[n]=G.br[G.cur];return {}}
  if(sub==='checkout'||sub==='switch'){const nb=a[1]==='-b'||a[1]==='-c';const n=nb?a[2]:a[1];if(!n)return ERR('usage: git switch BRANCH  or  git checkout -b NEW');
    if(nb){if(n in G.br)return ERR(`fatal: a branch named '${n}' already exists`,128);G.br[n]=G.br[G.cur];G.cur=n;return {o:`Switched to a new branch '${n}'\n`}}
    if(!(n in G.br))return ERR(`error: pathspec '${n}' did not match any branch. To create it: git checkout -b ${n}`);G.cur=n;return {o:`Switched to branch '${n}'\n`}}
  if(sub==='diff'){const mod=Object.keys(tree).filter(k=>k in base&&tree[k]!==base[k]);return {o:mod.map(k=>`diff --git a/${k} b/${k}\n--- a/${k}\n+++ b/${k}\n`+base[k].split('\n').filter(Boolean).map(l=>'-'+l).join('\n')+'\n'+tree[k].split('\n').filter(Boolean).map(l=>'+'+l).join('\n')).join('\n')+(mod.length?'\n':'')}}
  return ERR(`git: '${sub}' is not supported in this lab. Try: init, status, add, commit, log, branch, checkout, switch, diff, config`)};
/* modules and hardware */
const MODINFO={loop:'Loopback device support (files used as disks)',vfat:'VFAT filesystem support',usb_storage:'USB mass storage driver',e1000:'Intel PRO/1000 network driver',ext4:'Fourth extended filesystem',xfs:'SGI XFS filesystem',nf_tables:'nftables firewall core',sd_mod:'SCSI disk support',bluetooth:'Bluetooth core',dummy:'Dummy network interface for testing'};
C.lsmod=s=>({o:'Module                  Size  Used by\n'+s.mods.map(m=>`${m.padEnd(22)} ${String(16384+m.length*1000).padStart(6)}  0`).join('\n')+'\n'});
C.modprobe=(s,a,i,r)=>{const x=needRoot(r,'modprobe');if(x)return x;const rm=a.includes('-r');const m=a.filter(q=>!q.startsWith('-'))[0];if(!m)return ERR('modprobe: missing module name');
  if(!MODINFO[m])return ERR(`modprobe: FATAL: Module ${m} not found in directory /lib/modules/6.8.0-lab`);
  if(rm){s.mods=s.mods.filter(q=>q!==m);return {}}const bl=Object.values(get(s,'/etc/modprobe.d')?.ch||{}).some(f=>new RegExp('^\\s*blacklist\\s+'+m+'\\s*$','m').test(f.c||''));
  if(!s.mods.includes(m))s.mods.push(m);return {o:bl?'(note: this module is blacklisted for automatic loading, but you loaded it by hand)\n':''}};
C.rmmod=(s,a,i,r)=>C.modprobe(s,['-r',...a],i,r);C.insmod=(s,a,i,r)=>ERR('insmod: in this lab use modprobe. It also loads dependencies.');
C.modinfo=(s,a)=>{const m=a[0];return MODINFO[m]?{o:`filename:       /lib/modules/6.8.0-lab/kernel/${m}.ko\ndescription:    ${MODINFO[m]}\nlicense:        GPL\n`}:ERR(`modinfo: ERROR: Module ${m} not found.`)};
C.lspci=()=>({o:'00:00.0 Host bridge: Lab Chipset\n00:02.0 VGA compatible controller: Lab Graphics\n00:03.0 Ethernet controller: Intel Corporation 82540EM Gigabit (e1000)\n00:1f.2 SATA controller: Lab AHCI\n'});
C.lsusb=()=>({o:'Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub\nBus 001 Device 002: ID 0781:5567 USB Flash Drive\n'});
C.lscpu=()=>({o:'Architecture:   x86_64\nCPU(s):         2\nModel name:     Lab Virtual CPU\n'});
C.nproc=()=>({o:'2\n'});C.uptime=s=>({o:` 12:30:00 up 3 days,  2:14,  1 user,  load average: ${s.load||'0.15, 0.10, 0.05'}\n`});
C.timedatectl=(s,a,i,r)=>{if(a[0]==='set-timezone'){const x=needRoot(r,'timedatectl');if(x)return x;if(!/^[A-Z][A-Za-z_]+\/[A-Za-z_]+$|^UTC$/.test(a[1]||''))return ERR(`Failed to set time zone: Invalid or not installed time zone '${a[1]}'`);s.tz=a[1];return {}}
  if(a[0]==='set-ntp'){const x=needRoot(r,'timedatectl');if(x)return x;s.ntp=a[1]==='true'||a[1]==='yes';return {}}
  return {o:`               Local time: Thu 2026-12-17 12:30:00\n                Time zone: ${s.tz||'UTC'}\nSystem clock synchronized: ${s.ntp?'yes':'no'}\n              NTP service: ${s.ntp?'active':'inactive'}\n`}};
C.hostnamectl=(s,a,i,r)=>{if(a[0]==='set-hostname'){const x=needRoot(r,'hostnamectl');if(x)return x;if(!a[1])return ERR('hostnamectl: missing name');s.host=a[1];get(s,'/etc/hostname').c=a[1]+'\n';return {}}
  return {o:` Static hostname: ${s.host}\nOperating System: Lab Linux 1.0\n          Kernel: Linux 6.8.0-lab\n    Architecture: x86-64\n`}};
C.exit=()=>({o:'(the lab terminal stays open. Use the Back button to leave.)\n'});
C.man=(s,a)=>{const x=a[0];if(!x)return ERR('What manual page do you want? For example: man ls');const hits=[];
  for(const l of LESSONS)for(const c of l.cmds)if(c[0].split(/\s|\|/)[0]===x||c[0].startsWith('sudo '+x))hits.push(`  ${c[0].padEnd(36)} ${c[1]}`);
  if(!C[x]&&!hits.length)return ERR(`No manual entry for ${x}`,16);
  return {o:`${x.toUpperCase()}  (lab short manual)\n\nEXAMPLES FROM THE LESSONS\n${hits.length?hits.join('\n'):'  (no examples in the lessons yet)'}\n\nReal systems: man ${x} shows the full manual. Press q to quit it.\n`}};
C.tldr=C.man;
if(typeof module!=='undefined')module.exports={newSys,runLine,get,lget,abs,mk,w,C};
