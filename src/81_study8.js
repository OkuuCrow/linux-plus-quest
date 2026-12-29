/* ==== 8.0: study tools ====
   Final week mode, the command explainer, energy check-in, the study-with-me room, the welcome back plan
   and calendar export of the study plan. */
const DAY8=86400000;
const dnum=k=>Math.round(new Date(k+'T12:00:00')/DAY8);
function daysToExam(){const pl=S6().plan;if(!pl||!pl.date)return null;return dnum(pl.date)-dnum(dayKey())}

/* ---------- final week ---------- */
function finalWeekPlan(n){const R=examReady(),w=R.weak.map(x=>x.o);const S=S6(),taken=new Set((S.ex7hist||[]).map(h=>h.form));const form=['A','B','C'].find(f=>!taken.has(f))||'A';
  if(n<=0)return [{k:'note',t:'Exam day. Eat, drink water, bring your ID. Read every question twice and flag the slow ones.'}];
  if(n===1)return [{k:'review',t:'10 minutes of review only, nothing new',n:10},{k:'cheat',t:'Read one cheat sheet for your weakest domain'},{k:'note',t:'Check the test center address or the online check-in rules, and sleep early.'}];
  if(n===3)return [{k:'exam',t:`Sit Exam day form ${form}, with the time you will have on the day`,form},{k:'note',t:'Afterwards, study only the objectives it shows as weakest.'}];
  return [{k:'obj',t:`10 questions on ${w[0]?w[0]+' '+objName(w[0]):'your weakest objective'}`,o:w[0]},{k:'obj',t:`10 questions on ${w[1]?w[1]+' '+objName(w[1]):'your next weakest objective'}`,o:w[1]},{k:'drill',t:'5 Read the Signs drills'},{k:'review',t:'Clear your review deck',n:20}]}
function fwDone(){const S=S6();S.fw=S.fw||{};return S.fw[dayKey()]=S.fw[dayKey()]||[]}
function finalWeekCard(){const n=daysToExam();if(n===null||n<0||n>7)return '';const items=finalWeekPlan(n),done=fwDone();
  return `<div class="card titled fwcard rise" style="--rc:#7a1b1b"><span class="wtitle">Final week · ${n===0?'exam day':n===1?'1 day to go':n+' days to go'}</span>
<ol class="fwlist">${items.map((x,i)=>`<li class="${done.includes(i)?'done':''}"><span>${done.includes(i)?'✓ ':''}${esc(x.t)}</span>${x.k==='note'?'':`<button class="btn small ${done.includes(i)?'alt':''}" data-act="px-fw" data-i="${i}">${done.includes(i)?'Again':'Start'}</button>`}</li>`).join('')}</ol>
<p class="small muted" style="margin:0">The same small list every day until the exam, from your weakest objectives. Nothing new in the last two days.</p></div>`}

/* ---------- energy check-in ---------- */
const ENERGY={low:{n:'Low',p:'One card or one drill. That still counts.',acts:[['px-one','Just one card'],['px-drill','One Read the Signs drill',{d:'0'}]]},
  mid:{n:'Medium',p:'Five questions and your reviews.',acts:[['px-quick','Just 5 minutes'],['px-review','Review deck']]},
  high:{n:'High',p:'A lesson, a battle and a lab.',acts:[['go-learn','Next lesson'],['go-practice','A battle'],['go-labs','A dungeon']]}};
function energyCard(){const S=S6();S.energy=S.energy||{};const e=S.energy[dayKey()];
  if(!e)return `<div class="card titled encard rise"><span class="wtitle">How much energy today?</span><div class="row">${Object.entries(ENERGY).map(([k,v])=>`<button class="btn ${k==='mid'?'':'alt'}" data-act="px-energy" data-e="${k}">${v.n}</button>`).join('')}</div><p class="small muted" style="margin:6px 0 0">I'll suggest a session that fits. You can always do more or less.</p></div>`;
  const E=ENERGY[e];return `<div class="card titled encard rise"><span class="wtitle">Energy: ${E.n}</span><p style="margin-top:0">${esc(E.p)}</p><div class="row">${E.acts.map(([a,t,x])=>a.startsWith('go-')?`<button class="btn" data-go="${a.slice(3)}">${esc(t)}</button>`:`<button class="btn" data-act="${a}" ${x?Object.entries(x).map(([k,v])=>`data-${k}="${v}"`).join(' '):''}>${esc(t)}</button>`).join('')}<button class="btn alt small" data-act="px-energy" data-e="">Change</button></div></div>`}

