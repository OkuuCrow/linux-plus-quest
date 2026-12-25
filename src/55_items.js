/* ---- Collectibles: every capsule item. r: 1 common, 2 rare, 3 epic, 4 legendary ---- */
const RAR={1:{n:'Common',c:'#8f8a80'},2:{n:'Rare',c:'#4a7eb0'},3:{n:'Epic',c:'#8a62b0'},4:{n:'Legendary',c:'#c9a44c'}};
const ITEMS=[];const add=(type,id,r,name,x)=>ITEMS.push({type,id,r,name,x});
[['beanie',1,'Cozy beanie'],['party',1,'Party hat'],['flower',1,'Daisy clip'],['bow',1,'Big bow'],['chef',1,'Chef hat'],['tophat',2,'Top hat'],['cowboy',2,'Cowboy hat'],['propeller',2,'Propeller cap'],['headphones',2,'Headphones'],['wizard',3,'Wizard hat'],['viking',3,'Viking helmet'],['halo',3,'Halo'],['crown',3,'Royal crown'],['laurel',4,'Golden laurel'],['astro',4,'Astronaut helmet'],['fez',1,'Tasselled fez'],['mushroom',1,'Toadstool cap'],['pirate',2,'Pirate bicorne'],['knight',3,"Knight's helm"],['dragon',4,'Dragon horns']].forEach(([id,r,n])=>add('hat',id,r,n));
[['nerd',1,'Round glasses'],['shades',2,'Cool shades'],['monocle',3,'Golden monocle'],['goggles',2,'Brass goggles'],['mask',2,'Masquerade mask'],['visor',3,'Cyber visor']].forEach(([id,r,n])=>add('face',id,r,n));
[['t-pipe',1,'Pipe Dreamer'],['t-grep',1,'Grep Gremlin'],['t-tab',1,'Tab Completer'],['t-sudo',2,'Sudo Sandwich Maker'],['t-daemon',2,'Daemon Tamer'],['t-zombie',2,'Zombie Reaper'],['t-chmod',3,'The Chmod Wizard'],['t-inode',3,'Inode Collector'],['t-null',4,'Legend of /dev/null'],['t-kernel',4,'Kernel Whisperer']].forEach(([id,r,n])=>add('title',id,r,n));
[['paper',1,'Paper white'],['amber',2,'Amber CRT'],['green',2,'Green phosphor'],['ocean',3,'Deep ocean'],['synth',4,'Synthwave']].forEach(([id,r,n])=>add('term',id,r,n));
[
['c-file',1,'Everything is a file','Disks, terminals, processes and even kernel settings show up as files. That is why cat and echo can do so much.'],
['c-tux',1,'Meet Tux','The penguin mascot was drawn by Larry Ewing in 1996 using GIMP, a free image editor.'],
['c-etc',1,'What /etc means','The folder name /etc started as "et cetera": the place for everything else. It became the home of settings.'],
['c-rmroot',1,'rm has a seatbelt','GNU rm refuses to delete / unless you add --no-preserve-root. Someone added that after too many accidents.'],
['c-sudo',1,'Say it right','sudo is usually read as "superuser do". It runs one command with root power, and logs it.'],
['c-daemon',1,'Why "daemon"?','Background services are called daemons, after a thought experiment called Maxwell\'s demon: a helper working unseen.'],
['c-grep',1,'Where grep got its name','From the old ed editor command g/re/p: global, regular expression, print.'],
['c-ctrld',1,'Ctrl+D is not delete','Ctrl+D sends "end of input". In a shell it logs you out. In cat it ends what you are typing.'],
['c-127',1,'Exit code 127','127 means "command not found". 126 means found but not executable. 0 means success.'],
['c-130',1,'Exit code 130','A program stopped with Ctrl+C exits with 130: that is 128 plus signal 2 (SIGINT).'],
['c-pid1',1,'PID 1 is special','The first process (usually systemd) adopts orphaned processes. If PID 1 dies, the kernel panics.'],
['c-loc',1,'A huge kernel','The Linux kernel source has tens of millions of lines of code, written by thousands of people.'],
['c-android',1,'Linux in your pocket','Android runs on the Linux kernel, so billions of phones are Linux machines.'],
['c-dotfiles',1,'Why dotfiles hide','Files starting with a dot are hidden because an early ls skipped names starting with "." to hide . and .. A happy accident.'],
['c-cat',1,'cat is short for','concatenate. It was made to join files together. Printing one file is just the simplest case.'],
['c-tilde',1,'Why ~ means home','On the ADM-3A terminal used to build early Unix tools, the ~ symbol was printed on the Home key.'],
['c-vi',1,'vi is from 1976','Bill Joy wrote vi in 1976. Vim ("Vi IMproved") by Bram Moolenaar arrived in 1991.'],
['c-bash',1,'Bourne Again','Bash stands for Bourne Again SHell, a pun on the older Bourne shell. Brian Fox released it in 1989.'],
['c-ping',1,'ping is sonar','Mike Muuss wrote ping in 1983 and named it after the sound of sonar. Send a pulse, wait for the echo.'],
['c-127net',1,'More than one localhost','The whole 127.0.0.0/8 range is loopback. 127.0.0.2 reaches your own machine too.'],
['c-ports',1,'Privileged ports','Ports below 1024 need root (or a capability) to listen on. That is why web servers start as root, then drop power.'],
['c-kill',1,'kill does not always kill','kill sends a signal. Many signals ask nicely, like SIGHUP, which often means "reload your config".'],
['c-epoch',1,'Time starts in 1970','Unix time counts seconds since 00:00 UTC on 1 January 1970, called the epoch. date +%s shows it.'],
['c-null',1,'The best listener','/dev/null accepts anything and keeps nothing. Admins joke about sending complaints there.'],
['c-git',2,'Git was a weekend-ish project','Linus Torvalds wrote the first version of Git in 2005 in about two weeks, to manage kernel development.'],
['c-1994',2,'Linux 1.0','Version 1.0 of the kernel arrived in March 1994, about two and a half years after the first post.'],
['c-toystory',2,'Toy Story releases','Debian names its releases after Toy Story characters: Buster, Bullseye, Bookworm, Trixie and more.'],
['c-ubuntu',2,'Animal names','Ubuntu releases use an adjective and an animal with the same first letter, like Noble Numbat.'],
['c-sysrq',2,'The magic SysRq key','On a frozen system, Alt+SysRq with R E I S U B, held one at a time, reboots more safely than pulling the plug.'],
['c-2038',2,'The year 2038 problem','Old 32-bit time counters overflow on 19 January 2038. Modern systems use 64-bit time to avoid it.'],
['c-fork',2,'The fork bomb','The tiny line :(){ :|:& };: makes copies of itself until the system chokes. Never run it. Process limits (ulimit -u) defend against it.'],
['c-oom',2,'Who does the OOM killer pick?','Each process has an oom_score. When memory runs out, the kernel kills the highest score. You can see it in /proc/PID/oom_score.'],
['c-selinux',2,'SELinux origins','SELinux was first developed by the US National Security Agency and released to the public in 2000.'],
['c-ssh',2,'SSH was born from an attack','Tatu Ylönen created SSH in 1995 after passwords were stolen by sniffing his university network.'],
['c-slack',2,'Oldest living distro','Slackware, first released in 1993, is the oldest Linux distribution still maintained.'],
['c-gnu',2,'GNU is not Unix','GNU is a recursive name: GNU\'s Not Unix. The project started in 1983, years before the Linux kernel.'],
['c-sudoers',2,'This incident will be reported','When someone not in sudoers tries sudo, it famously warns that the incident will be reported. It is logged.'],
['c-emacs',2,'The editor war','vi versus Emacs is one of computing\'s oldest friendly arguments. nano users just get their work done.'],
['c-top500',3,'Supercomputers','Since November 2017, every one of the 500 fastest supercomputers in the world runs Linux.'],
['c-mars',3,'Linux on Mars','NASA\'s Ingenuity helicopter, which flew on Mars in 2021, ran on Linux.'],
['c-iss',3,'Linux in orbit','In 2013 laptops on the International Space Station were moved from Windows to Debian for reliability.'],
['c-v3',3,'Version jump','The kernel went from 2.6.39 straight to 3.0 in 2011 to mark its 20th birthday.'],
['c-helsinki',3,'A student project','Linus Torvalds was a computer science student at the University of Helsinki when he started Linux.'],
['c-bigsys',3,'systemd is a suite','systemd is not one program: it includes journald, logind, networkd, resolved, timesyncd and more.'],
['c-cloud',3,'The cloud runs on Linux','Most servers on the big cloud providers run Linux, and so do most containers.'],
['c-post',4,'The first post','On 25 August 1991, Linus posted to the comp.os.minix newsgroup about a free OS that was "just a hobby".'],
['c-unixphil',4,'The Unix philosophy','Doug McIlroy summed it up: write programs that do one thing well, that work together, and that handle text streams.'],
['c-penguin',4,'Why a penguin?','Linus joked that he got "penguinitis" after a small penguin nipped him at a zoo in Australia.']
].forEach(([id,r,n,x])=>add('card',id,r,n,x));
/* 5.7 seasonal hats: never in chests or the shop; each one comes from its event */
[['frostcrown',3,'Frost crown'],['blossom',3,'Blossom wreath'],['sunhat',3,'Straw sun hat'],['pumpkin',3,'Lantern pumpkin']].forEach(([id,r,n])=>{add('hat',id,r,n,'Seasonal event reward');ITEMS[ITEMS.length-1].ev=1});
const ITEM=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
const TERMS={def:{n:'Default'},paper:{bg:'#f7f3ea',fg:'#2b2a33',p:'#1f7a4c'},amber:{bg:'#140c02',fg:'#ffb000',p:'#ffd36b'},green:{bg:'#031407',fg:'#41ff6b',p:'#a8ffb9'},ocean:{bg:'#04182b',fg:'#cde8ff',p:'#4fd6ff'},synth:{bg:'linear-gradient(160deg,#1a0636,#3a0b4f 60%,#5a1050)',fg:'#ffd6f5',p:'#3ff7ff'}};
