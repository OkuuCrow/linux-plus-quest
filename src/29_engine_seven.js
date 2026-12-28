/* ==== 7.0 engine additions for the 12 new labs:
   sysctl, getsebool/setsebool, nice/renice, mkfs.xfs, visudo -c, chronyd/chronyc, gpasswd, logrotate, umask,
   at/atq/atrm, grubby and /proc/cmdline ==== */
(function(){
const _ns=newSys;newSys=function(spec){return _ns(s=>{
  s.sysctl={'net.ipv4.ip_forward':'0','vm.swappiness':'60','kernel.hostname':s.host,'net.ipv4.tcp_syncookies':'1','fs.file-max':'9223372036854775807'};
  s.bools={httpd_can_network_connect:false,httpd_can_sendmail:false,httpd_enable_homedirs:false,samba_enable_home_dirs:false,ftpd_full_access:false};
  s.umask=0o022;s.atq=[];s.atn=0;s.kargs='ro crashkernel=auto rhgb quiet';s.kargsNext=null;
  s.svc.chronyd={desc:'NTP client/server',state:'inactive',enabled:false,log:[]};
  mk(s,'/etc/sysctl.d',null);mk(s,'/etc/sudoers.d',null);mk(s,'/proc',null);w(s,'/proc/cmdline','BOOT_IMAGE=(hd0,gpt2)/vmlinuz-6.8.0-lab root=/dev/sda2 '+s.kargs+'\n',0o444);
  if(spec)spec(s)})};
const VAL=v=>String(v).trim();
/* sysctl */
C.sysctl=(s,a,i,r)=>{if(!a.length)return ERR('usage: sysctl [-w] NAME[=VALUE] | -a | -p FILE | --system');
  if(a[0]==='-a')return {o:Object.entries(s.sysctl).map(([k,v])=>`${k} = ${v}`).join('\n')+'\n'};
  const load=files=>{let o='';for(const f of files){const n=get(s,f);if(!n||n.t!=='f')continue;o+=`* Applying ${f} ...\n`;for(const ln of (n.c||'').split('\n')){const m=ln.match(/^\s*([\w.]+)\s*=\s*(\S+)\s*$/);if(m){s.sysctl[m[1]]=m[2];o+=`${m[1]} = ${m[2]}\n`}}}return o};
  if(a[0]==='--system'){const x=needRoot(r,'sysctl');if(x)return x;const d=get(s,'/etc/sysctl.d');const fs=d?Object.keys(d.ch).filter(f=>f.endsWith('.conf')).sort().map(f=>'/etc/sysctl.d/'+f):[];if(get(s,'/etc/sysctl.conf'))fs.push('/etc/sysctl.conf');return {o:load(fs)}}
  if(a[0]==='-p'){const x=needRoot(r,'sysctl');if(x)return x;const f=abs(s,a[1]||'/etc/sysctl.conf');if(!get(s,f))return ERR(`sysctl: cannot open "${f}": No such file or directory`);return {o:load([f])}}
  const set=a[0]==='-w';const items=set?a.slice(1):a;let o='';
  for(const it of items){const m=it.match(/^([\w.]+)=(.*)$/);if(m){if(!set&&false)continue;const x=needRoot(r,'sysctl');if(x)return ERR(`sysctl: permission denied on key "${m[1]}" (try sudo)`);if(!(m[1] in s.sysctl))return ERR(`sysctl: cannot stat /proc/sys/${m[1].replace(/\./g,'/')}: No such file or directory`);s.sysctl[m[1]]=VAL(m[2]);o+=`${m[1]} = ${VAL(m[2])}\n`}
    else{if(!(it in s.sysctl))return ERR(`sysctl: cannot stat /proc/sys/${it.replace(/\./g,'/')}: No such file or directory`);o+=`${it} = ${s.sysctl[it]}\n`}}return {o}};
/* SELinux booleans */
C.getsebool=(s,a)=>{if(a[0]==='-a')return {o:Object.entries(s.bools).map(([k,v])=>`${k} --> ${v?'on':'off'}`).join('\n')+'\n'};const b=a[0];if(!(b in s.bools))return ERR(`Error getting active value for ${b}`);return {o:`${b} --> ${s.bools[b]?'on':'off'}\n`}};
C.setsebool=(s,a,i,r)=>{const x=needRoot(r,'setsebool');if(x)return x;const P=a.includes('-P');const rest=a.filter(q=>q!=='-P');const [b,v]=rest;if(!(b in s.bools))return ERR(`Could not change active booleans: Invalid boolean`);
  const on=/^(on|1|true)$/i.test(v||'');if(!/^(on|off|1|0|true|false)$/i.test(v||''))return ERR('usage: setsebool [ -NPV ] boolean value');s.bools[b]=on;s.boolP=s.boolP||{};if(P)s.boolP[b]=on;return {}};
const _sem=C.semanage;C.semanage=(s,a,i,r)=>{if(a[0]==='boolean'&&a.includes('-l'))return {o:'SELinux boolean                State  Default Description\n\n'+Object.entries(s.bools).map(([k,v])=>`${k.padEnd(30)} (${v?'on ':'off'}  ,  ${s.boolP&&k in s.boolP?(s.boolP[k]?'on ':'off'):'off'})  ${k.replace(/_/g,' ')}`).join('\n')+'\n'};return _sem(s,a,i,r)};
/* nice and renice: background jobs with priorities */
C.nice=(s,a,i,r)=>{let n=10,k=0;if(a[0]==='-n'){n=+a[1];k=2}else if(/^-\d+$/.test(a[0]||'')){n=+a[0].slice(1);k=1}const cmd=a.slice(k).filter(x=>x!=='&');if(!cmd.length)return {o:'0\n'};
  if(n<0&&!r)return ERR('nice: cannot set niceness: Permission denied');const pid=3000+s.procs.length*7;s.procs.push({pid,cmd:cmd.join(' '),user:r?'root':s.user,cpu:'97.0',ni:n});return {o:`[1] ${pid}\n`}};
C.renice=(s,a,i,r)=>{const p=parseArgs(a,['-n','-p']);let n=p.val['-n'];let pids=p.pos.slice();if(n===undefined){n=pids.shift()}if(p.val['-p'])pids.unshift(p.val['-p']);n=+n;if(isNaN(n)||!pids.length)return ERR('usage: renice [-n] PRIORITY -p PID');let o='';
  for(const pd of pids){const q=s.procs.find(x=>String(x.pid)===String(pd));if(!q)return ERR(`renice: failed to get priority for ${pd} (process ID): No such process`);
    if(n<(q.ni||0)&&!r)return ERR(`renice: failed to set priority for ${pd} (process ID): Permission denied`);o+=`${pd} (process ID) old priority ${q.ni||0}, new priority ${n}\n`;q.ni=n}return {o}};
const _ps=C.ps;C.ps=(s,a,i,r)=>{const want=a.join(' ');if(/-o\b|-eo\b|o\s/.test(want)||/ni/.test(want)){let o='    PID  NI %CPU CMD\n      1   0  0.0 /usr/lib/systemd/systemd\n    412   0  0.0 /usr/sbin/sshd -D\n';for(const q of s.procs)o+=`${String(q.pid).padStart(7)} ${String(q.ni||0).padStart(3)} ${String(q.cpu||'0.0').padStart(4)} ${q.cmd}\n`;return {o}}return _ps(s,a,i,r)};
C.top=(s)=>{let o='top - 12:30:00 up 3 days,  load average: 1.02, 0.80, 0.41\n    PID USER      NI  %CPU COMMAND\n';for(const q of s.procs)o+=`${String(q.pid).padStart(7)} ${(q.user||'student').padEnd(9)} ${String(q.ni||0).padStart(3)} ${String(q.cpu||'0.0').padStart(5)} ${q.cmd.split(' ')[0]}\n`;return {o}};
/* mkfs.xfs */
C['mkfs.xfs']=(s,a,i,r)=>{const dev=a.filter(x=>!x.startsWith('-'))[0];const res=C['mkfs.ext4'](s,[dev],i,r);if(res.c)return {o:'',e:res.e.replace(/mkfs\.ext4/g,'mkfs.xfs'),c:res.c};const p=findPart(s,dev);if(p)p.fs='xfs';
  return {o:`meta-data=${dev}              isize=512    agcount=4, agsize=1310720 blks\ndata     =                       bsize=4096   blocks=5242880, imaxpct=25\nnaming   =version 2              bsize=4096   ascii-ci=0, ftype=1\nlog      =internal log           bsize=4096   blocks=16384, version=2\n`}};
/* sudoers check */
const sudoLine=l=>/^\s*(#.*)?$/.test(l)||/^\s*Defaults\b/.test(l)||/^\s*%?[\w.-]+\s+[\w.,-]+\s*=\s*(\([\w:, ]+\)\s*)?(NOPASSWD:\s*)?(ALL|\/\S+(\s+\S+)*)(\s*,\s*\/\S+(\s+\S+)*)*\s*$/.test(l)||/^\s*(Cmnd_Alias|User_Alias|Host_Alias)\s+[A-Z_]+\s*=/.test(l);
C.visudo=(s,a,i,r)=>{const c=a.includes('-c')||a.some(x=>/^-\w*c/.test(x));const fk=a.indexOf('-f');const f=fk>=0?a[fk+1]:a.filter(x=>!x.startsWith('-'))[0]||'/etc/sudoers';
  if(!c)return {o:'(in the lab, check a file with: sudo visudo -cf FILE)\n'};const x=needRoot(r,'visudo');if(x)return x;const n=get(s,abs(s,f));if(!n)return ERR(`visudo: unable to open ${f}: No such file or directory`);
  const lines=(n.c||'').split('\n');const bad=lines.findIndex(l=>!sudoLine(l));if(bad>=0)return ERR(`${f}:${bad+1}:${Math.max(1,lines[bad].length)}: syntax error\n${lines[bad]}`);
  if(((n.m||0)&0o022))return {o:`${f}: parsed OK\n`,e:`visudo: ${f}: bad permissions, should be mode 0440\n`,c:1};s.sudoOk=s.sudoOk||{};s.sudoOk[abs(s,f)]=true;return {o:`${f}: parsed OK\n`}};
/* time sync */
const _sc7=C.systemctl;C.systemctl=(s,a,i,r)=>{const res=_sc7(s,a,i,r);if(s.svc.chronyd)s.ntp=s.svc.chronyd.state==='active';return res};
C.chronyc=(s,a)=>{const sub=a[0]||'tracking';if(!s.svc.chronyd||s.svc.chronyd.state!=='active')return ERR('506 Cannot talk to daemon');
  if(sub==='sources')return {o:'MS Name/IP address         Stratum Poll Reach LastRx Last sample\n===============================================================================\n^* time1.lab.example.com         2   6   377    34    +12us[  +15us] +/- 1123us\n^- time2.lab.example.com         2   6   377    35   -210us[ -207us] +/- 2410us\n'};
  if(sub==='tracking')return {o:'Reference ID    : 0A000101 (time1.lab.example.com)\nStratum         : 3\nSystem time     : 0.000012 seconds fast of NTP time\nLeap status     : Normal\n'};
  if(sub==='makestep')return {o:'200 OK\n'};return ERR(`Unrecognized command "${sub}"`)};
/* gpasswd */
C.gpasswd=(s,a,i,r)=>{const g=a[a.length-1],G=s.groups[g];if(!G)return ERR(`gpasswd: group '${g}' does not exist in /etc/group`);G.admins=G.admins||[];
  const canAdmin=r||G.admins.includes(s.user);const k=a.findIndex(x=>/^-[adAM]$/.test(x));if(k<0)return ERR('Usage: gpasswd [-a USER | -d USER | -A ADMINS | -M MEMBERS] GROUP');const op=a[k],val=a[k+1];
  if(op==='-A'||op==='-M'){if(!r)return ERR('gpasswd: Permission denied.');const list=(val||'').split(',').filter(Boolean);for(const u of list)if(!s.users[u])return ERR(`gpasswd: user '${u}' does not exist`);if(op==='-A')G.admins=list;else G.m=list;return {}}
  if(!canAdmin)return ERR('gpasswd: Permission denied.');if(!s.users[val])return ERR(`gpasswd: user '${val}' does not exist`);
  if(op==='-a'){if(!G.m.includes(val))G.m.push(val);return {o:`Adding user ${val} to group ${g}\n`}}
  if(!G.m.includes(val))return ERR(`gpasswd: user '${val}' is not a member of '${g}'`);G.m=G.m.filter(u=>u!==val);return {o:`Removing user ${val} from group ${g}\n`}};
/* logrotate */
function lrParse(t){const blocks=[];const re=/([^{}]+?)\s*\{([^}]*)\}/g;let m;while((m=re.exec(t))){const files=m[1].trim().split(/\s+/),body=m[2];blocks.push({files,rot:+((body.match(/\brotate\s+(\d+)/)||[])[1]||0),comp:/\bcompress\b/.test(body),freq:(body.match(/\b(daily|weekly|monthly)\b/)||[])[1]||'weekly',body})}return blocks}
C.logrotate=(s,a,i,r)=>{const dry=a.includes('-d'),force=a.includes('-f');const f=a.filter(x=>!x.startsWith('-'))[0]||'/etc/logrotate.conf';const n=get(s,abs(s,f));if(!n)return ERR(`error: cannot stat ${f}: No such file or directory`);
  if(!dry){const x=needRoot(r,'logrotate');if(x)return x}const B=lrParse(n.c||'');if(!B.length)return ERR(`error: ${f}:1 lines must begin with a keyword or a filename (possibly in double quotes)`);let o='';
  for(const b of B){if(!b.rot)return ERR(`error: ${f}: missing "rotate" count for ${b.files[0]}`);for(const pat of b.files){const dir=pat.slice(0,pat.lastIndexOf('/')),re=new RegExp('^'+pat.slice(pat.lastIndexOf('/')+1).replace(/\./g,'\\.').replace(/\*/g,'.*')+'$');const d=get(s,dir);
      const hits=d&&d.ch?Object.keys(d.ch).filter(x=>re.test(x)&&!/\.\d+(\.gz)?$/.test(x)):[];o+=`considering log ${pat}\n`;
      for(const h of hits){const p=dir+'/'+h;const gz=b.comp&&!/\bdelaycompress\b/.test(b.body);o+=`  log needs rotating (${force?'forced':b.freq})\nrotating log ${p}, log->rotateCount is ${b.rot}\nrenaming ${p} to ${p}.1\n${gz?`compressing log with: /bin/gzip\n`:''}`;
        if(!dry){const node=get(s,p);put(s,p+'.1'+(gz?'.gz':''),JSON.parse(JSON.stringify(node)));node.c='';s.rotated=(s.rotated||0)+1}}}}
  if(dry){s.lrDry=(s.lrDry||0)+1;o+='(dry run: nothing was changed)\n'}return {o}};
/* umask: honoured by touch, mkdir and redirection-created files */
C.umask=(s,a)=>{if(!a.length)return {o:s.umask.toString(8).padStart(4,'0')+'\n'};if(a[0]==='-S'){const p=m=>['r','w','x'].filter((c,k)=>!(m&(4>>k))).join('');const u=s.umask;return {o:`u=${p(u>>6&7)},g=${p(u>>3&7)},o=${p(u&7)}\n`}}
  if(!/^[0-7]{3,4}$/.test(a[0]))return ERR(`bash: umask: ${a[0]}: octal number out of range`);s.umask=parseInt(a[0],8);return {}};
for(const k of ['touch','mkdir']){const f=C[k];C[k]=(s,a,i,r)=>{const before=new Set(a.filter(x=>!x.startsWith('-')).filter(x=>get(s,abs(s,x))).map(x=>abs(s,x)));const res=f(s,a,i,r);
  for(const x of a.filter(x=>!x.startsWith('-'))){const pa=abs(s,x);if(before.has(pa))continue;const n=get(s,pa);if(n)n.m=(n.t==='d'?0o777:0o666)&~s.umask}return res}}
/* at */
C.at=(s,a,i)=>{const when=a.filter(x=>!x.startsWith('-')).join(' ');if(!when)return ERR('Garbled time');if(!(i||'').trim())return ERR('at: no commands given (pipe them in: echo "cmd" | at TIME)');
  const id=++s.atn;s.atq.push({id,when,cmd:i.trim(),user:s.user});return {e:`warning: commands will be executed using /bin/sh\njob ${id} at ${/now|\+/.test(when)?'Thu Dec 17 12:35:00 2026':'Thu Dec 17 '+when+':00 2026'}\n`}};
C.atq=s=>({o:s.atq.map(j=>`${j.id}\tThu Dec 17 ${/^\d/.test(j.when)?j.when+':00':'12:35:00'} 2026 a ${j.user}`).join('\n')+(s.atq.length?'\n':'')});
C.atrm=(s,a)=>{for(const id of a){if(!s.atq.some(j=>String(j.id)===id))return ERR(`Cannot find jobid ${id}`);s.atq=s.atq.filter(j=>String(j.id)!==id)}return {}};
/* grubby and the kernel command line */
C.grubby=(s,a,i,r)=>{const g=a.find(x=>x.startsWith('--'))||'';
  if(g==='--default-kernel')return {o:'/boot/vmlinuz-6.8.0-lab\n'};
  if(g.startsWith('--info')){const ka=s.kargsNext||s.kargs;return {o:`index=0\nkernel="/boot/vmlinuz-6.8.0-lab"\nargs="${ka}"\nroot="/dev/sda2"\ninitrd="/boot/initramfs-6.8.0-lab.img"\ntitle="Lab Linux (6.8.0-lab)"\n`}}
  if(g.startsWith('--update-kernel')){const x=needRoot(r,'grubby');if(x)return x;let ka=(s.kargsNext||s.kargs).split(/\s+/);
    const val=(name)=>{const k=a.findIndex(q=>q.startsWith(name));if(k<0)return null;const q=a[k];return q.includes('=')?q.slice(q.indexOf('=')+1).replace(/^"|"$/g,''):a[k+1]};
    const add=val('--args'),rm=val('--remove-args');if(!add&&!rm)return ERR('grubby: use --args="..." or --remove-args="..."');
    if(rm)ka=ka.filter(x=>!rm.split(/\s+/).some(y=>x===y||x.split('=')[0]===y));if(add)for(const y of add.split(/\s+/)){ka=ka.filter(x=>x.split('=')[0]!==y.split('=')[0]);ka.push(y)}s.kargsNext=ka.join(' ');return {}}
  return ERR('grubby: use --default-kernel, --info=ALL or --update-kernel=ALL --args="..."')};
const _rb7=C.reboot;C.reboot=(s,a,i,r)=>{const res=_rb7(s,a,i,r);if(!res.c&&s.kargsNext){s.kargs=s.kargsNext;s.kargsNext=null;get(s,'/proc/cmdline').c='BOOT_IMAGE=(hd0,gpt2)/vmlinuz-6.8.0-lab root=/dev/sda2 '+s.kargs+'\n'}return res};
const _help=C.help;C.help=(s,a,i,r)=>{const h=_help(s,a,i,r);h.o+='Also here: sysctl getsebool setsebool nice renice top mkfs.xfs visudo chronyc gpasswd logrotate umask at atq atrm grubby\n';return h};
})();