/* ---------- welcome back ---------- */
function welcomeBackCard(){const last=P.streak&&P.streak.last;if(!last)return '';const gap=dnum(dayKey())-dnum(last);const S=S6();if(gap<4||S.wbHide===dayKey())return '';
  const due=srDue().length,cards=typeof dcCount==='function'?dcCount():0,R=examReady();const w=R.weak[0];
  return `<div class="card titled wbcard rise" style="--rc:#2f6b4f"><span class="wtitle">Welcome back</span><p style="margin-top:0">It has been ${gap} days. Nothing is lost. Here is a short way back in, about 15 minutes:</p>
<ol><li>${due?`Review ${Math.min(due,10)} of the ${due} questions that are due`:'Answer 5 quick questions to warm up'} <button class="btn small" data-act="${due?'px-wbk-rev':'px-quick'}">Start</button></li>
${w?`<li>Re-read the lesson for your weakest objective, ${esc(w.o)} ${esc(objName(w.o))} <button class="btn small" data-act="px-dpobj" data-id="${w.o}">Practise</button></li>`:''}
${cards?`<li>${Math.min(cards,10)} deep-dive cards <button class="btn small" data-go="deepcards">Start</button></li>`:''}</ol>
<button class="btn alt small" data-act="px-wbk-hide">Not today</button></div>`}
const _qc8=quickCard;quickCard=function(){return welcomeBackCard()+finalWeekCard()+energyCard()+_qc8()};

