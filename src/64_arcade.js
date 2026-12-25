/* ==== Training Hall: five interactive drills, each hosted by a party member ==== */
const AR_GAMES=[
 {id:'spell',n:'Spellcraft',host:4,ico:'scroll',t:'Build the command from rune tiles.',long:'Octavia gives you a goal. Click the tiles in the right order to write the command, then cast it.'},
 {id:'rites',n:'Order of Rites',host:5,ico:'book',t:'Put the steps of a process in order.',long:'Vesper hands you shuffled steps, like the boot process or adding a disk. Place them in the order they really happen.'},
 {id:'forge',n:'Permission Forge',host:3,ico:'lock',t:'Flip permission bits to match.',long:'Bastion names a permission. Toggle read, write and execute for owner, group and others until it matches.'},
 {id:'match',n:'Rune Match',host:6,ico:'cards',t:'Find the matching pairs.',long:'Rook lays out face-down runes: ports and services, signals, key files and more. Flip two at a time to find pairs.'},
 {id:'draw',n:'Quick Draw',host:1,ico:'hourglass',t:'Type commands against the clock.',long:'Ore reads out a task. Type the command and press Enter. You have 60 seconds.'}];
/* ---------- Spellcraft puzzles: t = tiles in order, x = distractor tiles, alt = other accepted orders ---------- */
const SPELLS=[
 {g:'Find files bigger than 100 MB under /var',t:['find','/var','-size','+100M'],x:['-name','-100M','locate'],e:'+100M means "more than 100 MB"; -100M would mean less.',d:1},
 {g:'Owner: full rights. Group: read and execute. Others: nothing. File: deploy.sh',t:['chmod','750','deploy.sh'],x:['755','700','chown'],e:'7 = rwx, 5 = r-x, 0 = ---.',d:2},
 {g:'Make alice the owner and devs the group of report.txt',t:['chown','alice:devs','report.txt'],x:['chmod','chgrp','devs:alice'],e:'chown user:group file sets both at once.',d:2},
 {g:'Count the lines in access.log',t:['wc','-l','access.log'],x:['-w','-c','cat'],e:'-l counts lines, -w words, -c bytes.',d:4},
 {g:'Show the last 50 lines of app.log and keep following it',t:['tail','-n','50','-f','app.log'],x:['head','-c','less'],alt:['tail -f -n 50 app.log'],e:'-n sets the line count and -f follows new lines.',d:5},
 {g:'Search every file under /var/log for "error", ignoring case',t:['grep','-ri','error','/var/log'],x:['-v','find','-l'],alt:['grep -ir error /var/log'],e:'-r searches folders recursively, -i ignores case.',d:5},
 {g:'Start nginx now and at every boot',t:['systemctl','enable','--now','nginx'],x:['start','--boot','service'],alt:['systemctl enable nginx --now'],e:'enable --now does both in one command.',d:2},
 {g:'Show listening TCP ports with process names',t:['ss','-t','-l','-n','-p'],x:['-u','netstat','-a'],e:'-t TCP, -l listening, -n numeric, -p process. The flag order does not matter.',d:5},
 {g:'Pack the folder site into site.tar.gz',t:['tar','-czf','site.tar.gz','site'],x:['-xzf','zip','-tf'],e:'c = create, z = gzip, f = the archive file name that follows.',d:1},
 {g:'Unpack site.tar.gz',t:['tar','-xzf','site.tar.gz'],x:['-czf','gunzip','-C'],e:'x = extract.',d:1},
 {g:'Create user bob with a home folder',t:['useradd','-m','bob'],x:['-d','usermod','-G'],e:'-m makes /home/bob from /etc/skel.',d:2},
 {g:'Add bob to the wheel group without removing his other groups',t:['usermod','-aG','wheel','bob'],x:['-G','groupadd','-g'],e:'Without -a, -G replaces every supplementary group.',d:2},
 {g:'Show free space on every filesystem in readable units',t:['df','-h'],x:['du','-s','free'],e:'df reports filesystems; du reports folders.',d:1},
 {g:'Total size of /var/log',t:['du','-sh','/var/log'],x:['df','-a','ls'],e:'-s summarizes, -h makes it readable.',d:5},
 {g:'Force-kill process 4242',t:['kill','-9','4242'],x:['-15','killall','-HUP'],e:'9 is SIGKILL. Try 15 (SIGTERM) first when you can.',d:1},
 {g:'Copy your SSH key to server so you can log in without a password',t:['ssh-copy-id','admin@server'],x:['scp','ssh-keygen','-i'],e:'It appends your public key to ~/.ssh/authorized_keys on the server.',d:3},
 {g:'Open TCP port 443 in firewalld, permanently',t:['firewall-cmd','--permanent','--add-port=443/tcp'],x:['--add-service=443','--remove-port=443/tcp','--reload'],alt:['firewall-cmd --add-port=443/tcp --permanent'],e:'Then run firewall-cmd --reload to apply permanent rules now.',d:3},
 {g:'The five IP addresses that appear most in access.log (first column)',t:["awk '{print $1}' access.log",'|','sort','|','uniq -c','|','sort -rn','|','head -5'],x:['tail -5','uniq -d'],e:'uniq only counts neighbors, so sort first; then sort the counts from high to low.',d:4},
 {g:'Replace every "foo" with "bar" in app.conf, in place',t:['sed','-i',"'s/foo/bar/g'",'app.conf'],x:['-n','awk',"'s/bar/foo/g'"],e:'-i edits the file; g replaces every match on a line.',d:4},
 {g:'Edit your own crontab',t:['crontab','-e'],x:['-l','-r','cron'],e:'-l lists, -r removes everything (careful).',d:4},
 {g:'Mount /dev/sdb1 on /mnt/data',t:['mount','/dev/sdb1','/mnt/data'],x:['umount','mkfs','-a'],e:'Device first, then the mount point.',d:1},
 {g:'Create a 10 GB logical volume named data in volume group vg0',t:['lvcreate','-L','10G','-n','data','vg0'],x:['vgcreate','-l','pvcreate'],alt:['lvcreate -n data -L 10G vg0'],e:'-L sets the size, -n the name, then the volume group.',d:1},
 {g:'Show the sshd logs since today',t:['journalctl','-u','sshd','--since','today'],x:['-k','dmesg','-b'],alt:['journalctl --since today -u sshd'],e:'-u picks the unit; --since limits the time.',d:5},
 {g:'Let only the owner execute script.sh (add execute for the user)',t:['chmod','u+x','script.sh'],x:['a+x','777','o+x'],e:'u = user (owner), g = group, o = others, a = all.',d:2},
 {g:'Relabel /srv/web and everything in it with the default SELinux contexts',t:['restorecon','-Rv','/srv/web'],x:['chcon','setenforce','-t'],e:'restorecon applies the rules stored with semanage fcontext.',d:3},
 {g:'Install htop with dnf without being asked to confirm',t:['dnf','install','-y','htop'],x:['remove','apt','search'],alt:['dnf -y install htop'],e:'-y answers yes to the prompt.',d:7},
 {g:'Find which package provides /usr/bin/dig',t:['dnf','provides','/usr/bin/dig'],x:['search','info','rpm'],e:'provides (or whatprovides) maps a file to its package.',d:7},
 {g:'Mirror src/ to /dst/ on host backup, deleting extra files there',t:['rsync','-a','--delete','src/','backup:/dst/'],x:['scp','-n','src'],alt:['rsync --delete -a src/ backup:/dst/'],e:'The trailing slash copies the contents of src. Do a dry run with -n first.',d:6},
 {g:'Fetch JSON from an API quietly and pretty-print it',t:['curl','-s','https://api.example.com/items','|','jq','.'],x:['-I','grep','-r'],e:'-s hides the progress bar; jq . formats the JSON.',d:6},
 {g:'Print only the HTTP status code of example.com',t:['curl','-s','-o','/dev/null','-w','"%{http_code}"','https://example.com'],x:['-I','-L','wget'],e:'-o /dev/null throws the body away; -w prints the code.',d:6},
 {g:'Compress .log files in /var/log/app older than 7 days',t:['find','/var/log/app','-name','"*.log"','-mtime','+7','-exec','gzip','{}','+'],x:['-7','-delete','-size'],e:'+7 means more than 7 days old; {} + passes many files to one gzip.',d:6},
 {g:'Show errors from the boot before this one',t:['journalctl','-b','-1','-p','err'],x:['-f','-k','0'],alt:['journalctl -p err -b -1'],e:'-b -1 is the previous boot, -p err filters by priority.',d:6},
 {g:'Watch DNS traffic on eth0 without name lookups',t:['tcpdump','-i','eth0','-n','port','53'],x:['-w','80','ss'],alt:['tcpdump -n -i eth0 port 53'],e:'Filters like port 53 keep captures small.',d:6},
 {g:'Which process is using port 8080?',t:['lsof','-i',':8080'],x:['-p','strace','ps'],e:'-i filters network connections.',d:6},
 {g:'Create a Python virtual environment in .venv',t:['python3','-m','venv','.venv'],x:['pip','install','sudo'],e:'Keep project packages out of the system Python.',d:6},
 {g:'Generate a modern ed25519 SSH key',t:['ssh-keygen','-t','ed25519'],x:['rsa','ssh-add','-b'],e:'ed25519 keys are short, fast and strong.',d:3},
 {g:'Undo commit a1b2c3 on a shared branch without rewriting history',t:['git','revert','a1b2c3'],x:['reset','--hard','checkout'],e:'revert adds a new commit that cancels the old one.',d:6},
 {g:'Set the hostname permanently to web01',t:['hostnamectl','set-hostname','web01'],x:['hostname','echo','sethost'],e:'hostname alone changes it only until reboot.',d:1},
 {g:'Give eth0 the static address 10.0.0.5/24 with nmcli',t:['nmcli','con','mod','eth0','ipv4.addresses','10.0.0.5/24','ipv4.method','manual'],x:['dhcp','ip','add'],alt:['nmcli con mod eth0 ipv4.method manual ipv4.addresses 10.0.0.5/24'],e:'Then nmcli con up eth0 applies it.',d:7},
 {g:'Show every systemd timer and when it runs next',t:['systemctl','list-timers','--all'],x:['crontab','-l','list-units'],e:'Timers are the modern way to schedule jobs.',d:6}];
