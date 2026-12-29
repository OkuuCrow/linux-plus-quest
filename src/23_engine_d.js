C['ssh-keygen']=(s,a,i,r)=>{const p=parseArgs(a,['-t','-f','-N','-C']);const ty=p.val['-t']||'rsa';if(!['rsa','ed25519','ecdsa'].includes(ty))return ERR(`unknown key type ${ty}`);
  const f=abs(s,p.val['-f']||'~/.ssh/id_'+ty);const d=f.slice(0,f.lastIndexOf('/'));const u=r?'root':s.user;
  if(!get(s,d)){mk(s,d,null);const dn=get(s,d);dn.m=0o700;dn.o=u;dn.g=u}
  if(get(s,f))return ERR(`${f} already exists. (The lab will not overwrite keys.)`);
  w(s,f,`-----BEGIN OPENSSH PRIVATE KEY-----\n(lab key)\n-----END OPENSSH PRIVATE KEY-----\n`,0o600,u);w(s,f+'.pub',`ssh-${ty} AAAAC3lab ${u}@${s.host}\n`,0o644,u);
  return {o:`Generating public/private ${ty} key pair.\nYour identification has been saved in ${f}\nYour public key has been saved in ${f}.pub\n`}};
C.ssh=(s,a)=>{const p=parseArgs(a,['-i','-p']);const h=p.pos[0];if(!h)return ERR('usage: ssh [-i identity_file] [user@]hostname');
  if(p.val['-i']){const k=get(s,abs(s,p.val['-i']));if(!k)return ERR(`Warning: Identity file ${p.val['-i']} not accessible: No such file or directory.`,255);
    if(k.m&0o077)return ERR(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@\n@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @\n@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@\nPermissions 0${(k.m&0o777).toString(8)} for '${p.val['-i']}' are too open.\nIt is required that your private key files are NOT accessible by others.\nThis private key will be ignored.\n${h}: Permission denied (publickey).`,255)}
  s.sshOk=(s.sshOk||0)+1;return {o:`(lab) Connected to ${h} with your key. Type exit to leave. You are back on ${s.host} now.\n`}};
C['ssh-copy-id']=(s,a)=>{const h=a.filter(x=>!x.startsWith('-'))[0];if(!get(s,home(s)+'/.ssh'))return ERR('/usr/bin/ssh-copy-id: ERROR: No identities found. Run ssh-keygen first.');s.copied=h;return {o:`Number of key(s) added: 1\nNow try logging into the machine, with: "ssh ${h}"\n`}};
C.sshd=(s,a,i,r)=>{if(!a.includes('-t'))return ERR('sshd: in this lab use sshd -t to test the config');const x=needRoot(r,'sshd');if(x)return x;
  const n=get(s,'/etc/ssh/sshd_config');const bad=n.c.split('\n').find(l=>l.trim()&&!l.startsWith('#')&&!/^(Port|PermitRootLogin|PasswordAuthentication|PubkeyAuthentication|AllowUsers|MaxAuthTries|X11Forwarding|UsePAM)\s+\S+/.test(l.trim()));
  if(bad)return ERR(`/etc/ssh/sshd_config: Bad configuration option: ${bad.trim().split(/\s+/)[0]}\n/etc/ssh/sshd_config: terminating, 1 bad configuration options`,255);
  const v=n.c.match(/^\s*PermitRootLogin\s+(\S+)/m);if(v&&!['yes','no','prohibit-password'].includes(v[1]))return ERR(`/etc/ssh/sshd_config: unsupported option "${v[1]}".`,255);return {}};
C['firewall-cmd']=(s,a,i,r)=>{const F=s.fw;const perm=a.includes('--permanent');const Z=perm?F.perm:F.rt;let changed=false;
  if(a.includes('--state'))return {o:'running\n'};
  for(const x of a){let m;
    if(x==='--list-all')return {o:`public (active)\n  target: default\n  interfaces: eth0\n  services: ${Z.svc.join(' ')}\n  ports: ${Z.ports.join(' ')}\n`};
    if(x==='--list-services')return {o:Z.svc.join(' ')+'\n'};if(x==='--list-ports')return {o:Z.ports.join(' ')+'\n'};
    if(x==='--get-services')return {o:'dhcpv6-client dns http https mysql nfs ntp postgresql samba smtp ssh\n'};
    if(x==='--reload'){const q=needRoot(r,'firewall-cmd');if(q)return q;F.rt=JSON.parse(JSON.stringify(F.perm));return {o:'success\n'}}
    if((m=x.match(/^--(add|remove)-(service|port)=(.+)$/))){const q=needRoot(r,'firewall-cmd');if(q)return q;const list=m[2]==='service'?Z.svc:Z.ports;
      if(m[2]==='service'&&!['dhcpv6-client','dns','http','https','mysql','nfs','ntp','postgresql','samba','smtp','ssh'].includes(m[3]))return ERR(`Error: INVALID_SERVICE: '${m[3]}' not among existing services`,101);
      if(m[2]==='port'&&!/^\d+\/(tcp|udp)$/.test(m[3]))return ERR(`Error: INVALID_PORT: ${m[3]}. Use a form like 8080/tcp`,102);
      if(m[1]==='add'){if(!list.includes(m[3]))list.push(m[3])}else{const k=list.indexOf(m[3]);if(k>=0)list.splice(k,1)}changed=true}}
  if(changed)return {o:'success\n'};return ERR('usage: firewall-cmd --list-all | --add-service=NAME [--permanent] | --add-port=N/tcp | --reload')};
C.getenforce=s=>({o:s.se+'\n'});
C.sestatus=s=>({o:`SELinux status:                 enabled\nCurrent mode:                   ${s.se.toLowerCase()}\nMode from config file:          enforcing\nLoaded policy name:             targeted\n`});
C.setenforce=(s,a,i,r)=>{const x=needRoot(r,'setenforce');if(x)return x;const v=a[0];if(v==='0'||/^permissive$/i.test(v))s.se='Permissive';else if(v==='1'||/^enforcing$/i.test(v))s.se='Enforcing';else return ERR('usage: setenforce [ Enforcing | Permissive | 1 | 0 ]');return {}};
C.restorecon=(s,a,i,r)=>{const x=needRoot(r,'restorecon');if(x)return x;const p=parseArgs(a);let o='';
  for(const f of p.pos){const pa=abs(s,f),n=get(s,pa);if(!n)return ERR(`restorecon: lstat(${f}) failed: No such file or directory`);
    (function walk(m,path,top){if(m.ctx&&m.ctx!==defCtx(path)){if(p.f.has('v'))o+=`Relabeled ${path} from unconfined_u:object_r:${m.ctx}:s0 to unconfined_u:object_r:${defCtx(path)}:s0\n`}delete m.ctx;
      if(m.t==='d'&&(p.f.has('R')||p.f.has('r')))for(const k in m.ch)walk(m.ch[k],norm(path+'/'+k))})(n,pa)}return {o}};
C.chcon=(s,a,i,r)=>{const x=needRoot(r,'chcon');if(x)return x;const p=parseArgs(a,['-t']);const t=p.val['-t'];if(!t)return ERR('chcon: in this lab use chcon -t TYPE FILE');
  for(const f of p.pos){const n=get(s,abs(s,f));if(!n)return ERR(`chcon: cannot access '${f}': No such file or directory`);n.ctx=t}return {}};
C.ausearch=s=>s.avc.length?{o:s.avc.map(x=>`----\ntype=AVC msg=audit(1797530000.123:${400+s.avc.indexOf(x)}): avc:  denied  { read } for  pid=2100 comm="httpd" name="${x.name}" scontext=system_u:system_r:httpd_t:s0 tcontext=unconfined_u:object_r:${x.ctx}:s0 tclass=file permissive=0`).join('\n')+'\n'}:{o:'<no matches>\n',c:1};
C.curl=(s,a)=>{const head=a.some(x=>/^-\w*I/.test(x));const url=a.filter(x=>!x.startsWith('-'))[0];if(!url)return ERR('curl: try \'curl http://localhost/\'',2);
  const m=url.match(/^(?:https?:\/\/)?([^/:]+)(?::(\d+))?(\/.*)?$/);if(!m)return ERR('curl: (3) URL rejected: Bad hostname',3);const [,host,port,path]=m;
  const local=['localhost','127.0.0.1'].includes(host),me=[s.host,'192.168.1.50'].includes(host);if(!local&&!me)return ERR(`curl: (6) Could not resolve host: ${host} (this lab only knows localhost and ${s.host})`,6);
  const web=Object.entries(s.svc).find(([k,v])=>v.port===(+port||80));if(!web||web[1].state!=='active')return ERR(`curl: (7) Failed to connect to ${host} port ${port||80}: Connection refused`,7);
  if(me&&!s.fw.rt.svc.includes('http')&&!s.fw.rt.ports.includes((port||80)+'/tcp'))return ERR(`curl: (7) Failed to connect to ${host} port ${port||80}: No route to host (the firewall blocked it)`,7);
  const fp=norm('/var/www/html'+((path&&path!=='/')?path:'/index.html'));const n=get(s,fp);
  const res=(code,txt,body)=>({o:`HTTP/1.1 ${code} ${txt}\nServer: ${web[0]}\n\n`+(head?'':body)});
  if(!n)return res(404,'Not Found','<h1>Not Found</h1>\n');
  if(!(n.m&4))return res(403,'Forbidden','<h1>Forbidden</h1>\n');
  const c=ctxOf(s,n,fp);if(s.se==='Enforcing'&&c!=='httpd_sys_content_t'){s.avc.push({name:fp.split('/').pop(),ctx:c});return res(403,'Forbidden','<h1>Forbidden</h1>\n')}
  return res(200,'OK',n.c)};
function findPart(s,dev){const d=(dev||'').replace(/^\/dev\/mapper\//,'').replace(/^\/dev\//,'');for(const v of Object.values(s.disks)){if(v.parts[d])return v.parts[d];
  const k=Object.keys(v.parts).find(x=>x.replace('/','-')===d);if(k)return v.parts[k]}return null}
const gb=x=>{const m=String(x).match(/^([\d.]+)\s*([KMGT])?i?B?$/i);if(!m)return parseFloat(x);const n=+m[1],u=(m[2]||'G').toUpperCase();return u==='M'?n/1024:u==='K'?n/1048576:u==='T'?n*1024:n};
const fmtG=g=>g>=1||g===0?(Math.round(g*100)/100)+'G':Math.round(g*1024)+'M';
C.pvcreate=(s,a,i,r)=>{const x=needRoot(r,'pvcreate');if(x)return x;let o='';for(const dv of a){const d=dv.replace('/dev/','');const D=s.disks[d];
  if(!D)return ERR(`  Cannot use ${dv}: device not found`,5);if(Object.values(D.parts).some(p=>p.fs||p.mp))return ERR(`  Cannot use ${dv}: device is partitioned or in use`,5);
  s.lvm.pv[dv]={size:D.size,vg:null};D.pv=true;o+=`  Physical volume "${dv}" successfully created.\n`}return {o}};
C.vgcreate=(s,a,i,r)=>{const x=needRoot(r,'vgcreate');if(x)return x;const [vg,...pvs]=a;if(!vg||!pvs.length)return ERR('  Usage: vgcreate VGNAME PV...');
  for(const p of pvs){if(!s.lvm.pv[p])return ERR(`  No device found for ${p}. Did you run pvcreate first?`,5);if(s.lvm.pv[p].vg)return ERR(`  ${p} is already in volume group ${s.lvm.pv[p].vg}`,5)}
  s.lvm.vg[vg]={pvs,size:pvs.reduce((t,p)=>t+gb(s.lvm.pv[p].size),0),used:0};pvs.forEach(p=>s.lvm.pv[p].vg=vg);s.disks['lvm-'+vg]={size:'-',parts:{}};return {o:`  Volume group "${vg}" successfully created\n`}};
C.vgextend=(s,a,i,r)=>{const x=needRoot(r,'vgextend');if(x)return x;const [vg,...pvs]=a;const V=s.lvm.vg[vg];if(!V)return ERR(`  Volume group "${vg}" not found`,5);
  for(const p of pvs){if(!s.lvm.pv[p])return ERR(`  No device found for ${p}. Run pvcreate first.`,5);s.lvm.pv[p].vg=vg;V.pvs.push(p);V.size+=gb(s.lvm.pv[p].size)}return {o:`  Volume group "${vg}" successfully extended\n`}};
C.lvcreate=(s,a,i,r)=>{const x=needRoot(r,'lvcreate');if(x)return x;const p=parseArgs(a,['-L','-n']);const vg=p.pos[0],V=s.lvm.vg[vg];if(!V)return ERR(`  Volume group "${vg}" not found`,5);
  const L=p.val['-L'],n=p.val['-n'];if(!L||!n)return ERR('  Usage: lvcreate -L SIZE -n NAME VGNAME   (example: lvcreate -L 5G -n lvweb vgdata)');const g=gb(L);
  if(g+V.used>V.size)return ERR(`  Volume group "${vg}" has insufficient free space (${fmtG(V.size-V.used)} free, ${fmtG(g)} needed).`,5);V.used+=g;
  s.disks['lvm-'+vg].parts[vg+'/'+n]={size:fmtG(g),fs:null,mp:null};mk(s,'/dev/'+vg,null);w(s,'/dev/'+vg+'/'+n,'');return {o:`  Logical volume "${n}" created.\n`}};
C.lvextend=(s,a,i,r)=>{const x=needRoot(r,'lvextend');if(x)return x;const p=parseArgs(a,['-L']);const dev=p.pos[0];const pt=findPart(s,dev);if(!pt)return ERR(`  Failed to find logical volume "${dev}"`,5);
  const vg=dev.replace(/^\/dev\//,'').split('/')[0];const V=s.lvm.vg[vg];const L=p.val['-L']||'';const add=L.startsWith('+')?gb(L.slice(1)):gb(L)-gb(pt.size);
  if(add<=0)return ERR('  New size is not larger than the current size.',5);if(V.used+add>V.size)return ERR(`  Insufficient free space in volume group "${vg}".`,5);V.used+=add;pt.size=fmtG(gb(pt.size)+add);
  let o=`  Size of logical volume ${dev} changed to ${pt.size}.\n`;if(p.f.has('r')&&pt.fs){pt.fsz=pt.size;o+=`resize2fs: The filesystem on ${dev} is now ${pt.size} long.\n`}else if(pt.fs)o+='  (The filesystem inside is still the old size. Grow it too.)\n';return {o}};
C.resize2fs=(s,a,i,r)=>{const x=needRoot(r,'resize2fs');if(x)return x;const pt=findPart(s,a[0]);if(!pt||!pt.fs)return ERR(`resize2fs: No such file or directory while trying to open ${a[0]}`);pt.fsz=pt.size;return {o:`The filesystem on ${a[0]} is now ${pt.size} long.\n`}};
C.xfs_growfs=C.resize2fs;
C.pvs=(s,a,i,r)=>{const x=needRoot(r,'pvs');if(x)return x;return {o:'  PV         VG     PSize\n'+Object.entries(s.lvm.pv).map(([k,v])=>`  ${k.padEnd(10)} ${(v.vg||'').padEnd(6)} ${v.size}`).join('\n')+'\n'}};
C.vgs=(s,a,i,r)=>{const x=needRoot(r,'vgs');if(x)return x;return {o:'  VG      #PV VSize VFree\n'+Object.entries(s.lvm.vg).map(([k,v])=>`  ${k.padEnd(7)} ${String(v.pvs.length).padStart(3)} ${fmtG(v.size).padStart(5)} ${fmtG(v.size-v.used).padStart(5)}`).join('\n')+'\n'}};
C.lvs=(s,a,i,r)=>{const x=needRoot(r,'lvs');if(x)return x;let o='  LV      VG      LSize\n';for(const vg in s.lvm.vg)for(const k in s.disks['lvm-'+vg].parts)o+=`  ${k.split('/')[1].padEnd(7)} ${vg.padEnd(7)} ${s.disks['lvm-'+vg].parts[k].size}\n`;return {o}};