/* ---------- command explainer ---------- */
const EXPL={
 ls:{'-l':'long format: permissions, owner, size, date','-a':'include hidden files','-h':'human-readable sizes','-R':'go into subfolders','-t':'sort by time, newest first','-r':'reverse the order','-d':'show the folder itself, not its contents','-i':'show inode numbers','-Z':'show SELinux labels','-S':'sort by size'},
 grep:{'-i':'ignore case','-r':'search folders recursively','-R':'recursive, following links','-n':'show line numbers','-v':'invert: lines that do not match','-c':'count matching lines','-l':'list only file names','-E':'extended regular expressions','-o':'print only the matching part','-w':'match whole words','-F':'fixed strings, not patterns','-A':'lines after each match','-B':'lines before each match','-C':'lines around each match','-q':'quiet: only the exit code'},
 find:{'-name':'match file names (quote patterns)','-iname':'match names, ignoring case','-type':'f file, d directory, l link','-size':'size, e.g. +100M','-mtime':'changed N days ago (+7 = older than 7)','-user':'owned by a user','-perm':'permission bits, e.g. -4000 setuid','-exec':'run a command on each match ({} is the file)','-delete':'delete matches (put it last)','-maxdepth':'how deep to go','-xdev':'stay on this filesystem','-print0':'separate names with null bytes (for xargs -0)'},
 chmod:{'-R':'recursive','u+x':'add execute for the owner','g+w':'add write for the group','o-r':'remove read for others','755':'rwxr-xr-x','644':'rw-r--r--','600':'rw-------','2770':'setgid + rwxrwx---','u-s':'remove setuid','+t':'sticky bit'},
 chown:{'-R':'recursive'},ps:{'aux':'every process, BSD style','-ef':'every process, full format','-eo':'every process, choose columns','-u':'processes of a user','--sort':'sort, e.g. -%cpu'},
 tar:{'-c':'create an archive','-x':'extract','-t':'list contents','-v':'verbose','-f':'archive file name (next)','-z':'gzip','-j':'bzip2','-J':'xz','-C':'change to a folder first','--exclude':'leave out matching files'},
 ssh:{'-i':'identity (private key) file','-p':'port','-L':'local port forward','-R':'remote port forward','-D':'SOCKS proxy','-J':'jump through a host','-v':'verbose, for debugging','-N':'no remote command (just forward)'},
 systemctl:{'start':'start now','stop':'stop now','restart':'stop and start','reload':'re-read config without stopping','enable':'start at boot','disable':'do not start at boot','--now':'with enable/disable: also start/stop now','status':'state and recent log lines','is-active':'prints active/inactive','is-enabled':'prints enabled/disabled','mask':'make it impossible to start','daemon-reload':'re-read unit files after editing','list-units':'loaded units','--failed':'only failed units','list-timers':'timers and when they run'},
 journalctl:{'-u':'one unit','-b':'this boot (-b -1: previous)','-p':'priority, e.g. err','-f':'follow new lines','-k':'kernel messages','--since':'from a time','--until':'up to a time','-n':'last N lines','-o':'output format','-x':'add explanations','-e':'jump to the end'},
 ss:{'-t':'TCP','-u':'UDP','-l':'listening sockets','-n':'numbers, no name lookups','-p':'show the process','-a':'all sockets','-s':'summary'},
 ip:{'a':'addresses','addr':'addresses','r':'routes','route':'routes','link':'interfaces','neigh':'ARP/neighbour table','-br':'brief output','-4':'IPv4 only','-6':'IPv6 only'},
 df:{'-h':'human-readable sizes','-i':'inodes instead of blocks','-T':'show filesystem types','-P':'POSIX format (one line each)'},du:{'-s':'total only','-h':'human-readable','-x':'stay on one filesystem','--max-depth':'how deep to report','-a':'include files'},
 rsync:{'-a':'archive: keep permissions, times, links','-v':'verbose','-z':'compress in transit','-h':'human-readable','-n':'dry run','--delete':'remove files missing from the source','--progress':'show progress','-e':'remote shell, e.g. ssh -p 2222'},
 useradd:{'-m':'create the home folder','-s':'login shell','-G':'supplementary groups','-u':'user ID','-c':'comment (full name)','-d':'home folder path','-e':'expiry date'},usermod:{'-aG':'append to groups (keep the others)','-G':'set groups (removes others!)','-L':'lock the password','-U':'unlock','-s':'change shell','-e':'expiry date'},
 kill:{'-9':'SIGKILL: cannot be caught (last resort)','-15':'SIGTERM: ask nicely (default)','-HUP':'hang up: often reload config','-l':'list signal names'},
 sed:{'-i':'edit the file in place','-n':'print only what you ask for','-E':'extended regular expressions','-e':'add a script'},awk:{'-F':'field separator'},sort:{'-n':'numeric','-r':'reverse','-h':'human sizes (2K, 1G)','-k':'sort by a field','-u':'unique'},uniq:{'-c':'count repeats','-d':'only duplicated lines'},
 head:{'-n':'number of lines'},tail:{'-n':'number of lines','-f':'follow new lines'},wc:{'-l':'lines','-w':'words','-c':'bytes'},cut:{'-d':'delimiter','-f':'fields'},
 mount:{'-a':'mount everything in fstab','-o':'options, e.g. remount,rw','-t':'filesystem type'},umount:{'-l':'lazy: detach now, clean up later'},
 dnf:{'install':'install packages','remove':'remove packages','upgrade':'update packages','search':'search names and summaries','provides':'which package has a file','history':'past transactions','-y':'answer yes'},apt:{'update':'refresh package lists','install':'install packages','upgrade':'install updates','remove':'remove packages','search':'search','-y':'answer yes'},
 curl:{'-I':'headers only','-v':'verbose','-L':'follow redirects','-o':'save to a file','-s':'silent','-f':'fail on HTTP errors','-k':'ignore certificate errors (testing only)','-X':'HTTP method','-H':'add a header','-d':'send data'},
 'firewall-cmd':{'--permanent':'change saved config (needs --reload)','--reload':'load the saved config','--add-service':'allow a service','--add-port':'allow a port','--remove-service':'stop allowing a service','--list-all':'show the zone','--zone':'choose a zone','--get-active-zones':'which interfaces are in which zone'},
 xargs:{'-0':'items are separated by null bytes','-n':'items per command','-P':'run in parallel','-I':'placeholder for each item','-r':'do nothing if input is empty'},
 crontab:{'-e':'edit','-l':'list','-r':'remove all','-u':'another user'},chage:{'-l':'list the dates','-M':'maximum days','-m':'minimum days','-W':'warning days','-E':'account expiry date','-d':'last change date'},
 setfacl:{'-m':'modify an ACL entry','-x':'remove an entry','-b':'remove all entries','-R':'recursive','-d':'default ACL for new files'},semanage:{'fcontext':'file label rules','port':'port types','boolean':'booleans','-a':'add','-d':'delete','-l':'list','-t':'type'},
 lvextend:{'-L':'size, +10G adds','-l':'extents, e.g. +100%FREE','-r':'also resize the filesystem'},podman:{'run':'create and start a container','-d':'in the background','-p':'publish a port host:container','-v':'mount a volume','--name':'container name','-e':'environment variable','--rm':'remove when it stops','ps':'list containers','-a':'include stopped ones'},
 git:{'clone':'copy a repository','status':'what changed','add':'stage changes','commit':'record staged changes','-m':'commit message','push':'send commits','pull':'fetch and merge','log':'history','--oneline':'one line per commit','checkout':'switch branch or restore','-b':'create a branch','reset':'move HEAD','--hard':'also discard changes'}};