/* ---------- Order of Rites ---------- */
const RITES=[
 {n:'The boot process',s:['Firmware (UEFI or BIOS) runs its self-test','The bootloader (GRUB2) loads','The kernel starts with the initramfs','The real root filesystem is mounted','systemd starts as PID 1','The default target is reached and you can log in'],d:1},
 {n:'Add storage with LVM',s:['Find the new disk with lsblk','Make it a physical volume: pvcreate','Add it to a volume group: vgcreate or vgextend','Create a logical volume: lvcreate','Make a filesystem: mkfs.xfs','Mount it and add it to /etc/fstab'],d:1},
 {n:'Mount a new disk at boot',s:['Find the disk with lsblk','Create a partition with fdisk or parted','Make a filesystem with mkfs','Create the mount point with mkdir','Add the UUID line to /etc/fstab','Test with mount -a'],d:1},
 {n:'Switch SSH to keys only',s:['Create a key pair with ssh-keygen','Copy the public key with ssh-copy-id','Log in with the key to test it','Set PasswordAuthentication no in sshd_config','Reload sshd while keeping a session open'],d:3},
 {n:'The troubleshooting method',s:['Identify the problem','Establish a theory of probable cause','Test the theory','Make a plan of action','Implement the solution','Verify full system functionality','Document the findings'],d:5},
 {n:'Create a systemd service',s:['Write the unit file in /etc/systemd/system','Run systemctl daemon-reload','Run systemctl enable --now','Check systemctl status','Read the logs with journalctl -u'],d:2},
 {n:'Git feature branch',s:['Create a branch: git switch -c feature','Edit the files','Stage changes: git add','Commit: git commit','Push: git push -u origin feature','Open a pull request','Merge after review'],d:4},
 {n:'Build software from source',s:['Download the source tarball','Unpack it with tar -xzf','Run ./configure','Run make','Run sudo make install'],d:1},
 {n:'Security patch night',s:['Check advisories: dnf updateinfo','Take a backup or snapshot','Apply security updates','Check needs-restarting -r','Reboot','Verify the kernel and services'],d:7},
 {n:'Opening a web page',s:['DNS turns the name into an IP address','TCP handshake','TLS handshake','The browser sends the HTTP request','The server sends a response','The browser renders the page'],d:6},
 {n:'The TCP handshake',s:['Client sends SYN','Server replies SYN-ACK','Client sends ACK'],d:5},
 {n:'Incident response',s:['Preparation','Detection and analysis','Containment','Eradication','Recovery','Lessons learned'],d:3},
 {n:'Fix an SELinux denial',s:['Reproduce the problem','Find the denial: ausearch -m avc','Explain it: audit2why','Fix the label, port or boolean with semanage or setsebool','Relabel with restorecon','Test again'],d:3},
 {n:'A container\'s life',s:['Pull the image','Run the container','Check its logs','Stop the container','Remove the container'],d:4},
 {n:'Get a Let\'s Encrypt certificate',s:['Point the domain\'s DNS at the server','Open ports 80 and 443','Run certbot --nginx -d example.com','Test renewal with certbot renew --dry-run'],d:6},
 {n:'Load a kernel module at boot',s:['Read about it: modinfo','Load it now: modprobe','Check it: lsmod','Add it to /etc/modules-load.d/ for boot'],d:1}];
