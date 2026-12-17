/* accounts and logins */
const U=(s,u)=>s.users[u];
C.getent=(s,a)=>{const [db,k]=a;if(db==='passwd'){const list=k?[k]:Object.keys(s.users);let o='';for(const u of list){const x=U(s,u);if(!x){if(k)return {c:2};continue}
    o+=`${u}:x:${x.uid}:${x.uid}::${x.home}:${x.shell||(x.uid===0||u==='student'?'/bin/bash':'/bin/sh')}\n`}return {o}}
  if(db==='group'){return {o:Object.entries(s.groups).filter(([g])=>!k||g===k).map(([g,v])=>`${g}:x:${v.gid}:${v.m.join(',')}`).join('\n')+'\n'}}
  if(db==='hosts')return k==='localhost'?{o:'127.0.0.1       localhost\n'}:{c:2};return ERR('getent: in this lab use passwd, group or hosts')};
const _pw=C.passwd;C.passwd=(s,a,i,r)=>{const p=parseArgs(a);const u=p.pos[0]||s.user,x=U(s,u);
  if(p.f.has('S')){if(!x)return ERR(`passwd: user '${u}' does not exist`);return {o:`${u} ${x.lock?'L':'P'} 2026-11-02 0 99999 7 -1 (${x.lock?'Password locked.':'Password set, SHA512 crypt.'})\n`}}
  if(p.f.has('l')||p.f.has('u')){if(!r)return ERR('passwd: Only root can do that.');if(!x)return ERR(`passwd: user '${u}' does not exist`);x.lock=p.f.has('l');return {o:p.f.has('l')?`Locking password for user ${u}.\npasswd: Success\n`:`Unlocking password for user ${u}.\npasswd: Success\n`}}
  return _pw(s,a,i,r)};
const _um=C.usermod;C.usermod=(s,a,i,r)=>{const L=a.includes('-L'),Un=a.includes('-U');const rest=a.filter(x=>x!=='-L'&&x!=='-U');const u=rest[rest.length-1];
  if((L||Un)&&!r)return ERR('usermod: Permission denied. Try: sudo usermod ...');if((L||Un)&&U(s,u))U(s,u).lock=L;return rest.length>1?_um(s,rest,i,r):(U(s,u)?{}:ERR(`usermod: user '${u}' does not exist`))};
C.chage=(s,a,i,r)=>{const p=parseArgs(a,['-E','-M','-m','-W','-d']);const u=p.pos[0],x=U(s,u);if(!x)return ERR(`chage: user '${u}' does not exist in /etc/passwd`);
  if(p.f.has('l'))return {o:`Last password change                                    : Nov 02, 2026\nPassword expires                                        : never\nPassword inactive                                       : never\nAccount expires                                         : ${x.exp?'Dec 01, 2026  (in the past)':'never'}\nMaximum number of days between password change          : ${x.maxd||99999}\n`};
  if(!r)return ERR('chage: Permission denied. Try with sudo.');if('-E' in p.val)x.exp=!(p.val['-E']==='-1'||p.val['-E']==='');if('-M' in p.val)x.maxd=+p.val['-M'];return {}};
C.faillock=(s,a,i,r)=>{const k=a.indexOf('--user');const u=k>=0?a[k+1]:null,x=u&&U(s,u);if(!x)return ERR('faillock: usage: faillock --user NAME [--reset]');
  if(a.includes('--reset')){if(!r)return ERR('faillock: Permission denied. Try with sudo.');x.fails=0;return {}}
  return {o:`${u}:\nWhen                Type  Source                                           Valid\n`+Array.from({length:x.fails||0},(_,j)=>`2026-12-17 08:0${j}:11 RHOST 192.168.1.77                                         V`).join('\n')+((x.fails||0)?'\n':'')}};
const _ssh=C.ssh;C.ssh=(s,a,i,r)=>{const tgt=a.filter(x=>!x.startsWith('-'))[0]||'';
  const m=tgt.match(/^([\w.-]+)@(localhost|127\.0\.0\.1|lab01)$/);if(m){const u=m[1],x=U(s,u);if(!x)return ERR(`${u}@${m[2]}: Permission denied (publickey,password).`,255);
    if(x.exp)return ERR('Your account has expired; please contact your system administrator.\nConnection closed by 127.0.0.1 port 22',255);
    if((x.fails||0)>=3)return ERR(`(lab) Login refused: the account is locked by pam_faillock after ${x.fails} failed attempts.\n${u}@${m[2]}: Permission denied (password).`,255);
    if(x.lock)return ERR(`${u}@${m[2]}: Permission denied (password).`,255);
    if(/nologin|false/.test(x.shell||''))return ERR('This account is currently not available.\nConnection to localhost closed.',1);
    s.loginOk=s.loginOk||{};s.loginOk[u]=1;return {o:`(lab) Password accepted. Welcome, ${u}! You are logged in. The lab returns you to ${s.user} now.\n`}}
  const cf=get(s,home(s)+'/.ssh/config');if(cf&&tgt&&!tgt.includes('@')&&!tgt.includes('.')){
    if(cf.m&0o022)return ERR(`Bad owner or permissions on ${home(s)}/.ssh/config`,255);
    const blocks=cf.c.split(/^\s*Host\s+/mi).slice(1);for(const b of blocks){const names=b.split('\n')[0].trim().split(/\s+/);if(!names.includes(tgt))continue;
      const g=k=>((b.match(new RegExp('^\\s*'+k+'\\s+(\\S+)','mi'))||[])[1]);const hn=g('HostName');if(!hn)return ERR(`ssh: Could not resolve hostname ${tgt}: the Host block has no HostName line`,255);
      s.sshAlias=s.sshAlias||{};s.sshAlias[tgt]=1;const pj=g('ProxyJump');return {o:`(lab) Read ~/.ssh/config: ${tgt} = ${g('User')||s.user}@${hn} port ${g('Port')||22}${pj?' via '+pj:''}\n(lab) Connected to ${tgt}. You are back on ${s.host} now.\n`}}}
  return _ssh(s,a,i,r)};
const _grep=C.grep;C.grep=(s,a,i,r)=>{a=a.flatMap(x=>/^-[a-zA-Z]{2,}$/.test(x)?[...x.slice(1)].map(c=>'-'+c):[x]).filter(x=>x!=='-E'&&x!=='-P');if(!a.includes('-o'))return _grep(s,a,i,r);
  const b=a.filter(x=>x!=='-o');const ci=b.includes('-i');const res=_grep(s,b,i,r);if(res.c)return res;const pat=b.filter(x=>!x.startsWith('-'))[0];let re;try{re=new RegExp(pat,ci?'gi':'g')}catch(e){return ERR('grep: bad pattern')}
  return {o:res.o.split('\n').filter(Boolean).map(l=>{const pre=l.match(/^[^:]*\//)&&l.includes(':')?'':'';return (l.match(re)||[]).join('\n')}).filter(Boolean).join('\n')+'\n',e:res.e,c:0}};
C.su=(s,a)=>ERR('su: in this lab, test a user login with: ssh USER@localhost');
if(typeof module!=='undefined')module.exports={newSys,runLine,get,lget,abs,mk,w,C};
