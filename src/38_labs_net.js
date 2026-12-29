/* ==== 8.0: multi-host network labs ==== */
function netSpec(o){o=o||{};return {clientName:'client01',client:{ip:'10.0.1.10/24',gw:o.cgw===undefined?'10.0.1.1':o.cgw,dns:[o.cdns||'10.0.2.53']},hosts:{
  router:{name:'router01',ip:'10.0.1.1/24',ip2:'10.0.2.1/24',setup:s=>{if(o.fwd)s.sysctl['net.ipv4.ip_forward']='1'}},
  web:{name:'web01',ip:'10.0.2.20/24',gw:o.wgw===undefined?'10.0.2.1':o.wgw,dns:['10.0.2.53'],setup:s=>{s.svc.nginx={desc:'The nginx HTTP and reverse proxy server',state:o.webDown?'inactive':'active',enabled:true,port:80,log:[]};if(!o.noHttp){s.fw.rt.svc.push('http');s.fw.perm.svc.push('http')}mk(s,'/var/www/html',null);w(s,'/var/www/html/index.html','<h1>Welcome to web01</h1>\n')}},
  dns:{name:'dns01',ip:'10.0.2.53/24',gw:'10.0.2.1',dns:['127.0.0.1'],setup:s=>{s.svc.named={desc:'Berkeley Internet Name Domain (DNS)',state:'active',enabled:true,port:53,log:[]};s.fw.rt.svc.push('dns');s.fw.perm.svc.push('dns');mk(s,'/var/named',null);
    w(s,'/var/named/lab.zone','$ORIGIN lab.\n$TTL 300\n@       IN SOA dns01.lab. admin.lab. (2026122901 3600 600 86400 300)\n        IN NS  dns01.lab.\ndns01   IN A   10.0.2.53\nrouter01 IN A  10.0.1.1\n'+(o.noWebRec?'':'web01   IN A   10.0.2.20\n')+'client01 IN A  10.0.1.10\n')}}}}}