/* ---------- Rune Match decks ---------- */
const RUNES={
 ports:{n:'Ports',p:[['22','SSH'],['25','SMTP'],['53','DNS'],['80','HTTP'],['443','HTTPS'],['123','NTP'],['3306','MySQL'],['5432','PostgreSQL'],['389','LDAP'],['636','LDAPS'],['3389','RDP'],['9090','Cockpit'],['51820','WireGuard'],['21','FTP'],['143','IMAP'],['514','Syslog'],['161','SNMP']]},
 signals:{n:'Signals',p:[['1','SIGHUP'],['2','SIGINT'],['9','SIGKILL'],['15','SIGTERM'],['18','SIGCONT'],['19','SIGSTOP'],['20','SIGTSTP']]},
 files:{n:'Key files',p:[['/etc/passwd','User accounts'],['/etc/shadow','Password hashes'],['/etc/group','Groups'],['/etc/fstab','Mounts at boot'],['/etc/hosts','Static names'],['/etc/resolv.conf','DNS servers'],['/etc/sudoers','sudo rules'],['/etc/ssh/sshd_config','SSH server'],['/etc/os-release','Distro info'],['/proc/cpuinfo','CPU details'],['/etc/selinux/config','SELinux mode at boot'],['/var/log/secure','RHEL auth log']]},
 octal:{n:'Permissions',p:[['755','rwxr-xr-x'],['644','rw-r--r--'],['600','rw-------'],['700','rwx------'],['775','rwxrwxr-x'],['640','rw-r-----'],['777','rwxrwxrwx'],['444','r--r--r--']]},
 tools:{n:'Tools',p:[['lsblk','Block devices'],['ss','Sockets'],['free','Memory'],['uptime','Load average'],['dmesg','Kernel messages'],['getenforce','SELinux mode'],['ip r','Routes'],['last','Login history'],['w','Who is on'],['uname -r','Kernel version'],['nproc','CPU count'],['jq','JSON'],['rsync','Smart copy']]},
 targets:{n:'Targets',p:[['multi-user.target','Runlevel 3'],['graphical.target','Runlevel 5'],['rescue.target','Runlevel 1'],['poweroff.target','Runlevel 0'],['reboot.target','Runlevel 6'],['emergency.target','Bare root shell']]}};