const EXPL_OPS={'|':'pipe: the output of the left command becomes the input of the right one','||':'run the right command only if the left one failed','&&':'run the right command only if the left one succeeded',';':'run the commands one after another','&':'run in the background','>':'send output to a file (replacing it)','>>':'append output to a file','<':'read input from a file','2>':'send errors to a file','2>&1':'send errors to the same place as normal output','&>':'send output and errors to a file','2>/dev/null':'throw error messages away','sudo':'run the following command as root'};
const EXPL_DESC={ls:'list files and folders',cd:'change directory',pwd:'print the current folder',cp:'copy files',mv:'move or rename files',rm:'remove files',mkdir:'make folders',rmdir:'remove empty folders',touch:'create an empty file or update its time',cat:'print files',less:'page through a file',head:'first lines of a file',tail:'last lines of a file',grep:'search text for a pattern',find:'search for files by name, type, size, owner or time',
 chmod:'change permissions',chown:'change owner (and group)',chgrp:'change group',ln:'make links',tar:'pack or unpack archives',gzip:'compress files',gunzip:'decompress .gz files',ps:'list processes',top:'live view of processes',kill:'send a signal to a process',pkill:'signal processes by name',ssh:'log in to another machine securely',scp:'copy files over SSH',rsync:'copy and sync files efficiently',
 systemctl:'control systemd services and units',journalctl:'read the systemd journal',ss:'show network sockets',ip:'show and change network settings',ping:'test whether a host answers',df:'free space per filesystem',du:'space used by files and folders',free:'memory use',mount:'attach a filesystem',umount:'detach a filesystem',useradd:'create a user',usermod:'change a user',userdel:'delete a user',groupadd:'create a group',passwd:'change a password',chage:'password ageing',
 sudo:'run as root',su:'switch user',sed:'edit text in a stream',awk:'process text by fields',sort:'sort lines',uniq:'remove or count repeated lines',wc:'count lines, words and bytes',cut:'cut fields out of lines',xargs:'turn input into command arguments',crontab:'edit scheduled jobs',dnf:'install and manage packages (Red Hat family)',apt:'install and manage packages (Debian family)',rpm:'query RPM packages',dpkg:'query .deb packages',
 curl:'transfer data from or to a URL',wget:'download files',echo:'print text',printf:'print formatted text',tee:'write to a file and the screen','firewall-cmd':'configure firewalld',nmcli:'configure NetworkManager',hostnamectl:'show or set the host name',setfacl:'set ACLs',getfacl:'show ACLs',semanage:'manage SELinux settings',restorecon:'reset SELinux labels',lvextend:'grow a logical volume',lvcreate:'create a logical volume',
 vgcreate:'create a volume group',pvcreate:'prepare a disk for LVM',mkfs:'make a filesystem',fdisk:'edit partitions',lsblk:'list block devices',blkid:'show filesystem UUIDs and types',podman:'run and manage containers',docker:'run and manage containers',git:'version control',vim:'edit files',vi:'edit files',nano:'edit files',man:'read the manual',chcon:'change an SELinux label for now',getenforce:'show the SELinux mode',renice:'change the priority of a running process',nice:'start a program with a priority',
};
const EXPL_VAL={find:['-name','-iname','-type','-size','-mtime','-mmin','-user','-group','-perm','-maxdepth','-mindepth','-newer','-path'],tar:['-f','-C','--exclude'],grep:['-A','-B','-C','-e','-f','-m'],useradd:['-s','-G','-u','-g','-c','-d','-e'],usermod:['-s','-G','-aG','-u','-g','-c','-d','-e','-l'],ssh:['-i','-p','-L','-R','-D','-J','-l','-o'],
 journalctl:['-u','-p','--since','--until','-n','-o','-b'],head:['-n','-c'],tail:['-n','-c'],cut:['-d','-f','-c'],awk:['-F','-v'],sort:['-k','-t'],kill:['-s'],chage:['-M','-m','-W','-E','-d','-I'],lvextend:['-L','-l'],lvcreate:['-L','-l','-n'],vgcreate:['-s'],ps:['-o','-u','-eo','-p','--sort'],xargs:['-n','-P','-I'],mount:['-o','-t'],curl:['-o','-X','-H','-d','-u'],crontab:['-u'],setfacl:['-m','-x'],semanage:['-t','-p'],rsync:['-e'],sed:['-e'],podman:['-p','-v','-e','--name']};
