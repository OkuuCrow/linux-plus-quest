/* ==== 8.0: Debian vs RHEL mode (the lab page toggle, the differences table) ==== */
const DISTRO_DIFF=[
 ['Install a package','dnf install -y PKG','apt install -y PKG (after apt update)'],
 ['Refresh package lists','(automatic; dnf makecache)','apt update'],
 ['Install updates','dnf upgrade','apt upgrade'],
 ['Undo an update','dnf history undo N','no built-in undo: snapshot first'],
 ['Which package owns a file','rpm -qf FILE','dpkg -S FILE'],
 ['Is it installed','rpm -q PKG','dpkg -l PKG'],
 ['Package files','.rpm','.deb'],
 ['Firewall','firewalld: firewall-cmd --permanent --add-service=http; --reload','ufw: ufw allow 80/tcp; ufw enable'],
 ['Mandatory access control','SELinux: getenforce, semanage, setsebool, restorecon','AppArmor: aa-status, aa-enforce, aa-complain'],
 ['Admin group','wheel','sudo'],
 ['Web server','httpd, /etc/httpd/, /var/www/html','apache2, /etc/apache2/, /var/www/html'],
 ['SSH service name','sshd','ssh'],
 ['New services after install','stay off: systemctl enable --now','start and are enabled at once'],
 ['Network config','NetworkManager (nmcli), keyfiles','ifupdown /etc/network/interfaces, or NetworkManager / netplan on Ubuntu'],
 ['Repos','/etc/yum.repos.d/*.repo','/etc/apt/sources.list.d/*.sources'],
 ['Release file','/etc/redhat-release, /etc/os-release','/etc/debian_version, /etc/os-release'],
 ['Default filesystem','XFS','ext4']];
startLab=function(id){const def=LABS.find(l=>l.id===id);const mk2=d=>({def:d,sys:newSys(d.setup),out:'',cur:0,hints:0,used:false,h:[],hi:0,fin:false});
  if(!def)return null;if(!def.fam)return mk2(def);return mk2(famDef(def,P.set.labFam==='debian'?'debian':'rhel'))};
function diffTable(rows){return `<div class="dtwrap"><table class="dtable"><thead><tr><th>Task</th><th>Rocky / RHEL / Fedora</th><th>Debian / Ubuntu</th></tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r[0])}</th><td><code>${esc(r[1])}</code></td><td><code>${esc(r[2])}</code></td></tr>`).join('')}</tbody></table></div>`}
const _vLabs8=vLabs;vLabs=function(){let h=_vLabs8();const L=V.lab;
  if(L&&L.def.fam){const f=L.def.playedAs;const rel=DISTRO_DIFF.filter(r=>(L.def.diff||[]).includes(r[0]));
    const bar=`<div class="card famcard rise"><div class="row between"><span><b>Play this lab as:</b></span><span class="row" role="radiogroup" aria-label="Distribution">${[['rhel','Rocky Linux (RHEL family)'],['debian','Debian (Debian family)']].map(([k,n])=>`<button class="btn small ${f===k?'':'alt'}" role="radio" aria-checked="${f===k}" data-act="px-fam" data-f="${k}">${n}</button>`).join('')}</span></div>
<details class="dsec"><summary>How the two families differ</summary>${diffTable(DISTRO_DIFF)}</details></div>`;
    h=h.replace(/(<h1 class="rise" style="--i:1">[\s\S]*?<\/h1>)/,'$1'+bar)}
  else if(!L){for(const l of LABS.filter(x=>x.fam))h=h.replace(`data-act="open-lab" data-id="${l.id}">`,m=>m+'<span class="pill famp">Rocky or Debian</span>')}
  return h};
function vDistros(){return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Debian vs RHEL</span></div><h1 class="rise">Debian vs RHEL</h1>
${say(7,'The exam expects both families. The ideas are the same; the tool names and a few defaults differ. Six dungeons can be played either way: look for "Rocky or Debian" in the dungeon list.','idle')}
<div class="card rise">${diffTable(DISTRO_DIFF)}</div><div class="card rise"><h2 style="margin-top:0">Play a lab both ways</h2><div class="row">${LABS.filter(x=>x.fam).map(l=>`<button class="btn alt small" data-act="open-lab" data-id="${l.id}">${esc(l.t)}</button>`).join('')}</div></div>`}
const _sixAct8d=sixAct;sixAct=function(a,d,b){if(a==='px-fam'){P.set.labFam=d.f;save();if(V.lab){const g=(V.lab.gen||0)+1;V.lab=startLab(V.lab.def.id);V.lab.gen=g}render();return}return _sixAct8d(a,d,b)};
const _vLib8=vLibrary;vLibrary=function(){const h=_vLib8(),i=h.lastIndexOf('</div>');return h.slice(0,i)+`<button class="card libcard rise" style="--i:12" data-go="distros">${px('gear',26)}<b class="pix">Debian vs RHEL</b><span class="small">The same jobs in both families, side by side.</span></button>`+h.slice(i)};
