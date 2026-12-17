const ROOTONLY=(r,n)=>r?null:ERR(`${n}: Permission denied. You are not root. Try: sudo ${n} ...`);
const gid=(s,g)=>s.groups[g].gid;
C.id=(s,a,i,r)=>{const u=a[0]||(r?'root':s.user);const U=s.users[u];if(!U)return ERR(`id: '${u}': no such user`);
  const pg=U.pg||u;const gs=ugroups(s,u);return {o:`uid=${U.uid}(${u}) gid=${gid(s,pg)}(${pg}) groups=`+[pg,...gs.filter(g=>g!==pg)].map(g=>`${gid(s,g)}(${g})`).join(',')+'\n'}};
C.groups=(s,a,i,r)=>{const u=a[0]||s.user;if(!s.users[u])return ERR(`groups: '${u}': no such user`);return {o:u+' : '+ugroups(s,u).join(' ')+'\n'}};
C.groupadd=(s,a,i,r)=>{const x=ROOTONLY(r,'groupadd');if(x)return x;const n=a[a.length-1];if(!n)return ERR('Usage: groupadd [options] GROUP');
  if(s.groups[n])return ERR(`groupadd: group '${n}' already exists`);s.groups[n]={gid:s.nextGid++,m:[]};return {}};
C.useradd=(s,a,i,r)=>{const x=ROOTONLY(r,'useradd');if(x)return x;const p=parseArgs(a,['-G','-s','-g','-d']);const n=p.pos[0];if(!n)return ERR('Usage: useradd [options] LOGIN');
  if(s.users[n])return ERR(`useradd: user '${n}' already exists`);
  const extra=(p.val['-G']||'').split(',').filter(Boolean);for(const g of extra)if(!s.groups[g])return ERR(`useradd: group '${g}' does not exist`);
  const pg=p.val['-g'];if(pg&&!s.groups[pg])return ERR(`useradd: group '${pg}' does not exist`);
  const h='/home/'+n;s.users[n]={uid:s.nextUid++,home:h,pg:pg||n,shell:p.val['-s']||'/bin/sh'};if(!pg)s.groups[n]={gid:s.nextGid++,m:[]};
  extra.forEach(g=>s.groups[g].m.push(n));
  w(s,'/etc/passwd',get(s,'/etc/passwd').c+`${n}:x:${s.users[n].uid}:${gid(s,s.users[n].pg)}::${h}:${s.users[n].shell}\n`);
  if(p.f.has('m')){mk(s,h,null);setOwner(s,h,n,n)}return {}};
C.usermod=(s,a,i,r)=>{const x=ROOTONLY(r,'usermod');if(x)return x;a=a.flatMap(x=>x==='-aG'||x==='-Ga'?['-a','-G']:[x]);const p=parseArgs(a,['-G','-s']);const n=p.pos[0];if(!s.users[n])return ERR(`usermod: user '${n}' does not exist`);
  const gs=(p.val['-G']||'').split(',').filter(Boolean);for(const g of gs)if(!s.groups[g])return ERR(`usermod: group '${g}' does not exist`);
  if('-G' in p.val){if(!p.f.has('a'))for(const g in s.groups)s.groups[g].m=s.groups[g].m.filter(m=>m!==n);gs.forEach(g=>{if(!s.groups[g].m.includes(n))s.groups[g].m.push(n)})}
  if('-s' in p.val)s.users[n].shell=p.val['-s'];return {}};
C.passwd=(s,a,i,r)=>{const n=a[0]||s.user;if(n!==s.user&&!r)return ERR('passwd: You may not view or modify password information for '+n+'.');
  if(!s.users[n])return ERR(`passwd: user '${n}' does not exist`);return {o:'(lab pretends to set the password) passwd: password updated successfully\n'}};