function explTok(s){const out=[];let cur='',q=null;for(let i=0;i<s.length;i++){const c=s[i];if(q){cur+=c;if(c===q)q=null;continue}if(c==='\\'&&i+1<s.length){cur+=c+s[i+1];i++;continue}if(c==='"'||c==="'"){q=c;cur+=c;continue}
  if(/\s/.test(c)){if(cur)out.push(cur);cur='';continue}const two=s.slice(i,i+2),four=s.slice(i,i+4);if(four==='2>&1'){if(cur)out.push(cur);cur='';out.push('2>&1');i+=3;continue}
  if(['&&','||','>>','2>','&>'].includes(two)){if(cur)out.push(cur);cur='';out.push(two);i++;continue}if('|;&<>'.includes(c)){if(cur)out.push(cur);cur='';out.push(c);continue}cur+=c}if(cur)out.push(cur);return out}
function explain(line){const toks=explTok(line.trim());const rows=[];let cmd=null,redir=false,prevOpt=null,exec=null;const I=spellIndex();
  const cmdRow=t=>{const e=I.find(x=>x.name===t);const d=EXPL_DESC[t];return {t,m:d||(e&&e.ex[0]?'a command, for example: '+e.ex[0][0]:'a command (not in the spellbook yet: try man '+t+')'),cmd:1,lesson:e&&e.src[0]}};
  for(let k=0;k<toks.length;k++){let t=toks[k];
    if(exec){if(t==='\\;'||t===';'||t==='+'){rows.push({t,m:t==='+'?'ends the -exec command and passes many files at once':'ends the -exec command (escaped so the shell hands the ; to find)',op:1});exec=null;continue}
      if(exec===1){rows.push(Object.assign(cmdRow(t),{m:'the command find runs for each match: '+(EXPL_DESC[t]||t)}));exec=2;continue}
      rows.push({t,m:t==='{}'?'replaced by the path of each file find matches':'an argument for that command'});continue}
    if(t==='2>'&&toks[k+1]==='/dev/null'){rows.push({t:'2>/dev/null',m:EXPL_OPS['2>/dev/null'],op:1});k++;continue}
    if(EXPL_OPS[t]&&t!=='sudo'){rows.push({t,m:EXPL_OPS[t],op:1});if(['>','>>','<','2>','&>'].includes(t))redir=true;else{cmd=null}prevOpt=null;continue}
    if(redir){rows.push({t,m:t==='/dev/null'?'nowhere (discard)':'the file for the redirection'});redir=false;continue}
    if(!cmd){if(t==='sudo'){rows.push({t,m:EXPL_OPS.sudo,op:1});continue}cmd=t;rows.push(cmdRow(t));prevOpt=null;continue}
    const D=EXPL[cmd]||{};
    if(cmd==='find'&&/^-(exec|execdir|ok)$/.test(t)){rows.push({t,m:D['-exec']||'run a command on each match'});exec=1;continue}
    if(prevOpt&&!/^-/.test(t)&&(EXPL_VAL[cmd]||[]).includes(prevOpt)){rows.push({t,m:`the value for ${prevOpt}`});prevOpt=null;continue}
    prevOpt=/^-/.test(t)?t:null;
    if(D[t]){rows.push({t,m:D[t]});continue}
    if(/^-\d+$/.test(t)&&(cmd==='head'||cmd==='tail')){rows.push({t,m:`short for -n ${t.slice(1)}: the ${cmd==='head'?'first':'last'} ${t.slice(1)} lines`});continue}
    if(/^-[a-zA-Z]{2,}$/.test(t)&&!D[t]){const parts=[...t.slice(1)].map(ch=>D['-'+ch]?`-${ch}: ${D['-'+ch]}`:`-${ch}: see man ${cmd}`);rows.push({t,m:parts.join('; ')});const last='-'+t.slice(-1);if((EXPL_VAL[cmd]||[]).includes(last))prevOpt=last;continue}
    if(/^--?[\w-]+=/.test(t)){const [f,v]=t.split('=');rows.push({t,m:(D[f]||'an option')+`, set to ${v}`});continue}
    if(/^-/.test(t)){rows.push({t,m:D[t]||`an option of ${cmd}: see man ${cmd}`});continue}
    rows.push({t,m:/^["']/.test(t)?'quoted text: passed as one argument, shell characters inside are not expanded'+(t[0]==='"'?' (except $ and backticks)':''):/[*?[]/.test(t)?'a pattern the shell expands to matching file names':/^\$/.test(t)?'a variable or command substitution':/^\/|^~|\.\w+$|\//.test(t)?'a file or folder path':'an argument'})}
  return rows}
function vExplain(){const v=V.expl||'find /var/log -name "*.log" -mtime +7 -exec gzip {} \\; 2>/dev/null';const rows=explain(v);
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Command explainer</span></div><h1 class="rise">Command explainer</h1>
<div class="card rise"><label class="small" for="explin">Paste or type any command line</label><div class="row"><input id="explin" class="txt explin" value="${esc(v)}" spellcheck="false" autocapitalize="off" autocomplete="off"><button class="btn" data-act="px-expl">Explain</button></div>
<div class="row small" style="margin-top:6px">${['tar -czvf backup.tgz /etc','ps aux --sort=-%cpu | head -5','grep -rni "error" /var/log 2>/dev/null | wc -l','sudo usermod -aG wheel alice','ss -tlnp | grep :443'].map(x=>`<button class="lnk" data-act="px-explx" data-c="${esc(x)}" translate="no">${esc(x)}</button>`).join(' · ')}</div></div>
<div class="card rise"><table class="dtable expltab"><tbody>${rows.map(r=>`<tr class="${r.op?'xop':r.cmd?'xcmd':''}"><th scope="row"><code>${esc(r.t)}</code></th><td>${esc(r.m)}${r.lesson?` <button class="lnk small" data-act="open-lesson" data-id="${r.lesson}">lesson</button>`:''}</td></tr>`).join('')}</tbody></table>
<p class="small muted" style="margin-bottom:0">Built from the spellbook and a flag list for about 50 common commands. For anything else, man COMMAND has the full story.</p></div>`}
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='explin'&&e.key==='Enter'){e.preventDefault();V.expl=e.target.value;render()}});

/* ---------- study with me ---------- */
const ROOM={on:false,end:0,left:0,mode:'study',t:null};
function roomTick(){if(!ROOM.on)return;ROOM.left=Math.max(0,ROOM.end-Date.now());const el=document.getElementById('roomclock');if(el)el.textContent=roomClock();
  if(ROOM.left<=0){const S=S6();S.room=S.room||{min:0,rounds:0};if(ROOM.mode==='study'){S.room.min+=P.set.focusMin||25;S.room.rounds++;addXP(15,'Study round');save();ROOM.mode='break';ROOM.end=Date.now()+(P.set.breakMin||5)*60000;toast('Break time. Stand up, stretch, drink some water.')}
    else{ROOM.on=false;ROOM.mode='study';toast('Break over. Ready for another round?')}if(V.view==='studyroom')render()}}
setInterval(roomTick,1000);
const roomClock=()=>{const s=Math.ceil((ROOM.on?ROOM.left:(P.set.focusMin||25)*60000)/1000);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
function vStudyRoom(){const S=S6();S.room=S.room||{min:0,rounds:0};const crew=[1,3,5,2,4].map((d,i)=>`<div class="rmseat" style="--d:${i}">${spr(d,ROOM.on&&ROOM.mode==='study'?'idle':'happy',86)}<span class="small">${esc(CREW[d].name)}</span></div>`).join('');
  return `<div class="row between rise"><button class="btn alt" data-go="home">${px('back',16)} Camp</button><span class="tag">${S.room.rounds} rounds · ${S.room.min} min together</span></div><h1 class="rise">Study with me</h1>
<div class="card room rise ${ROOM.on?'on':''}"><div class="rmseats">${crew}</div><div class="rmclock" id="roomclock" role="timer" aria-live="off">${roomClock()}</div><div class="rmmode">${ROOM.on?(ROOM.mode==='study'?'Studying together':'Break'):'Ready when you are'}</div>
<label class="small" for="roomtask">What are you working on? (just for you)</label><input id="roomtask" class="txt" maxlength="80" value="${esc(S.room.task||'')}" placeholder="for example: the LVM lesson and its battle">
<div class="row" style="justify-content:center;margin-top:10px">${ROOM.on?`<button class="btn" data-act="px-roomstop">Stop</button>`:`<button class="btn" data-act="px-roomgo">Start ${P.set.focusMin||25} minutes</button>`}</div>
<p class="small muted" style="margin-bottom:0;text-align:center">The party studies quietly beside you. Round and break lengths come from the focus timer settings in Options. Keep this screen open in another window if you like.</p></div>`}

/* ---------- calendar export ---------- */
function planICS(hour){const B=planBuild();if(!B||!B.days)return null;const pl=S6().plan,mins=pl.min||45,hh=String(hour||18).padStart(2,'0');const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const lab=it=>it.k==='lesson'?'Lesson: '+((LESSONS.find(l=>l.id===it.id)||{}).t||it.id):it.k==='review'?'Review deck':it.k==='mock'?'Practice exam':it.t||it.k;
  const ev=B.days.filter(d=>!d.rest&&d.items.length).map(d=>{const dt=d.k.replace(/-/g,'');const end=new Date(`${d.k}T${hh}:00:00`);end.setMinutes(end.getMinutes()+mins);const e=end.toTimeString().slice(0,5).replace(':','');
    return ['BEGIN:VEVENT',`UID:lpq-${dt}@linux-plus-quest`,`DTSTAMP:${stamp}`,`DTSTART:${dt}T${hh}0000`,`DTEND:${dt}T${e}00`,'SUMMARY:Linux+ Quest study',`DESCRIPTION:${d.items.map(lab).join('\\n').replace(/[,;]/g,m=>'\\'+m)}`,'BEGIN:VALARM','TRIGGER:-PT10M','ACTION:DISPLAY','DESCRIPTION:Study time','END:VALARM','END:VEVENT'].join('\r\n')});
  const ex=pl.date.replace(/-/g,'');ev.push(['BEGIN:VEVENT',`UID:lpq-exam-${ex}@linux-plus-quest`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${ex}`,'SUMMARY:CompTIA Linux+ exam','END:VEVENT'].join('\r\n'));
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Linux+ Quest//Study plan//EN','CALSCALE:GREGORIAN',...ev,'END:VCALENDAR'].join('\r\n')+'\r\n'}
const _vPlan8=vPlan;vPlan=function(){const h=_vPlan8();if(!planBuild())return h;const bar=`<div class="card rise"><b>Add the plan to your calendar</b><div class="row" style="margin-top:6px"><label class="small">Study time <input type="time" id="icstime" value="${String(S6().icsHour||18).padStart(2,'0')}:00" step="3600"></label><button class="btn" data-act="px-ics">Download calendar file (.ics)</button></div><p class="small muted" style="margin:6px 0 0">Opens in Google Calendar, Apple Calendar, Outlook and Thunderbird. Each study day gets an event with its list and a 10-minute reminder, plus the exam day.</p></div>`;
  const i=h.lastIndexOf('</div>');return h.slice(0,i)+bar+h.slice(i)};

const _sixAct8s=sixAct;sixAct=function(a,d,b){const S=S6();switch(a){
  case 'px-fw':{const n=daysToExam(),it=finalWeekPlan(n)[+d.i];const dn=fwDone();if(!dn.includes(+d.i))dn.push(+d.i);save();
    if(it.k==='obj'&&it.o){sixAct('px-dpobj',{id:it.o},b);return}if(it.k==='drill'){startQuiz('drills','0',5);V.lastK='drills';go('practice',1);return}if(it.k==='review'){_sixAct8s('px-review',{},b);return}if(it.k==='exam'){P.set.examAccom=P.set.examAccom??1;go('examday');return}if(it.k==='cheat'){go('cheat');return}
    if(it.k==='obj'){startQuiz('quiz',1,10);go('practice',1);return}render();return}
  case 'px-energy':S.energy=S.energy||{};if(d.e)S.energy[dayKey()]=d.e;else delete S.energy[dayKey()];save();render();return;
  case 'px-wbk-rev':return _sixAct8s('px-review',{},b);
  case 'px-wbk-hide':S.wbHide=dayKey();save();render();return;
  case 'px-expl':{const el=document.getElementById('explin');V.expl=el?el.value:'';render();return}
  case 'px-explx':V.expl=d.c;render();return;
  case 'px-roomgo':{const el=document.getElementById('roomtask');S.room=S.room||{min:0,rounds:0};if(el)S.room.task=el.value;ROOM.on=true;ROOM.mode='study';ROOM.end=Date.now()+(P.set.focusMin||25)*60000;save();render();return}
  case 'px-roomstop':ROOM.on=false;ROOM.mode='study';render();return;
  case 'px-ics':{const el=document.getElementById('icstime');const h=el&&el.value?+el.value.split(':')[0]:18;S.icsHour=h;save();const ics=planICS(h);if(ics)lpqDownload('linux-plus-quest-study-plan.ics',ics,'text/calendar','Calendar file ready');return}
}return _sixAct8s(a,d,b)};
const _vLib8s=vLibrary;vLibrary=function(){const h=_vLib8s(),i=h.lastIndexOf('</div>');return h.slice(0,i)+[['explain','book','Command explainer','Paste any command and see what each part does.'],['studyroom','party','Study with me','A quiet room where the party studies beside you.']].map(([g,ic,n,t],k)=>`<button class="card libcard rise" style="--i:${13+k}" data-go="${g}">${px(ic,26)}<b class="pix">${n}</b><span class="small">${t}</span></button>`).join('')+h.slice(i)};
