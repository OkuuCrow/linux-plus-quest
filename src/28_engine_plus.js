/* ==== 6.0 engine additions: ls -d, find -perm/-user/-group/-exec, immutable files, mount -a, custom systemd units ==== */
(function(){
/* every system gets the usual folders that services and admins expect */
const _ns=newSys;newSys=function(spec){return _ns(s=>{for(const p of ['/etc/systemd/system','/usr/local/bin','/srv','/opt','/var/www','/etc/logrotate.d'])if(!get(s,p))mk(s,p,null);const t=get(s,'/tmp');if(t)t.m=0o1777;if(spec)spec(s)})};
/* chmod with special bits (2770, 4755, 1777) */
const _chmod=C.chmod;C.chmod=(s,a,i,r)=>{const m=a.find(x=>/^[0-7]{4}$/.test(x));if(!m)return _chmod(s,a,i,r);const files=a.filter(x=>x!==m&&!x.startsWith('-'));let e='';
  for(const f of files){const n=get(s,abs(s,f));if(!n){e+=`chmod: cannot access '${f}': No such file or directory\n`;continue}if(!r&&n.o!==s.user){e+=`chmod: changing permissions of '${f}': Operation not permitted\n`;continue}n.m=(n.m&~0o7777)|parseInt(m,8)}return e?{o:'',e,c:1}:{}};
/* show setuid, setgid and sticky bits in listings */
const _modeStr=modeStr;modeStr=function(n){const s=_modeStr(n).split(''),m=n.m||0;if(s.length<10)return s.join('');
  if(m&0o4000)s[3]=s[3]==='x'?'s':'S';if(m&0o2000)s[6]=s[6]==='x'?'s':'S';if(m&0o1000)s[9]=s[9]==='x'?'t':'T';return s.join('')};
/* head -3 and tail -3 mean -n 3 */
for(const k of ['head','tail']){const f=C[k];C[k]=(s,a,i,r)=>f(s,a.flatMap(x=>/^-\d+$/.test(x)?['-n',x.slice(1)]:[x]),i,r)}
/* ls -d: describe the folder itself instead of its contents */
const _ls=C.ls;C.ls=(s,a,i,r)=>{const p=parseArgs(a);if(!p.f.has('d'))return _ls(s,a,i,r);const L=p.f.has('l');let o='';
  for(const t of (p.pos.length?p.pos:['.'])){const n=lget(s,abs(s,t));if(!n){o+=`ls: cannot access '${t}': No such file or directory\n`;continue}
    o+=L?`${modeStr(n)} ${n.t==='d'?2:1} ${n.o} ${n.g} ${String(n.t==='d'?4096:(n.c||'').length).padStart(5)} Dec 17 12:00 ${t}\n`:t+'\n'}return {o}};

/* find: -perm, -user, -group, -exec ... {} \; on top of -name/-type/-size */
const _find=C.find;C.find=(s,a,i,r)=>{let perm=null,user=null,group=null,exec=null;const rest=[];
  for(let k=0;k<a.length;k++){const x=a[k];if(x==='-perm')perm=a[++k];else if(x==='-user')user=a[++k];else if(x==='-group')group=a[++k];
    else if(x==='-exec'){const e=[];k++;while(k<a.length&&a[k]!==';'&&a[k]!=='\\;'&&a[k]!=='\\'&&a[k]!=='+')e.push(a[k++]);exec=e}else if(x==='-print')continue;else rest.push(x)}
  if(!perm&&!user&&!group&&!exec)return _find(s,a,i,r);
  const res=_find(s,rest,i,r);if(res.e&&!res.o)return res;let paths=(res.o||'').split('\n').filter(Boolean);
  if(perm){const m=perm.match(/^([-\/]?)(\d{3,4})$/);if(!m)return ERR(`find: invalid mode '${perm}'. Examples: -perm -4000, -perm /6000, -perm 644`);const want=parseInt(m[2],8);
    paths=paths.filter(p=>{const n=lget(s,abs(s,p));if(!n)return false;const mode=n.m&0o7777;return m[1]==='-'?(mode&want)===want:m[1]==='/'?(mode&want)!==0:mode===want})}
  if(user)paths=paths.filter(p=>{const n=lget(s,abs(s,p));return n&&n.o===user});
  if(group)paths=paths.filter(p=>{const n=lget(s,abs(s,p));return n&&n.g===group});
  if(exec){if(!exec.length)return ERR('find: missing argument to `-exec\'');let o='',e='';for(const p of paths){const r2=runCmd(s,exec.map(x=>x==='{}'?p:x),'',r);o+=r2.o;e+=r2.e}return {o,e}}
  return {o:paths.join('\n')+(paths.length?'\n':'')}};

/* immutable files (chattr +i) refuse to be removed, moved or edited */
const immErr=(cmd,f)=>ERR(`${cmd}: cannot ${cmd==='rm'?'remove':cmd==='mv'?'move':'change'} '${f}': Operation not permitted`);
const _rm=C.rm;C.rm=(s,a,i,r)=>{const p=parseArgs(a);for(const x of p.pos){const n=lget(s,abs(s,x));if(n&&n.imm)return immErr('rm',x)}return _rm(s,a,i,r)};
const _mv=C.mv;C.mv=(s,a,i,r)=>{const p=parseArgs(a);const src=p.pos.slice(0,-1);for(const x of src){const n=lget(s,abs(s,x));if(n&&n.imm)return immErr('mv',x)}return _mv(s,a,i,r)};
const _sed=C.sed;C.sed=(s,a,i,r)=>{if(a.some(x=>/^-\w*i/.test(x))){const f=a[a.length-1];const n=f&&get(s,abs(s,f));if(n&&n.imm)return ERR(`sed: couldn't open temporary file: Operation not permitted`)}return _sed(s,a,i,r)};
const _tee=C.tee;C.tee=(s,a,i,r)=>{for(const x of a.filter(x=>!x.startsWith('-'))){const n=get(s,abs(s,x));if(n&&n.imm)return ERR(`tee: ${x}: Operation not permitted`)}return _tee(s,a,i,r)};

/* mount -a: read /etc/fstab and mount everything that is not mounted yet, with real error messages */
const _mount=C.mount;C.mount=(s,a,i,r)=>{if(a[0]!=='-a'&&a[0]!=='-av')return _mount(s,a,i,r);const x=ROOTONLY(r,'mount');if(x)return x;
  const fst=get(s,'/etc/fstab');if(!fst)return ERR('mount: /etc/fstab: No such file or directory');let e='',o='';const lines=fst.c.split('\n');
  lines.forEach((ln,k)=>{const t=ln.trim();if(!t||t.startsWith('#'))return;const f=t.split(/\s+/);
    if(f.length<4){e+=`mount: /etc/fstab: parse error at line ${k+1} -- ignored\n`;return}
    const [dev,mp,fs]=f;if(mp==='/'||mp==='/boot/efi'||mp==='none'||fs==='swap')return;if(s.mounts[mp])return;
    let part=null;if(/^UUID=/.test(dev)){for(const d of Object.values(s.disks))for(const p of Object.values(d.parts))if(p.uuid&&('UUID='+p.uuid)===dev)part=p}else part=findPart(s,dev);
    if(!part){e+=`mount: ${mp}: special device ${dev} does not exist.\n`;return}
    const dn=get(s,mp);if(!dn||dn.t!=='d'){e+=`mount: ${mp}: mount point does not exist.\n`;return}
    if(!part.fs){e+=`mount: ${mp}: wrong fs type, bad option, bad superblock on ${dev}, missing codepage or helper program, or other error.\n`;return}
    if(fs!=='auto'&&fs!==part.fs){e+=`mount: ${mp}: wrong fs type, bad option, bad superblock on ${dev}, missing codepage or helper program, or other error.\n       (The disk holds ${part.fs} but fstab says ${fs}.)\n`;return}
    part.mp=mp;s.mounts[mp]={dev:dev.startsWith('/dev/')?dev:'/dev/'+Object.entries(s.disks).flatMap(([dk,d])=>Object.entries(d.parts)).find(([pk,p])=>p===part)[0],fs:part.fs};if(a[0]==='-av')o+=`${mp}  : successfully mounted\n`});
  s.mountA=!e;return {o,e,c:e?32:0}};
/* filesystems get a UUID so fstab can use UUID= */
const _mk=C['mkfs.ext4'];C['mkfs.ext4']=(s,a,i,r)=>{const res=_mk(s,a,i,r);const p=findPart(s,a[0]||'');if(p&&p.fs&&!p.uuid)p.uuid=(Math.random().toString(16).slice(2,10)+'-'+Math.random().toString(16).slice(2,6));return res};
C.blkid=(s,a)=>{let o='';for(const d of Object.values(s.disks))for(const [k,p] of Object.entries(d.parts))if(p.fs&&(!a[0]||a[0]==='/dev/'+k))o+=`/dev/${k}: ${p.uuid?`UUID="${p.uuid}" `:''}TYPE="${p.fs}"\n`;return {o}};
C.findmnt=(s,a)=>{let o='TARGET      SOURCE      FSTYPE\n';for(const [k,v] of Object.entries(s.mounts))if(!a[0]||a[0]===k)o+=`${k.padEnd(11)} ${v.dev.padEnd(11)} ${v.fs}\n`;return {o}};

/* custom systemd units: daemon-reload reads /etc/systemd/system/*.service */
const _sc=C.systemctl;C.systemctl=(s,a,i,r)=>{if(a[0]==='daemon-reload'&&r){const d=get(s,'/etc/systemd/system');if(d&&d.t==='d')for(const [fn,n] of Object.entries(d.ch)){const m=fn.match(/^(.+)\.service$/);if(!m||n.t!=='f')continue;
    const nm=m[1],c=n.c||'',desc=(c.match(/^Description=(.*)$/m)||[])[1]||nm,exe=((c.match(/^ExecStart=(\S+)/m)||[])[1]||'');
    const v=s.svc[nm]=s.svc[nm]||{state:'inactive',enabled:false,log:[]};v.desc=desc;v.unit=c;v.custom=true;
    v.check=x=>{if(!exe)return `${nm}.service: Service has no ExecStart= setting. Refusing.`;if(!/^\[Install\]/m.test(c)&&v.wantEnable)return null;const e=get(x,exe);if(!e)return `${nm}.service: Failed to locate executable ${exe}: No such file or directory`;if(!(e.m&0o111))return `${nm}.service: Failed at step EXEC spawning ${exe}: Permission denied`;return null}}
    s.reloaded=true;return {}}
  if((a[0]==='enable'||a[0]==='start'||a[0]==='restart')&&a[1]){const nm=a[a.length-1].replace(/\.service$/,'');const f=get(s,`/etc/systemd/system/${nm}.service`);
    if(f&&(!s.svc[nm]||s.svc[nm].unit!==f.c))return ERR(`Warning: The unit file for ${nm}.service changed on disk. Run 'systemctl daemon-reload' to reload units.`+(s.svc[nm]?'':`\nFailed to ${a[0]} ${nm}.service: Unit ${nm}.service not found.`))}
  return _sc(s,a,i,r)};
})();
