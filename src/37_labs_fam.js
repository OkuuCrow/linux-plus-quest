/* ==== 8.0: labs you can play as Rocky Linux or as Debian ==== */
const hx=(s,re)=>s.hist.some(h=>re.test(h.replace(/^sudo\s+/,'')));
const LABS_FAM=[
{id:'fam-web',fam:true,t:'Put a web server online',d:2,m:8,story:'The marketing team needs a web server on this Rocky Linux box, reachable from the network.',storyDeb:'The marketing team needs a web server on this Debian box, reachable from the network.',
 steps:[
 {t:'Install the Apache web server package (httpd).',h1:'dnf install PACKAGE, as root. Add -y to skip the question.',h2:'Type: sudo dnf install -y httpd',ans:'sudo dnf install -y httpd',ok:s=>s.pkgs.has('httpd')},
 {t:'Start it now and at every boot.',h1:'On RHEL, installed services stay off until you enable them.',h2:'Type: sudo systemctl enable --now httpd',ans:'sudo systemctl enable --now httpd',ok:s=>s.svc.httpd&&s.svc.httpd.state==='active'&&s.svc.httpd.enabled},
 {t:'Allow web traffic through firewalld, permanently.',h1:'firewall-cmd --permanent --add-service=NAME',h2:'Type: sudo firewall-cmd --permanent --add-service=http',ans:'sudo firewall-cmd --permanent --add-service=http',ok:s=>s.fw.perm.svc.includes('http')},
 {t:'Load the permanent rules into the running firewall.',h1:'Permanent rules wait for a reload.',h2:'Type: sudo firewall-cmd --reload',ans:'sudo firewall-cmd --reload',ok:s=>s.fw.rt.svc.includes('http')}],
 stepsDeb:[
 {t:'Refresh the package lists.',h1:'apt needs to know what is available first.',h2:'Type: sudo apt update',ans:'sudo apt update',ok:s=>s.aptUpd},
 {t:'Install the Apache web server package (apache2).',h1:'apt install PACKAGE, with -y.',h2:'Type: sudo apt install -y apache2',ans:'sudo apt install -y apache2',ok:s=>s.dpkg.has('apache2')},
 {t:'Check that it is already running (Debian starts services at install).',h1:'systemctl status NAME',h2:'Type: systemctl status apache2',ans:'systemctl status apache2',ok:s=>hx(s,/^systemctl\s+status\s+apache2/)},
 {t:'Allow SSH in ufw first, so turning the firewall on cannot lock you out.',h1:'ufw allow OpenSSH (or 22/tcp)',h2:'Type: sudo ufw allow OpenSSH',ans:'sudo ufw allow OpenSSH',ok:s=>s.ufw.rules.some(x=>x.act==='allow'&&x.ports.some(p=>/^22/.test(p)))},
 {t:'Allow web traffic.',h1:'ufw allow 80/tcp, or the app profile "Apache".',h2:'Type: sudo ufw allow 80/tcp',ans:'sudo ufw allow 80/tcp',ok:s=>s.ufw.rules.some(x=>x.act==='allow'&&x.ports.some(p=>/^80/.test(p)))},
 {t:'Turn the firewall on.',h1:'ufw is off until you enable it.',h2:'Type: sudo ufw enable',ans:'sudo ufw enable',ok:s=>ufwOpen(s,80)}],
 learned:'Same job, different tools: dnf/httpd/firewalld on RHEL, apt/apache2/ufw on Debian. Debian starts services when they are installed; RHEL does not.'},
{id:'fam-owner',fam:true,t:'Which package is that from?',d:2,m:5,story:'Security wants to know which packages provide the ssh client and the sshd server on this Rocky machine.',storyDeb:'Security wants to know which packages provide the ssh client and the sshd server on this Debian machine.',
 steps:[
 {t:'Find the package that owns /usr/bin/ssh.',h1:'rpm -qf FILE',h2:'Type: rpm -qf /usr/bin/ssh',ans:'rpm -qf /usr/bin/ssh',ok:s=>hx(s,/^rpm\s+-q\s*f\s+\/usr\/bin\/ssh|^rpm\s+-qf\s+\/usr\/bin\/ssh/)},
 {t:'Check that openssh-server is installed.',h1:'rpm -q PACKAGE',h2:'Type: rpm -q openssh-server',ans:'rpm -q openssh-server',ok:s=>hx(s,/^rpm\s+-q\s+openssh-server/)},
 {t:'Find which package would provide the semanage command.',h1:'dnf provides "*/NAME"',h2:'Type: dnf provides "*/semanage"',ans:'dnf provides "*/semanage"',ok:s=>hx(s,/^dnf\s+provides\s+.*semanage/)}],
 stepsDeb:[
 {t:'Find the package that owns /usr/bin/ssh.',h1:'dpkg -S FILE',h2:'Type: dpkg -S /usr/bin/ssh',ans:'dpkg -S /usr/bin/ssh',ok:s=>hx(s,/^dpkg\s+-S\s+\/usr\/bin\/ssh/)},
 {t:'Check that openssh-server is installed.',h1:'dpkg -l PACKAGE (ii means installed)',h2:'Type: dpkg -l openssh-server',ans:'dpkg -l openssh-server',ok:s=>hx(s,/^dpkg\s+-l\s+openssh-server/)},
 {t:'See which version of apache2 apt would install, after refreshing the lists.',h1:'sudo apt update, then apt-cache policy PACKAGE',h2:'Type: sudo apt update && apt-cache policy apache2',ans:'sudo apt update && apt-cache policy apache2',ok:s=>s.aptUpd&&hx(s,/apt-cache\s+policy\s+apache2/)}],
 learned:'Owner of a file: rpm -qf (RHEL) or dpkg -S (Debian). Is it installed: rpm -q or dpkg -l. Who would provide it: dnf provides or apt-file search.'},
{id:'fam-port',fam:true,t:'Open a port for the app',d:3,m:6,story:'A new app listens on TCP 8080. Open it in the firewall, and keep it open after a reboot.',
 steps:[
 {t:'Add port 8080/tcp permanently.',h1:'firewall-cmd --permanent --add-port=PORT/PROTO',h2:'Type: sudo firewall-cmd --permanent --add-port=8080/tcp',ans:'sudo firewall-cmd --permanent --add-port=8080/tcp',ok:s=>s.fw.perm.ports.includes('8080/tcp')},
 {t:'Reload the firewall.',h1:'firewall-cmd --reload',h2:'Type: sudo firewall-cmd --reload',ans:'sudo firewall-cmd --reload',ok:s=>s.fw.rt.ports.includes('8080/tcp')},
 {t:'List the open ports to confirm.',h1:'firewall-cmd --list-ports',h2:'Type: sudo firewall-cmd --list-ports',ans:'sudo firewall-cmd --list-ports',ok:s=>hx(s,/^firewall-cmd\s+--list-(ports|all)/)}],
 stepsDeb:[
 {t:'Allow SSH first.',h1:'ufw allow 22/tcp',h2:'Type: sudo ufw allow 22/tcp',ans:'sudo ufw allow 22/tcp',ok:s=>s.ufw.rules.some(x=>x.act==='allow'&&x.ports.some(p=>/^22/.test(p)))},
 {t:'Allow 8080/tcp.',h1:'ufw allow PORT/PROTO',h2:'Type: sudo ufw allow 8080/tcp',ans:'sudo ufw allow 8080/tcp',ok:s=>s.ufw.rules.some(x=>x.act==='allow'&&x.ports.includes('8080/tcp'))},
 {t:'Enable ufw (rules are saved and survive reboots).',h1:'ufw enable',h2:'Type: sudo ufw enable',ans:'sudo ufw enable',ok:s=>ufwOpen(s,8080)},
 {t:'Show the rules to confirm.',h1:'ufw status',h2:'Type: sudo ufw status',ans:'sudo ufw status',ok:s=>hx(s,/^ufw\s+status/)}],
 learned:'firewalld separates runtime from permanent rules (reload to apply). ufw saves rules as you add them but does nothing until enabled.'},
{id:'fam-admin',fam:true,t:'A new admin',d:3,m:5,story:'Kim is joining the ops team and needs to run commands with sudo.',
 setup:s=>{s.users.kim={uid:1100,home:'/home/kim'};s.groups.kim={gid:1100,m:[]};mk(s,'/home/kim',null)},
 steps:[
 {t:'Add kim to the group that may use sudo on RHEL.',h1:'On RHEL the sudo group is wheel. usermod -aG GROUP USER',h2:'Type: sudo usermod -aG wheel kim',ans:'sudo usermod -aG wheel kim',ok:s=>s.groups.wheel&&s.groups.wheel.m.includes('kim')},
 {t:'Check her groups.',h1:'id USER or groups USER',h2:'Type: id kim',ans:'id kim',ok:s=>hx(s,/^(id|groups)\s+kim/)}],
 stepsDeb:[
 {t:'Add kim to the group that may use sudo on Debian.',h1:'On Debian and Ubuntu the group is sudo. usermod -aG GROUP USER',h2:'Type: sudo usermod -aG sudo kim',ans:'sudo usermod -aG sudo kim',ok:s=>s.groups.sudo.m.includes('kim')},
 {t:'Check her groups.',h1:'id USER or groups USER',h2:'Type: id kim',ans:'id kim',ok:s=>hx(s,/^(id|groups)\s+kim/)}],
 learned:'Admin group: wheel on RHEL, Fedora and Arch; sudo on Debian and Ubuntu. Always -aG, never -G alone.'},
{id:'fam-confine',fam:true,t:'Confine the web server',d:3,m:7,story:'The web server must stay confined by the system\'s mandatory access control, and it needs to reach an app on another port.',storyDeb:'The nginx web server should be confined by AppArmor in enforce mode.',
 setup:(s,fam)=>{if(fam==='debian')debInstall(s,'nginx');else{s.pkgs.add('nginx');s.svc.nginx={desc:'The nginx HTTP and reverse proxy server',state:'active',enabled:true,port:80,log:[]}}},
 steps:[
 {t:'Check the SELinux mode.',h1:'getenforce',h2:'Type: getenforce',ans:'getenforce',ok:s=>hx(s,/^getenforce/)},
 {t:'Allow the web server to make network connections, permanently.',h1:'setsebool -P BOOLEAN on',h2:'Type: sudo setsebool -P httpd_can_network_connect on',ans:'sudo setsebool -P httpd_can_network_connect on',ok:s=>s.bools.httpd_can_network_connect&&s.boolP&&s.boolP.httpd_can_network_connect},
 {t:'Confirm the boolean.',h1:'getsebool NAME',h2:'Type: getsebool httpd_can_network_connect',ans:'getsebool httpd_can_network_connect',ok:s=>hx(s,/^getsebool\s+httpd_can_network_connect/)}],
 stepsDeb:[
 {t:'List the AppArmor profiles and their modes.',h1:'aa-status needs root.',h2:'Type: sudo aa-status',ans:'sudo aa-status',ok:s=>hx(s,/^aa-status/)},
 {t:'Install the AppArmor tools (refresh the lists first).',h1:'The aa-enforce command is in apparmor-utils.',h2:'Type: sudo apt update && sudo apt install -y apparmor-utils',ans:'sudo apt update && sudo apt install -y apparmor-utils',ok:s=>s.dpkg.has('apparmor-utils')},
 {t:'Put the nginx profile in enforce mode.',h1:'aa-enforce PROFILE (the program path works too)',h2:'Type: sudo aa-enforce /usr/sbin/nginx',ans:'sudo aa-enforce /usr/sbin/nginx',ok:s=>s.aa['/usr/sbin/nginx']==='enforce'}],
 learned:'RHEL confines services with SELinux labels and booleans; Debian and Ubuntu use AppArmor profiles per program, in enforce or complain mode.'},
{id:'fam-update',fam:true,t:'Patch the server',d:2,m:6,story:'Patch Tuesday. See what is waiting, install the updates, and know how to undo it.',
 setup:(s,fam)=>{if(fam!=='debian'&&s.updates)s.updates=['openssl','kernel','tzdata']},
 steps:[
 {t:'See which updates are available.',h1:'dnf check-update',h2:'Type: dnf check-update',ans:'dnf check-update',ok:s=>hx(s,/^dnf\s+check-update/)},
 {t:'Install all updates.',h1:'dnf upgrade -y, as root',h2:'Type: sudo dnf upgrade -y',ans:'sudo dnf upgrade -y',ok:s=>hx(s,/^dnf\s+(-y\s+)?(upgrade|update)/)},
 {t:'Look at the transaction history (where an undo would start).',h1:'dnf history',h2:'Type: sudo dnf history',ans:'sudo dnf history',ok:s=>hx(s,/^dnf\s+history/)}],
 stepsDeb:[
 {t:'Refresh the package lists.',h1:'apt update',h2:'Type: sudo apt update',ans:'sudo apt update',ok:s=>s.aptUpd},
 {t:'See which updates are available.',h1:'apt list --upgradable',h2:'Type: apt list --upgradable',ans:'apt list --upgradable',ok:s=>hx(s,/^apt\s+list\s+--upgradable/)},
 {t:'Install them.',h1:'apt upgrade -y, as root',h2:'Type: sudo apt upgrade -y',ans:'sudo apt upgrade -y',ok:s=>(s.upgraded||0)>0}],
 learned:'RHEL: dnf check-update, dnf upgrade, dnf history undo. Debian: apt update (refresh lists), apt list --upgradable, apt upgrade. There is no built-in apt undo, so snapshot first.'}
];
LABS.push(...LABS_FAM);
