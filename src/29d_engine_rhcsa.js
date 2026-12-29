/* ==== 8.0: small engine additions for the RHCSA practice exam ====
   vgcreate -s (extent size), systemctl get-default / set-default / isolate. */
const _vgc8=C.vgcreate;C.vgcreate=(s,a,i,r)=>{const b=a.slice();let pe=null;const k=b.findIndex(x=>x==='-s'||x==='--physicalextentsize');if(k>=0){pe=b[k+1];b.splice(k,2)}
  const res=_vgc8(s,b,i,r);if(pe&&b[0]&&s.lvm.vg[b[0]])s.lvm.vg[b[0]].pe=pe.toUpperCase();return res};
const TARGETS=['multi-user.target','graphical.target','rescue.target','emergency.target','poweroff.target','reboot.target'];
const _sc8=C.systemctl;C.systemctl=(s,a,i,r)=>{const act=a[0];
  if(act==='get-default')return {o:(s.target||'graphical.target')+'\n'};
  if(act==='set-default'||act==='isolate'){const x=needRoot(r,'systemctl');if(x)return x;let t=a[1]||'';if(t&&!t.includes('.'))t+='.target';if(!TARGETS.includes(t))return ERR(`Failed to ${act==='isolate'?'start':'set default target'}: Unit ${t||'(none)'} not found.`);
    if(act==='isolate'){if(/poweroff|reboot|rescue|emergency/.test(t))return {o:`(In this lab, isolating ${t} is pretended. A real server would ${t.startsWith('rescue')||t.startsWith('emergency')?'drop to a root shell':'shut down'}.)\n`};s.nowTarget=t;return {}}
    const old=s.target||'graphical.target';s.target=t;return {o:`Removed "/etc/systemd/system/default.target".\nCreated symlink /etc/systemd/system/default.target → /usr/lib/systemd/system/${t}.\n`}}
  return _sc8(s,a,i,r)};
// chage -d 0 (must change the password at next login) and passwd -e
const _chg8=C.chage;C.chage=(s,a,i,r)=>{const k=a.indexOf('-d');let d=null;const b=a.slice();if(k>=0){d=b[k+1];b.splice(k,2)}const u=b.filter(x=>!x.startsWith('-')).pop();
  if(d!==null){if(!r)return ERR('chage: Permission denied. Try with sudo.');const x=U(s,u);if(!x)return ERR(`chage: user '${u}' does not exist in /etc/passwd`);x.lastd=d}
  return b.length>1||(b.length===1&&d===null)?_chg8(s,b,i,r):{}};
const _pw8=C.passwd;C.passwd=(s,a,i,r)=>{if(a[0]==='-e'&&a[1]){if(!r)return ERR('passwd: Only root can do that.');const x=U(s,a[1]);if(!x)return ERR(`passwd: user '${a[1]}' does not exist`);x.lastd='0';return {o:'Expiring password for user '+a[1]+'.\npasswd: Success\n'}}return _pw8?_pw8(s,a,i,r):ERR('passwd: not available')};
// swap on block devices (logical volumes): real devices do not get the file-permission warning, and swapon -a reads fstab
const rhDevPrep=(s,f)=>{const pa=f&&abs(s,f);if(!pa||!pa.startsWith('/dev/'))return null;const n=get(s,pa),pt=findPart(s,pa);if(!n)return null;const m=n.m;n.m=0o600;if(pt&&pt.size)n.sz=Math.round(gb(pt.size)*1073741824);return ()=>{n.m=m}};
const _mksw8=C.mkswap;C.mkswap=(s,a,i,r)=>{const back=rhDevPrep(s,a[0]);const res=_mksw8(s,a,i,r);if(back)back();return res};
const _swon8=C.swapon;C.swapon=(s,a,i,r)=>{if(a[0]==='-a'){const x=needRoot(r,'swapon');if(x)return x;let e='';for(const l of (get(s,'/etc/fstab')&&get(s,'/etc/fstab').c||'').split('\n')){const f=l.trim().split(/\s+/);if(l.trim().startsWith('#')||f[2]!=='swap')continue;
    let dev=f[0];if(/^UUID=/.test(dev)){const u=dev.slice(5);for(const D of Object.values(s.disks))for(const [k,p] of Object.entries(D.parts||{}))if(p.uuid===u)dev=k.includes('/')?'/dev/'+k:'/dev/'+k}
    s.swaps=s.swaps||[];if(s.swaps.some(x=>x.p===dev))continue;const back=rhDevPrep(s,dev);const res=_swon8(s,[dev],i,r);if(back)back();if(res.c)e+=res.e||''}return e?{o:'',e,c:1}:{}}
  const back=rhDevPrep(s,a.find(x=>!x.startsWith('-')));const res=_swon8(s,a,i,r);if(back)back();return res};