C.history=s=>({o:s.hist.map((h,k)=>String(k+1).padStart(4)+'  '+h).join('\n')+'\n'});
function svcName(n){return n.replace(/\.service$/,'')}
C.systemctl=(s,a,i,r)=>{const p=parseArgs(a);const act=p.pos[0],nm=p.pos[1]&&svcName(p.pos[1]);
  if(!act)return ERR('Usage: systemctl status|start|stop|restart|enable|disable|is-active NAME');
  if(act==='daemon-reload'){return r?{}:ERR('Failed to reload daemon: Interactive authentication required.')}
  if(act==='list-units'){const bad=Object.entries(s.svc).filter(([k,v])=>v.state==='failed');return {o:bad.length?bad.map(([k])=>`● ${k}.service  loaded failed failed`).join('\n')+'\n':'0 loaded units listed.\n'}}
  if(!nm)return ERR('Too few arguments.');const v=s.svc[nm];
  if(!v)return ERR(`Unit ${nm}.service could not be found.`,act==='status'?4:5);
  const st=()=>v.state==='active'?'active (running)':v.state==='failed'?'failed (Result: exit-code)':'inactive (dead)';
  if(act==='is-active')return {o:(v.state==='active'?'active':v.state==='failed'?'failed':'inactive')+'\n',c:v.state==='active'?0:3};
  if(act==='is-enabled')return {o:(v.enabled?'enabled':'disabled')+'\n',c:v.enabled?0:1};
  if(act==='status'){let o=`${v.state==='active'?'●':v.state==='failed'?'×':'○'} ${nm}.service - ${v.desc}\n     Loaded: loaded (/usr/lib/systemd/system/${nm}.service; ${v.enabled?'enabled':'disabled'})\n     Active: ${st()}\n`;
    if(v.state==='failed'&&v.log.length)o+='\n'+v.log.slice(-2).map(l=>`Dec 17 12:01 lab01 ${nm}[999]: ${l}`).join('\n')+'\n';return {o,c:v.state==='active'?0:3}}
  if(!r)return ERR(`Failed to ${act} ${nm}.service: Interactive authentication required. Try: sudo systemctl ${act} ${nm}`);
  const start=()=>{const err=v.check?v.check(s):null;if(err){v.state='failed';v.log.push(err);return ERR(`Job for ${nm}.service failed because the control process exited with error code.\nSee "systemctl status ${nm}.service" and "journalctl -xeu ${nm}.service" for details.`)}
    v.state='active';v.log.push('Started '+v.desc+'.');return {}};
  if(act==='start')return v.state==='active'?{}:start();
  if(act==='restart'){v.state='inactive';return start()}
  if(act==='stop'){v.state='inactive';return {}}
  if(act==='enable'||act==='disable'){v.enabled=act==='enable';let res={o:`${act==='enable'?'Created symlink /etc/systemd/system/multi-user.target.wants/'+nm+'.service':'Removed /etc/systemd/system/multi-user.target.wants/'+nm+'.service'}\n`};
    if(p.f.has('now')||a.includes('--now')){const q=act==='enable'?start():(v.state='inactive',{});if(q.e)return {o:res.o,e:q.e,c:1}}return res}
  return ERR(`Unknown command verb '${act}'.`)};
C.journalctl=(s,a)=>{const p=parseArgs(a,['-u','-n']);const u=p.val['-u'];if(!u)return {o:'Dec 17 12:00 lab01 systemd[1]: Started Lab session.\n'};
  const v=s.svc[svcName(u)];if(!v)return {o:'-- No entries --\n'};return {o:v.log.length?v.log.map(l=>`Dec 17 12:01 lab01 ${svcName(u)}[999]: ${l}`).join('\n')+'\n':'-- No entries --\n'}};
C.ps=s=>{let o='USER   PID %CPU %MEM COMMAND\nroot     1  0.0  0.1 /usr/lib/systemd/systemd\nroot   412  0.0  0.2 /usr/sbin/sshd -D\n'+`student 1500  0.0  0.1 -bash\n`;
  for(const p of s.procs)o+=`${p.user.padEnd(7)}${String(p.pid).padStart(5)} ${p.cpu.padStart(4)}  0.5 ${p.cmd}\n`;return {o}};
C.kill=(s,a,i,r)=>{const p=parseArgs(a);const sig=a.find(x=>/^-\d+$/.test(x)||/^-(KILL|TERM|HUP)$/.test(x));const pids=a.filter(x=>/^\d+$/.test(x));
  if(!pids.length)return ERR('kill: usage: kill [-s sigspec | -n signum | -sigspec] pid');let e='';
  for(const x of pids){const k=s.procs.findIndex(q=>q.pid===+x);if(k<0){e+=`bash: kill: (${x}) - No such process\n`;continue}
    if(s.procs[k].user!==s.user&&!r){e+=`bash: kill: (${x}) - Operation not permitted\n`;continue}
    const q=s.procs[k];if(q.stubborn&&(!sig||sig==='-15'||sig==='-TERM')){e+=`(the process ignored the polite signal. Try a stronger one.)\n`;continue}s.procs.splice(k,1)}
  return {e,c:e?1:0}};
C.pgrep=(s,a)=>({o:s.procs.filter(q=>q.cmd.includes(a[0]||'')).map(q=>q.pid).join('\n')+'\n'});
C.ip=(s,a)=>{if(a[0]==='r'||a[0]==='route')return {o:'default via 192.168.1.1 dev eth0\n192.168.1.0/24 dev eth0 proto kernel src 192.168.1.50\n'};
  return {o:'1: lo: <LOOPBACK,UP> inet 127.0.0.1/8\n2: eth0: <BROADCAST,UP,LOWER_UP> inet 192.168.1.50/24 brd 192.168.1.255\n'}};