const on=(s,k)=>s.topo.hosts[k].sys;
const LABS_NET=[
{id:'net-forward',d:5,t:'Works here, not there',m:8,story:'From client01 you cannot reach web01 (10.0.2.20) on the other network. Both machines are fine on their own. Something in between is not passing packets.',
 setup:s=>netLab(s,netSpec({fwd:false})),
 steps:[
 {t:'Ping web01 by its address and see it fail.',h1:'ping -c 2 ADDRESS',h2:'Type: ping -c 2 10.0.2.20',ans:'ping -c 2 10.0.2.20',ok:s=>s.hist.some(h=>/^ping\b.*10\.0\.2\.20/.test(h))},
 {t:'See where the packets stop.',h1:'tracepath ADDRESS shows each hop.',h2:'Type: tracepath 10.0.2.20',ans:'tracepath 10.0.2.20',ok:s=>s.hist.some(h=>/^(tracepath|traceroute)\b/.test(h))},
 {t:'Log in to the router (router01, 10.0.1.1).',h1:'ssh NAME',h2:'Type: ssh 10.0.1.1',ans:'ssh 10.0.1.1',ok:s=>s.remote==='router'},
 {t:'Turn on IP forwarding on the router.',h1:'A router must forward packets between its interfaces: sysctl net.ipv4.ip_forward',h2:'Type: sudo sysctl -w net.ipv4.ip_forward=1',ans:'sudo sysctl -w net.ipv4.ip_forward=1',ok:s=>on(s,'router').sysctl['net.ipv4.ip_forward']==='1'},
 {t:'Make it permanent on the router.',h1:'A file in /etc/sysctl.d/ survives reboots.',h2:"Type: echo 'net.ipv4.ip_forward = 1' | sudo tee /etc/sysctl.d/90-forward.conf",ans:"echo 'net.ipv4.ip_forward = 1' | sudo tee /etc/sysctl.d/90-forward.conf",ok:s=>/ip_forward\s*=\s*1/.test((get(on(s,'router'),'/etc/sysctl.d/90-forward.conf')||{}).c||'')},
 {t:'Go back to client01 and fetch the web page from web01.',h1:'exit, then curl http://10.0.2.20/',h2:'Type: exit, then: curl http://10.0.2.20/',ans:'exit\ncurl http://10.0.2.20/',ok:s=>!s.remote&&s.hist.some(h=>/^curl\b.*10\.0\.2\.20/.test(h))&&netPath(s,'10.0.2.20').ok}],
 learned:'Ping fails with 100% loss when packets vanish on the way. tracepath shows the last hop that answered. A Linux router needs net.ipv4.ip_forward=1.'},
{id:'net-dns',d:5,t:'The name that will not resolve',m:7,story:'curl http://web01.lab/ fails on client01, but the same page works by IP address. Users only know the name.',
 setup:s=>netLab(s,netSpec({fwd:true,cdns:'10.0.2.54'})),
 steps:[
 {t:'Try the name and see the error.',h1:'curl http://web01.lab/',h2:'Type: curl http://web01.lab/',ans:'curl http://web01.lab/',ok:s=>s.hist.some(h=>/^curl\b.*web01\.lab/.test(h))},
 {t:'Check that the address itself works.',h1:'curl the IP address 10.0.2.20 instead.',h2:'Type: curl http://10.0.2.20/',ans:'curl http://10.0.2.20/',ok:s=>s.hist.some(h=>/^curl\b.*10\.0\.2\.20/.test(h))},
 {t:'See which DNS server the client asks.',h1:'cat /etc/resolv.conf',h2:'Type: cat /etc/resolv.conf',ans:'cat /etc/resolv.conf',ok:s=>s.hist.some(h=>/resolv\.conf/.test(h))},
 {t:'Point the client at the real DNS server, 10.0.2.53.',h1:"echo 'nameserver 10.0.2.53' | sudo tee /etc/resolv.conf (on NetworkManager systems use nmcli con mod ... ipv4.dns)",h2:"Type: echo 'nameserver 10.0.2.53' | sudo tee /etc/resolv.conf",ans:"echo 'nameserver 10.0.2.53' | sudo tee /etc/resolv.conf",ok:s=>/nameserver\s+10\.0\.2\.53/.test(get(s,'/etc/resolv.conf').c)},
 {t:'Prove the name resolves now.',h1:'dig +short NAME or host NAME',h2:'Type: dig +short web01.lab',ans:'dig +short web01.lab',ok:s=>s.hist.some(h=>/^(dig|host|nslookup)\b.*web01/.test(h))&&!!netResolve(s,'web01.lab').ip}],
 learned:'"Could not resolve host" while the IP works is always DNS. Check /etc/resolv.conf (and /etc/hosts), then test with dig, which asks the DNS server directly.'},
{id:'net-refused',d:5,t:'Timed out, then refused',m:8,story:'The web site on web01 is down. curl from client01 just hangs. Fix it from web01 and learn what each error means.',
 setup:s=>netLab(s,netSpec({fwd:true,noHttp:true,webDown:true})),
 steps:[
 {t:'Try the site from client01.',h1:'curl http://web01.lab/',h2:'Type: curl http://web01.lab/',ans:'curl http://web01.lab/',ok:s=>s.hist.some(h=>/^curl\b.*web01/.test(h))},
 {t:'Log in to web01.',h1:'ssh web01.lab',h2:'Type: ssh web01.lab',ans:'ssh web01.lab',ok:s=>s.remote==='web'},
 {t:'A timeout usually means a firewall drop. Allow http permanently and reload.',h1:'firewall-cmd --permanent --add-service=http, then --reload',h2:'Type: sudo firewall-cmd --permanent --add-service=http && sudo firewall-cmd --reload',ans:'sudo firewall-cmd --permanent --add-service=http && sudo firewall-cmd --reload',ok:s=>on(s,'web').fw.rt.svc.includes('http')&&on(s,'web').fw.perm.svc.includes('http')},
 {t:'Now check what is listening on port 80.',h1:'ss -tlnp shows listening TCP ports.',h2:'Type: ss -tlnp',ans:'ss -tlnp',ok:s=>s.hist.some(h=>/^@web\s+(sudo\s+)?ss\b/.test(h))},
 {t:'Nothing is: start nginx and enable it.',h1:'systemctl enable --now nginx',h2:'Type: sudo systemctl enable --now nginx',ans:'sudo systemctl enable --now nginx',ok:s=>on(s,'web').svc.nginx.state==='active'},
 {t:'Go back and load the page.',h1:'exit, then curl again.',h2:'Type: exit, then: curl http://web01.lab/',ans:'exit\ncurl http://web01.lab/',ok:s=>!s.remote&&s.hist.filter(h=>/^curl\b.*web01/.test(h)).length>=2}],
 learned:'Timed out = something dropped the packets (often a firewall). Connection refused = the packets arrived but nothing listens on that port. They point at different fixes.'},
{id:'net-record',d:1,t:'A missing DNS record',m:7,story:'web01 was rebuilt and its DNS record was lost. Add it back on the DNS server so web01.lab resolves again.',
 setup:s=>netLab(s,netSpec({fwd:true,noWebRec:true})),
 steps:[
 {t:'Ask DNS for web01.lab and see NXDOMAIN.',h1:'dig web01.lab',h2:'Type: dig web01.lab',ans:'dig web01.lab',ok:s=>s.hist.some(h=>/^dig\b.*web01/.test(h))},
 {t:'Log in to the DNS server, dns01.lab.',h1:'ssh dns01.lab',h2:'Type: ssh dns01.lab',ans:'ssh dns01.lab',ok:s=>s.remote==='dns'},
 {t:'Look at the zone file /var/named/lab.zone.',h1:'cat FILE',h2:'Type: cat /var/named/lab.zone',ans:'cat /var/named/lab.zone',ok:s=>s.hist.some(h=>/^@dns\s+(sudo\s+)?cat\s+\/var\/named\/lab\.zone/.test(h))},
 {t:'Add an A record: web01 IN A 10.0.2.20',h1:"Append a line with tee -a. (On a real server, also raise the serial number.)",h2:"Type: echo 'web01   IN A   10.0.2.20' | sudo tee -a /var/named/lab.zone",ans:"echo 'web01   IN A   10.0.2.20' | sudo tee -a /var/named/lab.zone",ok:s=>/^web01\s+(IN\s+)?A\s+10\.0\.2\.20/m.test(get(on(s,'dns'),'/var/named/lab.zone').c)},
 {t:'Reload the DNS service.',h1:'systemctl reload SERVICE (or rndc reload)',h2:'Type: sudo systemctl reload named',ans:'sudo systemctl reload named',ok:s=>s.hist.some(h=>/^@dns\s+sudo\s+(systemctl\s+(reload|restart)\s+named|rndc\s+reload)/.test(h))},
 {t:'Go back to the client and resolve the name.',h1:'exit, then dig +short web01.lab',h2:'Type: exit, then: dig +short web01.lab',ans:'exit\ndig +short web01.lab',ok:s=>!s.remote&&s.hist.filter(h=>/^dig\b.*web01/.test(h)).length>=2&&netResolve(s,'web01.lab').ip==='10.0.2.20'}],
 learned:'NXDOMAIN means the DNS server answered: the name does not exist. A timeout means it did not answer at all. A records map names to IPv4 addresses.'}
];
LABS.push(...LABS_NET);