/* ---------- Quick Draw prompts: r = accepted answers (regex) ---------- */
const DRAWS=[
 ['Print the current folder',/^pwd$/],['List all files, including hidden ones',/^ls\s+(-\w*[aA]\w*|--all|--almost-all)(\s.*)?$/],['Go to your home folder',/^cd(\s+~\/?)?$/],['Show who you are logged in as',/^(whoami|id\s+-un)$/],
 ['Show the kernel version',/^uname\s+-r$/],['Show free memory in readable units',/^free\s+-\w*h\w*$/],['Show disk space per filesystem, readable',/^df\s+-\w*h\w*$/],['Show running processes of every user',/^ps\s+(aux|-ef|-e\w*)$/],
 ['Make a folder named logs',/^mkdir\s+(-p\s+)?logs\/?$/],['Delete the empty folder old',/^(rmdir\s+old\/?|rm\s+-r\w*\s+old\/?)$/],['Show the first 10 lines of notes.txt',/^head(\s+-n\s*10|\s+-10)?\s+notes\.txt$/],['Follow syslog as it grows',/^tail\s+-f\s+\/var\/log\/(syslog|messages)$/],
 ['Count lines in data.csv',/^wc\s+-l\s+data\.csv$/],['Search config.txt for "port"',/^grep\s+(-\w+\s+)?["']?port["']?\s+config\.txt$/],['Make run.sh executable',/^chmod\s+(\+x|u\+x|a\+x|7[0-7][0-7])\s+run\.sh$/],['Show your IP addresses',/^ip\s+(a|addr|address)(\s+show)?$/],
 ['Show the routing table',/^(ip\s+(r|route)(\s+show)?|route\s+-n)$/],['Test if 8.8.8.8 answers, 4 packets',/^ping\s+-c\s*4\s+8\.8\.8\.8$/],['Show listening TCP ports',/^ss\s+-\w*(?=\w*t)(?=\w*l)\w*$/],['Restart the sshd service',/^(sudo\s+)?systemctl\s+restart\s+sshd(\.service)?$/],
 ['Check if nginx is running',/^(sudo\s+)?systemctl\s+(status|is-active)\s+nginx(\.service)?$/],['Show the current SELinux mode',/^(getenforce|sestatus)$/],['List block devices',/^lsblk(\s+-\w+)?$/],['Show the system uptime and load',/^(uptime|w)$/],
 ['Switch to the root user with a login shell',/^(su\s+-|sudo\s+-i|su\s+-\s+root|sudo\s+su\s+-)$/],['Show your command history',/^history$/],['Show the last 20 journal lines',/^journalctl\s+-n\s*20$/],['Show this boot\'s journal',/^journalctl\s+-b(\s+0)?$/],
 ['List loaded kernel modules',/^lsmod$/],['Show the current date and time',/^(date|timedatectl(\s+status)?)$/],['Print the PATH variable',/^echo\s+["']?\$PATH["']?$/],['Show the IP of a name with DNS: example.com',/^(dig|host|nslookup)\s+example\.com$/],
 ['Show all systemd timers',/^systemctl\s+list-timers(\s+--all)?$/],['Pretty-print data.json',/^(jq\s+\.?\s*data\.json|jq\s+\.\s+data\.json|cat\s+data\.json\s*\|\s*jq\s+\.?)$/],['Fetch only the headers of example.com',/^curl\s+(-\w*I\w*|--head)\s+(https?:\/\/)?example\.com\/?$/],['Show which package owns /bin/ls on RHEL',/^rpm\s+-qf\s+\/(usr\/)?bin\/ls$/],
 ['List the firewall rules of the default zone',/^(sudo\s+)?firewall-cmd\s+--list-all$/],['Show who is logged in right now',/^(who|w|users)$/],['Show the groups you are in',/^(groups|id(\s+-Gn)?)$/],['Show the last lines of the kernel ring buffer',/^(dmesg(\s*\|\s*tail(\s+-n?\s*\d+)?)?|dmesg\s+-T(\s*\|\s*tail)?|journalctl\s+-k)$/],
 ['Archive the folder docs into docs.tar.gz',/^tar\s+-?(czf|zcf|cvzf|czvf|zcvf)\s+docs\.tar\.gz\s+docs\/?$/],['Show the size of the folder photos',/^du\s+-\w*s\w*\s+photos\/?$/],['Find files named "*.conf" under /etc',/^find\s+\/etc\s+-i?name\s+["']\*\.conf["']$/],['Show the full path of the python3 command',/^(which|type|command\s+-v)\s+python3$/],
 ['Show the git status of this repo',/^git\s+status(\s+-s)?$/],['Show one-line git history',/^git\s+log\s+--oneline$/],['Generate an ed25519 SSH key',/^ssh-keygen\s+-t\s+ed25519$/],['Show your CPU count',/^(nproc|lscpu)$/],
 ['Load the module br_netfilter',/^(sudo\s+)?modprobe\s+br_netfilter$/],['Show the default systemd target',/^systemctl\s+get-default$/]];
/* ---------- shared helpers ---------- */
const arRnd=(a)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function arState(){P.arcade=P.arcade||{wins:0,best:{},solved:{},plays:0};return P.arcade}
function arWin(id,xp,bits,msg){const A=arState();A.wins++;A.plays++;const g=AR_GAMES.find(x=>x.id===id);addXP(xp,g.n);addBits(bits);emit('arcade',{d:g.host,id});if(A.wins===1)badge('train-1');if(A.wins>=25)badge('train-25');save();if(msg)toast(msg,'xp')}
function arHost(id){const g=AR_GAMES.find(x=>x.id===id);return g}
const normCmd=s=>{const toks=String(s).trim().replace(/\s+/g,' ').split(' ');const out=[];let run=[];const flush=()=>{if(run.length){out.push(run.sort().join(' '));run=[]}};
  for(const t of toks){if(/^-[a-zA-Z]+$/.test(t)&&t.length<=4){run.push(...t.slice(1).split('').map(c=>'-'+c))}else{flush();out.push(t)}}flush();return out.join(' ')};
/* ---------- hub ---------- */
function vArcade(){const A=arState();const R=V.ar;if(R&&R.g)return ({spell:vSpell,rites:vRites,forge:vForge,match:vMatch,draw:vDraw})[R.g]();
  const best=id=>{const b=A.best[id];return id==='spell'?`${Object.keys(A.solved).filter(k=>k.startsWith('s')).length} / ${SPELLS.length} solved`:id==='draw'?(b?`Best: ${b} in 60 s`:'No record yet'):id==='match'?(b?`Best: ${b} moves`:'No record yet'):(b?`Best: ${b}`:'No record yet')};
  return `<h1>Training Hall</h1>${say(4,`Welcome to the <b>Training Hall</b>. Every drill here takes a minute or two and teaches by doing. Wins give EXP, bits and friendship with the host, and they count toward your daily bounties.`,'happy')}
<div class="hall">${AR_GAMES.map((g,i)=>`<div class="station ${i===0?'big':''} rise" style="--i:${i+1};--rc:var(--r${g.host})"><div class="st-art">${chr(g.host,'happy',i===0?132:96)}</div>
<div class="st-body"><span class="tag">${CREW[g.host].name} hosts</span><h2>${px(g.ico,22)} ${g.n}</h2><p>${i===0?g.long:g.t}</p><p class="small muted">${best(g.id)}</p><button class="btn ${i===0?'gold':''}" data-act="ar-start" data-g="${g.id}">Begin drill</button></div></div>`).join('')}${sixHallStations()}</div>
<p class="small muted" style="margin-top:6px">Drills won: <b>${A.wins}</b>. Every drill also works with the keyboard.</p>`}
function arTop(id,extra=''){const g=arHost(id);return `<div class="row between arbar"><button class="btn alt small" data-act="ar-back">${px('back',16)} Training Hall</button><span class="tag">${g.n}</span>${extra}</div>`}
/* ---------- Spellcraft ---------- */
function spellNew(){const A=arState();const unsolved=SPELLS.map((s,i)=>i).filter(i=>!A.solved['s'+i]);const pool=unsolved.length?unsolved:SPELLS.map((s,i)=>i);
  const i=pool[Math.floor(Math.random()*pool.length)];const s=SPELLS[i];V.ar={g:'spell',i,tiles:arRnd([...s.t,...s.x].map((t,k)=>({t,k}))),pick:[],res:null,round:(V.ar&&V.ar.round||0)+1,streak:(V.ar&&V.ar.streak)||0}}
function vSpell(){const R=V.ar,s=SPELLS[R.i];const used=new Set(R.pick.map(p=>p.k));const line=R.pick.map(p=>p.t).join(' ');
  return `${arTop('spell',`<span class="pill">Streak ${R.streak}</span>`)}${say(4,R.res===null?`Your goal: <b>${esc(s.g)}</b>`:R.res?`Spell cast! ${esc(s.e)}`:`Not quite. The spell was <b>${esc(s.t.join(' '))}</b>. ${esc(s.e)}`,R.res===false?'think':'happy')}
<div class="spellbook rise"><div class="incant ${R.res===true?'ok':R.res===false?'bad':''}" aria-live="polite"><span class="ps1">$</span>${R.pick.length?R.pick.map((p,j)=>`<button class="rune on" data-act="ar-unpick" data-j="${j}" ${R.res!==null?'disabled':''}>${esc(p.t)}</button>`).join(''):'<span class="hint">click tiles below to write the command</span>'}</div>
<div class="tiles">${R.tiles.map(p=>`<button class="rune" data-act="ar-pick" data-k="${p.k}" ${used.has(p.k)||R.res!==null?'disabled':''}>${esc(p.t)}</button>`).join('')}</div>
<div class="row">${R.res===null?`<button class="btn gold" data-act="ar-cast" ${R.pick.length?'':'disabled'}>Cast spell</button><button class="btn alt" data-act="ar-clear">Clear</button><button class="btn alt" data-act="ar-skip">Skip</button>`:`<button class="btn gold" data-act="ar-next">Next spell</button>`}</div></div>`}
function spellCast(){const R=V.ar,s=SPELLS[R.i];const got=normCmd(R.pick.map(p=>p.t).join(' '));const ok=[s.t.join(' '),...(s.alt||[])].some(a=>normCmd(a)===got);R.res=ok;const A=arState();
  if(ok){R.streak++;const first=!A.solved['s'+R.i];A.solved['s'+R.i]=1;arWin('spell',first?15:5,first?10:4,R.streak>=3?`Spell streak x${R.streak}`:'');if(SPELLS.every((x,i)=>A.solved['s'+i]))badge('spell-all');beep(880,.08)}else{R.streak=0;save()}render()}
/* ---------- Order of Rites ---------- */
function ritesNew(){const prev=V.ar&&V.ar.i;let i;do{i=Math.floor(Math.random()*RITES.length)}while(RITES.length>1&&i===prev);const r=RITES[i];V.ar={g:'rites',i,pool:arRnd(r.s.map((t,k)=>({t,k}))),placed:[],res:null}}
function vRites(){const R=V.ar,r=RITES[R.i];const used=new Set(R.placed.map(p=>p.k));
  return `${arTop('rites')}${say(5,R.res===null?`Case file: <b>${esc(r.n)}</b>. Place the ${r.s.length} steps in the order they happen. Click a placed step to take it back.`:R.res===r.s.length?'Every step in its place. Case closed.':`${R.res} of ${r.s.length} steps were in the right place. The true order is shown below.`,R.res===null?'think':R.res===r.s.length?'happy':'think')}
<div class="rites rise"><ol class="ritelist">${r.s.map((_,j)=>{const p=R.placed[j];const right=R.res!==null&&p&&p.k===j;return `<li class="${R.res!==null?(right?'ok':'bad'):''}"><span class="n">${j+1}</span>${p?`<button class="rite on" data-act="ar-unplace" data-j="${j}" ${R.res!==null?'disabled':''}>${esc(p.t)}</button>`:'<span class="slot-empty">empty</span>'}${R.res!==null&&!right?`<span class="should">${esc(r.s[j])}</span>`:''}</li>`}).join('')}</ol>
<div class="ritepool">${R.pool.map(p=>`<button class="rite" data-act="ar-place" data-k="${p.k}" ${used.has(p.k)||R.res!==null?'disabled':''}>${esc(p.t)}</button>`).join('')}</div>
<div class="row">${R.res===null?`<button class="btn gold" data-act="ar-check" ${R.placed.length===r.s.length?'':'disabled'}>Check the order</button><button class="btn alt" data-act="ar-clear">Clear</button>`:`<button class="btn gold" data-act="ar-next">Next case</button><button class="btn alt" data-act="ar-retry">Try this one again</button>`}</div></div>`}
function ritesCheck(){const R=V.ar,r=RITES[R.i];R.res=R.placed.filter((p,j)=>p.k===j).length;const A=arState();
  if(R.res===r.s.length){A.solved['r'+R.i]=1;A.best.rites=Object.keys(A.solved).filter(k=>k[0]==='r').length+' / '+RITES.length+' cases';arWin('rites',20,12);beep(880,.08)}else save();render()}
/* ---------- Permission Forge ---------- */
const BITS=['ur','uw','ux','gr','gw','gx','or','ow','ox'];
const toOct=b=>[0,3,6].map(i=>(b[i]?4:0)+(b[i+1]?2:0)+(b[i+2]?1:0)).join('');
const toSym=b=>b.map((v,i)=>v?'rwx'[i%3]:'-').join('');
function forgeTask(){const picks=['755','644','600','700','750','640','775','664','711','444','540','751','660','701'];const o=picks[Math.floor(Math.random()*picks.length)];const bits=o.split('').flatMap(c=>{const n=+c;return [!!(n&4),!!(n&2),!!(n&1)]});
  const kind=['oct','sym','words','read','umask'][Math.floor(Math.random()*5)];
  if(kind==='umask'){const u=['022','027','077','002','007'][Math.floor(Math.random()*5)];const f=[6,6,6].map((v,i)=>(v&~+u[i])).join(''),dd=[7,7,7].map((v,i)=>(v&~+u[i])).join('');const dir=Math.random()<.5;return {kind,u,dir,ans:dir?dd:f}}
  return {kind,o,bits}}
const WHO=['owner','group','others'];
function wordsOf(b){return [0,3,6].map(i=>{const p=[b[i]&&'read',b[i+1]&&'write',b[i+2]&&'execute'].filter(Boolean);return `${WHO[i/3]}: ${p.length?p.join(', '):'nothing'}`}).join('. ')}
function forgeNew(){V.ar={g:'forge',n:0,score:0,task:forgeTask(),cur:Array(9).fill(false),typed:'',res:null}}
function vForge(){const R=V.ar,T=R.task;const goal=T.kind==='oct'?`Forge <b>${T.o}</b>.`:T.kind==='sym'?`Forge <b>${toSym(T.bits)}</b>.`:T.kind==='words'?`Forge this: <b>${wordsOf(T.bits)}</b>.`:T.kind==='read'?`What number is <b>${toSym(T.bits)}</b>? Type it.`:`The umask is <b>${T.u}</b>. What permissions does a new <b>${T.dir?'folder':'file'}</b> get? Type the number.`;
  const grid=T.kind==='read'||T.kind==='umask'?'':`<div class="forge"><div class="fhead"><span></span><span>read</span><span>write</span><span>execute</span><span>value</span></div>${[0,1,2].map(r=>`<div class="frow"><span class="who">${WHO[r]}</span>${[0,1,2].map(c=>{const i=r*3+c;return `<button class="bit ${R.cur[i]?'on':''}" data-act="ar-bit" data-i="${i}" aria-pressed="${R.cur[i]}" ${R.res!==null?'disabled':''}>${'rwx'[c]}</button>`}).join('')}<span class="val">${toOct(R.cur)[r]}</span></div>`).join('')}
<div class="readout"><span class="pix">${toSym(R.cur)}</span><b>${toOct(R.cur)}</b></div></div>`;
  const typed=T.kind==='read'||T.kind==='umask'?`<div class="row"><input class="txt" id="forgein" inputmode="numeric" maxlength="4" value="${esc(R.typed)}" aria-label="Your answer" ${R.res!==null?'disabled':''} placeholder="e.g. 644"></div>`:'';
  const right=T.kind==='read'?toOct(T.bits):T.kind==='umask'?T.ans:T.o;
  return `${arTop('forge',`<span class="pill">Round ${R.n+1} of 6 · Score ${R.score}</span>`)}${say(3,R.res===null?goal:R.res?`Forged true! ${T.kind==='umask'?`${T.dir?'Folders start from 777':'Files start from 666'} and the umask removes ${T.u}, leaving ${right}.`:`That is ${right} (${toSym(T.kind==='read'?T.bits:right.split('').flatMap(c=>[!!(c&4),!!(c&2),!!(c&1)]))}).`}`:`Not this time. The answer is <b>${right}</b>.${T.kind==='umask'?` ${T.dir?'Folders start from 777':'Files start from 666'}, minus ${T.u}.`:''}`,R.res===false?'think':'happy')}
<div class="forgewrap rise">${grid}${typed}<div class="row">${R.res===null?`<button class="btn gold" data-act="ar-forge">Strike the anvil</button>`:R.n<5?`<button class="btn gold" data-act="ar-fnext">Next piece</button>`:`<button class="btn gold" data-act="ar-ffinish">Finish</button>`}</div></div>`}
function forgeCheck(){const R=V.ar,T=R.task;let ok;if(T.kind==='read'||T.kind==='umask'){const v=(document.getElementById('forgein')||{}).value||'';R.typed=v;ok=v.trim().replace(/^0+(?=\d{3}$)/,'')===(T.kind==='read'?toOct(T.bits):T.ans)}else ok=toOct(R.cur)===T.o;
  R.res=ok;if(ok){R.score++;beep(880,.08)}render();if(!ok)return;}
/* ---------- Rune Match ---------- */
function matchNew(deck){const keys=Object.keys(RUNES);const dk=deck||V.ar&&V.ar.deck||keys[0];const pairs=arRnd(RUNES[dk].p).slice(0,6);
  const cards=arRnd(pairs.flatMap((p,i)=>[{i,t:p[0],side:0},{i,t:p[1],side:1}]));V.ar={g:'match',deck:dk,cards,open:[],done:[],moves:0,t0:Date.now(),lock:false,fin:false}}
function vMatch(){const R=V.ar;const D=RUNES[R.deck];
  return `${arTop('match',`<span class="pill">Moves ${R.moves}</span>`)}${say(6,R.fin?`All pairs found in <b>${R.moves}</b> moves. ${R.moves<=8?'Flawless memory.':R.moves<=12?'Sharp work.':'Practice makes it stick.'}`:`Deck: <b>${D.n}</b>. Flip two runes. If they belong together, they stay face up.`,R.fin?'happy':'idle')}
<div class="decks">${Object.entries(RUNES).map(([k,v])=>`<button class="btn small ${k===R.deck?'':'alt'}" data-act="ar-deck" data-k="${k}" aria-pressed="${k===R.deck}">${v.n}</button>`).join('')}</div>
<div class="runegrid rise">${R.cards.map((c,j)=>{const up=R.open.includes(j)||R.done.includes(c.i);return `<button class="runecard ${up?'up':''} ${R.done.includes(c.i)?'got':''} ${c.side?'b':'a'}" data-act="ar-flip" data-j="${j}" aria-label="${up?esc(c.t):'Face-down rune'}" ${R.done.includes(c.i)?'disabled':''}><span class="back">${px('gem',30)}</span><span class="face">${esc(c.t)}</span></button>`}).join('')}</div>
${R.fin?`<div class="row"><button class="btn gold" data-act="ar-again">Play again</button></div>`:''}`}
function matchFlip(j){const R=V.ar;if(R.lock||R.open.includes(j)||R.fin)return;R.open.push(j);if(R.open.length<2){render();return}
  R.moves++;const [a,b]=R.open.map(k=>R.cards[k]);
  if(a.i===b.i){R.done.push(a.i);R.open=[];beep(880,.06);if(R.done.length===6){R.fin=true;const A=arState();if(!A.best.match||R.moves<A.best.match)A.best.match=R.moves;arWin('match',R.moves<=8?30:R.moves<=12?22:15,R.moves<=8?18:12)}render()}
  else{R.lock=true;render();setTimeout(()=>{R.open=[];R.lock=false;if(V.ar===R)render()},motionOn()?900:600)}}
/* ---------- Quick Draw ---------- */
let QD=null;
function drawNew(){V.ar={g:'draw',state:'ready',score:0,miss:[],q:null,order:arRnd(DRAWS.map((d,i)=>i)),k:0,left:60,flash:''}}
function vDraw(){const R=V.ar;const best=arState().best.draw||0;
  if(R.state==='ready')return `${arTop('draw')}${say(1,`Sixty seconds on the clock. I call out a task, you type the command and press <b>Enter</b>. Stuck? Press <b>Tab</b> to pass. Your best so far: <b>${best}</b>.`,'happy')}<div class="row"><button class="btn gold" data-act="ar-dstart">Draw!</button></div>`;
  if(R.state==='run'){const d=DRAWS[R.order[R.k%R.order.length]];return `${arTop('draw',`<span class="pill" id="qdscore">Score ${R.score}</span>`)}<div class="quickdraw rise"><div class="qdhost">${chr(1,'think',88)}</div><div class="qdtimer"><i id="qdbar" style="width:${R.left/60*100}%"></i></div><div class="qdtask" id="qdtask">${esc(d[0])}</div>
<div class="tin qdin"><span>$</span><input id="qd" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the command"></div><p class="small muted" id="qdflash">${R.flash}</p><div class="row"><button class="btn alt small" data-act="ar-dpass">Pass (Tab)</button></div></div>`}
  return `${arTop('draw')}${say(1,`Time! You drew <b>${R.score}</b> correct command${R.score===1?'':'s'}.${R.score>=best&&R.score>0?' A new personal best!':''}`,'happy')}
<div class="card titled"><span class="wtitle">Answers you missed</span>${R.miss.length?`<ul class="misslist">${R.miss.slice(0,12).map(m=>`<li><b>${esc(DRAWS[m.i][0])}</b><br><code>${esc(drawHint(m.i))}</code>${m.typed?`<span class="small muted"> · you typed <code>${esc(m.typed)}</code></span>`:''}</li>`).join('')}</ul>`:'<p>None. Clean sweep.</p>'}</div><div class="row"><button class="btn gold" data-act="ar-dstart">Draw again</button></div>`}
const DRAW_HINT={0:'pwd',1:'ls -a',2:'cd ~',3:'whoami',4:'uname -r',5:'free -h',6:'df -h',7:'ps aux',8:'mkdir logs',9:'rmdir old',10:'head notes.txt',11:'tail -f /var/log/messages',12:'wc -l data.csv',13:'grep port config.txt',14:'chmod +x run.sh',15:'ip a',16:'ip r',17:'ping -c 4 8.8.8.8',18:'ss -tl',19:'systemctl restart sshd',20:'systemctl status nginx',21:'getenforce',22:'lsblk',23:'uptime',24:'su -',25:'history',26:'journalctl -n 20',27:'journalctl -b',28:'lsmod',29:'date',30:'echo $PATH',31:'dig example.com',32:'systemctl list-timers',33:'jq . data.json',34:'curl -I https://example.com',35:'rpm -qf /usr/bin/ls',36:'firewall-cmd --list-all',37:'who',38:'groups',39:'dmesg | tail',40:'tar -czf docs.tar.gz docs',41:'du -sh photos',42:'find /etc -name "*.conf"',43:'which python3',44:'git status',45:'git log --oneline',46:'ssh-keygen -t ed25519',47:'nproc',48:'modprobe br_netfilter',49:'systemctl get-default'};
const drawHint=i=>DRAW_HINT[i]||'';
function drawStart(){const R=V.ar;R.state='run';R.score=0;R.miss=[];R.k=0;R.left=60;R.flash='';R.order=arRnd(DRAWS.map((d,i)=>i));render();drawFocus();clearInterval(QD);const t0=Date.now();
  QD=setInterval(()=>{if(V.view!=='arcade'||!V.ar||V.ar!==R){clearInterval(QD);return}R.left=Math.max(0,60-(Date.now()-t0)/1000);const b=document.getElementById('qdbar');if(b)b.style.width=(R.left/60*100)+'%';
    if(R.left<=0){clearInterval(QD);R.state='done';const A=arState();const best=A.best.draw||0;if(R.score>best)A.best.draw=R.score;if(R.score>=5)arWin('draw',10+R.score*3,5+R.score*2);else{A.plays++;save()}render()}},200)}
function drawFocus(){const i=document.getElementById('qd');if(i)i.focus({preventScroll:true})}
function drawSubmit(pass){const R=V.ar;const i=document.getElementById('qd');const v=(i?i.value:'').trim().replace(/\s+/g,' ').replace(/^sudo /,'');const idx=R.order[R.k%R.order.length];const d=DRAWS[idx];
  if(!pass&&!v)return;const ok=!pass&&d[1].test(v);if(ok){R.score++;R.flash='Correct: '+v;beep(990,.05)}else{R.miss.push({i:idx,typed:pass?'':v});R.flash=pass?'Passed. One answer: '+drawHint(idx):'Missed. One answer: '+drawHint(idx)}
  R.k++;const nd=DRAWS[R.order[R.k%R.order.length]];const t=document.getElementById('qdtask');if(t)t.textContent=nd[0];const s=document.getElementById('qdscore');if(s)s.textContent='Score '+R.score;const f=document.getElementById('qdflash');if(f){f.textContent=R.flash;f.className='small '+(ok?'okflash':'muted')}
  if(i){i.value='';i.focus()}}
/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act^="ar-"]');if(!b)return;const a=b.dataset.act,d=b.dataset;const R=V.ar;
  switch(a){
  case 'ar-start':({spell:spellNew,rites:ritesNew,forge:forgeNew,match:()=>matchNew(),draw:drawNew})[d.g]();render();window.scrollTo(0,0);break;
  case 'ar-back':clearInterval(QD);V.ar=null;render();break;
  case 'ar-pick':{const t=R.tiles.find(x=>x.k===+d.k);if(t&&!R.pick.includes(t)){R.pick.push(t);render()}break}
  case 'ar-unpick':R.pick.splice(+d.j,1);render();break;
  case 'ar-clear':if(R.g==='spell')R.pick=[];else R.placed=[];render();break;
  case 'ar-cast':spellCast();break;
  case 'ar-skip':R.streak=0;spellNew();render();break;
  case 'ar-next':R.g==='spell'?spellNew():ritesNew();render();break;
  case 'ar-place':{const p=R.pool.find(x=>x.k===+d.k);if(p){R.placed.push(p);render()}break}
  case 'ar-unplace':R.placed.splice(+d.j,1);render();break;
  case 'ar-check':ritesCheck();break;
  case 'ar-retry':R.placed=[];R.res=null;R.pool=arRnd(R.pool);render();break;
  case 'ar-bit':R.cur[+d.i]=!R.cur[+d.i];render();break;
  case 'ar-forge':forgeCheck();break;
  case 'ar-fnext':R.n++;R.task=forgeTask();R.cur=Array(9).fill(false);R.typed='';R.res=null;render();setTimeout(()=>{const f=document.getElementById('forgein');f&&f.focus()},30);break;
  case 'ar-ffinish':{const A=arState();const b=A.best.forge;if(!b||R.score>parseInt(b))A.best.forge=R.score+' / 6';if(R.score>=4)arWin('forge',10+R.score*4,6+R.score*2,R.score===6?'Master smith!':'');else{A.plays++;save()}V.ar=null;render();break}
  case 'ar-deck':matchNew(d.k);render();break;
  case 'ar-flip':matchFlip(+d.j);break;
  case 'ar-again':matchNew();render();break;
  case 'ar-dstart':drawStart();break;
  case 'ar-dpass':drawSubmit(true);break}});
document.addEventListener('keydown',e=>{if(V.view!=='arcade'||!V.ar)return;const R=V.ar;
  if(R.g==='draw'&&R.state==='run'&&e.target.id==='qd'){if(e.key==='Enter'){e.preventDefault();drawSubmit(false)}else if(e.key==='Tab'){e.preventDefault();drawSubmit(true)}return}
  if(R.g==='forge'&&e.target.id==='forgein'&&e.key==='Enter'){e.preventDefault();R.res===null?forgeCheck():document.querySelector('[data-act=ar-fnext],[data-act=ar-ffinish]')?.click();return}
  if(e.key==='Enter'&&!/^(INPUT|TEXTAREA|BUTTON)$/.test(e.target.tagName)){const n=document.querySelector('[data-act=ar-next],[data-act=ar-cast]:not([disabled]),[data-act=ar-check]:not([disabled]),[data-act=ar-forge],[data-act=ar-fnext],[data-act=ar-again]');if(n){e.preventDefault();n.click()}}});

/* ---- Rook's riddle of the day: one good-to-know question on Camp, once per day ---- */
function riddleQ(){const pool=QS.filter(q=>q.d===6);return pool[dayNum(today())%pool.length]}
function riddleBox(){const q=riddleQ();if(!q)return '';const R=P.riddle&&P.riddle.date===today()?P.riddle:null;const done=!!R;
  return `<div class="card titled riddle rise" style="--i:4;--rc:var(--r6)"><span class="wtitle">Rook's riddle of the day</span><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:14px">${chr(6,done?(R.k===q.a?'happy':'think'):'idle',70)}<div style="flex:1"><p class="rq">${esc(q.q)}</p>
<div class="qcopts">${qcOrder(q).map(k=>`<button class="qco ${done&&k===q.a?'right':''} ${done&&k===R.k&&k!==q.a?'wrong':''}" data-act="riddle" data-k="${k}" ${done?'disabled':''}>${esc(q.o[k])}</button>`).join('')}</div>
${done?`<p class="small qce">${R.k===q.a?'Clever! +20 bits. ':'Not this time. '}${esc(q.e)} A new riddle arrives tomorrow.</p>`:'<p class="small muted qce">Answer once a day for 20 bits. It is from Tinker\'s Wilds, the good-to-know region.</p>'}</div></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=riddle]');if(!b)return;if(P.riddle&&P.riddle.date===today())return;const q=riddleQ();const k=+b.dataset.k;P.riddle={date:today(),k};
  if(k===q.a){addXP(10,'riddle');addBits(20,'riddle');emit('answer',{ok:1,d:6,combo:0,xp:10});beep(990,.06)}save();render()});