C.ping=(s,a)=>{const t=a.filter(x=>!x.startsWith('-')&&!/^\d+$/.test(x))[0];if(!t)return ERR('ping: usage error: Destination address required',2);
  const ips=['127.0.0.1','localhost','192.168.1.1','192.168.1.50','1.1.1.1','8.8.8.8'];let ip=t;
  if(!/^\d+\.\d+\.\d+\.\d+$/.test(t)&&t!=='localhost'){const rc=get(s,'/etc/resolv.conf').c;if(!/^nameserver\s+\S+/m.test(rc))return ERR(`ping: ${t}: Temporary failure in name resolution`,2);ip='93.184.216.34'}
  else if(!ips.includes(t))return {o:`PING ${t}\nFrom 192.168.1.50 icmp_seq=1 Destination Host Unreachable\n`,c:1};
  return {o:`PING ${t} (${ip}) 56 bytes\n64 bytes from ${ip}: icmp_seq=1 ttl=64 time=0.4 ms\n64 bytes from ${ip}: icmp_seq=2 ttl=64 time=0.4 ms\n--- 2 packets transmitted, 2 received, 0% packet loss ---\n`}};
C.ss=s=>{let o='Netid State  Local Address:Port  Process\ntcp   LISTEN 0.0.0.0:22          sshd\n';for(const[k,v]of Object.entries(s.svc))if(v.state==='active'&&v.port)o+=`tcp   LISTEN 0.0.0.0:${v.port}          ${k}\n`;return {o}};
C.lsblk=s=>{let o='NAME   SIZE FSTYPE MOUNTPOINT\n';for(const[d,v]of Object.entries(s.disks)){o+=`${d.padEnd(6)} ${v.size}\n`;for(const[pn,pv]of Object.entries(v.parts))o+=`└─${pn.padEnd(4)} ${pv.size.padStart(5)} ${(pv.fs||'').padEnd(6)} ${pv.mp||''}\n`}return {o}};
C.df=s=>{let o='Filesystem  Size Used Avail Use% Mounted on\n';for(const v of Object.values(s.disks))for(const[pn,pv]of Object.entries(v.parts))if(pv.mp)o+=`/dev/${pn.padEnd(5)} ${(pv.fsz||pv.size).padStart(5)} 0.1G  ${(pv.fsz||pv.size).padStart(5)}   1% ${pv.mp}\n`;return {o}};
C.free=()=>({o:'              total  used  free\nMem:          7.7Gi 2.1Gi 4.2Gi\nSwap:         2.0Gi    0B 2.0Gi\n'});
C['mkfs.ext4']=(s,a,i,r)=>{const x=ROOTONLY(r,'mkfs.ext4');if(x)return x;const d=(a[0]||'').replace('/dev/','');
  const fp=findPart(s,a[0]);if(fp){const pt=fp;if(pt.pv)return ERR('mkfs.ext4: '+a[0]+' is in use by LVM');if(pt.mp)return ERR('mkfs.ext4: '+a[0]+' is mounted; refusing to format it');pt.fs='ext4';pt.fsz=pt.size;return {o:`Creating filesystem on ${a[0]} ... done\n`}}
  return ERR(`mkfs.ext4: ${a[0]}: No such file or directory`)};
C.mount=(s,a,i,r)=>{if(!a.length){let o='';for(const[k,v]of Object.entries(s.mounts))o+=`${v.dev} on ${k} type ${v.fs}\n`;return {o}}
  const x=ROOTONLY(r,'mount');if(x)return x;const [dev,dir]=a;const part=findPart(s,dev);if(!part)return ERR(`mount: ${dev}: special device does not exist.`,32);
  const dn=get(s,abs(s,dir||''));if(!dn)return ERR(`mount: ${dir}: mount point does not exist.`,32);
  if(!part.fs)return ERR(`mount: ${dir}: wrong fs type, bad option, bad superblock on ${dev}. (It has no filesystem yet. Run mkfs first.)`,32);
  part.mp=abs(s,dir);s.mounts[part.mp]={dev,fs:part.fs};return {}};
C.umount=(s,a,i,r)=>{const x=ROOTONLY(r,'umount');if(x)return x;const t=abs(s,a[0]||'');
  for(const v of Object.values(s.disks))for(const pv of Object.values(v.parts))if(pv.mp===t){pv.mp=null;delete s.mounts[t];return {}};return ERR(`umount: ${a[0]}: not mounted.`,32)};
C.crontab=(s,a,i)=>{if(a[0]==='-l')return s.cron?{o:s.cron}:ERR('no crontab for '+s.user);if(a[0]==='-r'){s.cron='';return {}}
  if(a[0]==='-'){const t=(i||'');const bad=t.split('\n').filter(l=>l.trim()&&!l.startsWith('#')).find(l=>l.trim().split(/\s+/).length<6);if(bad)return ERR('crontab: bad line: '+bad);s.cron=t;return {o:'crontab: installed new crontab\n'}}
  return ERR('crontab: in this lab use: echo "30 2 * * 1 /path/to/job" | crontab -')};
C.help=()=>({o:'Handy commands in this lab:\npwd ls cd cat echo touch mkdir cp mv rm chmod chown head tail grep find wc sort uniq tee\nid groups useradd groupadd usermod sudo systemctl journalctl ps kill ip ping ss lsblk df free mount mkfs.ext4 crontab history\nUse | to pipe, > to save output to a file, >> to add to a file.\nTip: Up arrow repeats your last command.\n'});
