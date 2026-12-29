/* ==== 8.0: multi-host network labs ====
   netLab(s,spec) gives a lab several simulated machines that share one small network: a client (the machine you
   start on), a router, a web server and a DNS server. ssh NAME hops to another machine and exit comes back.
   ping, dig, host, nslookup, curl, tracepath and nc -zv follow the real path: subnets, the client's gateway,
   IP forwarding on the router, return routes, firewalld rules, listening services and DNS records. */
function netHostSys(name,cfg){const H=newSys(cfg.setup);H.host=name;H.me=name;H.netcfg={ip:cfg.ip,gw:cfg.gw||null,ip2:cfg.ip2||null};
  w(H,'/etc/resolv.conf',(cfg.dns||[]).map(d=>`nameserver ${d}`).join('\n')+'\n');w(H,'/etc/hosts','127.0.0.1 localhost\n'+(cfg.hosts||''));return H}
function netLab(s,spec){const topo={hosts:{}};s.topo=topo;s.me='client';s.host=spec.clientName||'client01';
  s.netcfg={ip:spec.client.ip,gw:spec.client.gw};w(s,'/etc/resolv.conf',(spec.client.dns||[]).map(d=>`nameserver ${d}`).join('\n')+'\n');w(s,'/etc/hosts','127.0.0.1 localhost\n');
  topo.hosts.client={sys:s,name:s.host};
  for(const [k,cfg] of Object.entries(spec.hosts)){const H=netHostSys(cfg.name||k,cfg);H.topo=topo;topo.hosts[k]={sys:H,name:cfg.name||k}}
  return topo}
const ip0=c=>String(c||'').split('/')[0];const net24=ip=>ip0(ip).split('.').slice(0,3).join('.');
function netAll(T){return Object.entries(T.hosts).map(([k,h])=>({k,name:h.name,S:h.sys}))}
function netByIP(T,ip){for(const h of netAll(T)){const c=h.S.netcfg;if(ip0(c.ip)===ip||ip0(c.ip2)===ip)return h}return null}
function netByName(T,n){return netAll(T).find(h=>h.name===n||h.k===n||h.name.split('.')[0]===n)||null}
function netIPs(S){return [S.netcfg.ip,S.netcfg.ip2].filter(Boolean).map(ip0)}
/* returns {ok, hops:[names], why} for an IP packet from S to ip (and the reply back) */
function netPath(S,ip){const T=S.topo,dst=netByIP(T,ip);if(netIPs(S).includes(ip)||ip==='127.0.0.1')return {ok:true,hops:[],dst:{S,name:S.host}};if(!dst)return {ok:false,why:'nohost'};
  const local=netIPs(S).some(a=>net24(a)===net24(ip));if(local)return {ok:true,hops:[dst.name],dst};
  const gw=S.netcfg.gw;if(!gw)return {ok:false,why:'noroute'};const R=netByIP(T,gw);if(!R||!netIPs(S).some(a=>net24(a)===net24(gw)))return {ok:false,why:'nogw'};
  if(!netIPs(R.S).some(a=>net24(a)===net24(ip)))return {ok:false,why:'lost',hops:[R.name]};
  if((R.S.sysctl||{})['net.ipv4.ip_forward']!=='1')return {ok:false,why:'lost',hops:[R.name],at:R.name};
  const back=dst.S.netcfg.gw;if(!back||!netIPs(R.S).includes(ip0(back)))return {ok:false,why:'noreturn',hops:[R.name,dst.name]};
  return {ok:true,hops:[R.name,dst.name],dst}}
const NETSVC={22:'ssh',53:'dns',80:'http',443:'https',8080:null};
function netPort(D,port){const F=D.fw.rt;const svc=NETSVC[port];const allowed=(svc&&F.svc.includes(svc))||F.ports.includes(port+'/tcp');if(!allowed&&port!==22)return 'filtered';if(!allowed&&!F.svc.includes('ssh'))return 'filtered';
  const up=Object.values(D.svc).some(v=>v.state==='active'&&+v.port===+port);return up?'open':'refused'}
function netResolve(S,name){if(/^\d+\.\d+\.\d+\.\d+$/.test(name))return {ip:name};const hs=(get(S,'/etc/hosts')||{}).c||'';for(const l of hs.split('\n')){const p=l.trim().split(/\s+/);if(p.length>1&&p.slice(1).includes(name))return {ip:p[0],src:'hosts'}}
  const ns=(((get(S,'/etc/resolv.conf')||{}).c||'').match(/^\s*nameserver\s+(\S+)/m)||[])[1];if(!ns)return {err:'nons'};const P=netPath(S,ns);if(!P.ok)return {err:'timeout',ns};
  const D=P.dst.S;if(netPort(D,53)!=='open')return {err:netPort(D,53)==='refused'?'refused':'timeout',ns};
  const z=((get(D,'/var/named/lab.zone')||{}).c||'');const short=name.replace(/\.lab\.?$/,'');for(const l of z.split('\n')){const m=l.trim().match(/^(\S+)\s+(?:IN\s+)?A\s+(\d+\.\d+\.\d+\.\d+)/);if(m&&(m[1]===short||m[1]===name||m[1]===name+'.'))return {ip:m[2],ns}}
  return {err:'nx',ns}}
function netOn(s){return !!(s.topo)}
const _ping8=C.ping;C.ping=(s,a,i,r)=>{if(!netOn(s))return _ping8(s,a,i,r);const t=a.filter(x=>!x.startsWith('-')&&!/^\d+$/.test(x))[0];if(!t)return ERR('ping: usage error: Destination address required',2);
  const R=netResolve(s,t);if(R.err)return ERR(`ping: ${t}: ${R.err==='nx'?'Name or service not known':'Temporary failure in name resolution'}`,2);const P=netPath(s,R.ip);
  if(!P.ok){if(P.why==='noroute'||P.why==='nogw')return ERR(`ping: connect: Network is unreachable`,2);return {o:`PING ${t} (${R.ip}) 56(84) bytes of data.\n\n--- ${t} ping statistics ---\n4 packets transmitted, 0 received, 100% packet loss, time 3061ms\n`,c:1}}
  return {o:`PING ${t} (${R.ip}) 56(84) bytes of data.\n`+[1,2,3,4].map(n=>`64 bytes from ${R.ip}: icmp_seq=${n} ttl=${64-P.hops.length+1} time=0.${300+n*37} ms`).join('\n')+`\n\n--- ${t} ping statistics ---\n4 packets transmitted, 4 received, 0% packet loss, time 3004ms\n`}};
function digOut(s,name,short){const R=netResolve(s,name);const ns=R.ns||'?';if(R.err==='nons')return ERR(';; no servers could be reached (no nameserver in /etc/resolv.conf)',9);if(R.err==='timeout'||R.err==='refused')return ERR(`;; communications error to ${ns}#53: ${R.err==='timeout'?'timed out':'connection refused'}\n;; no servers could be reached`,9);
  if(short)return {o:R.ip?R.ip+'\n':''};if(R.err==='nx')return {o:`; <<>> DiG 9.18 <<>> ${name}\n;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 4012\n;; SERVER: ${ns}#53(${ns}) (UDP)\n`};
  return {o:`; <<>> DiG 9.18 <<>> ${name}\n;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 4012\n;; ANSWER SECTION:\n${name}.\t\t300\tIN\tA\t${R.ip}\n\n;; SERVER: ${R.src==='hosts'?'(from /etc/hosts: dig does not read it)':ns+'#53('+ns+') (UDP)'}\n`}}
const _dig8=C.dig;C.dig=(s,a,i,r)=>{if(!netOn(s))return _dig8?_dig8(s,a,i,r):ERR('dig: not available here');const n=a.filter(x=>!x.startsWith('+')&&!x.startsWith('-')&&!x.startsWith('@'))[0];if(!n)return ERR('usage: dig NAME');
  if(/^\d+\.\d+\.\d+\.\d+$/.test(n))return {o:''};return digOut(s,n,a.includes('+short'))};
C.host=(s,a,i,r)=>{if(!netOn(s))return ERR('host: not available on this lab machine');const n=a[0];const R=netResolve(s,n);if(R.ip)return {o:`${n} has address ${R.ip}\n`};return ERR(R.err==='nx'?`Host ${n} not found: 3(NXDOMAIN)`:`;; connection timed out; no servers could be reached`,1)};
C.nslookup=(s,a,i,r)=>{if(!netOn(s))return ERR('nslookup: not available on this lab machine');const n=a[0];const R=netResolve(s,n);if(R.ip)return {o:`Server:\t\t${R.ns||'(hosts file)'}\nAddress:\t${R.ns||'-'}#53\n\nName:\t${n}\nAddress: ${R.ip}\n`};return ERR(R.err==='nx'?`** server can't find ${n}: NXDOMAIN`:';; connection timed out; no servers could be reached',1)};
const _curl8=C.curl;C.curl=(s,a,i,r)=>{if(!netOn(s))return _curl8(s,a,i,r);const url=a.filter(x=>!x.startsWith('-'))[0];if(!url)return ERR("curl: try 'curl http://web01/'",2);
  const m=url.match(/^(?:(https?):\/\/)?([^/:]+)(?::(\d+))?(\/.*)?$/);if(!m)return ERR('curl: (3) URL rejected: Malformed input',3);const port=+(m[3]||(m[1]==='https'?443:80)),hostn=m[2];
  const R=netResolve(s,hostn);if(R.err)return ERR(`curl: (6) Could not resolve host: ${hostn}`,6);const P=netPath(s,R.ip);if(!P.ok)return P.why==='noroute'||P.why==='nogw'?ERR(`curl: (7) Failed to connect to ${hostn} port ${port}: Network is unreachable`,7):ERR(`curl: (28) Failed to connect to ${hostn} port ${port} after 30001 ms: Timeout was reached`,28);
  const st=netPort(P.dst.S,port);if(st==='filtered')return ERR(`curl: (28) Failed to connect to ${hostn} port ${port} after 30001 ms: Timeout was reached`,28);if(st==='refused')return ERR(`curl: (7) Failed to connect to ${hostn} port ${port} after 2 ms: Couldn't connect to server`,7);
  const page=(get(P.dst.S,'/var/www/html/index.html')||{}).c||'<h1>It works</h1>\n';const head=a.some(x=>/^-\w*I/.test(x));return {o:head?'HTTP/1.1 200 OK\nServer: nginx\nContent-Type: text/html\n':page}};
C.nc=(s,a)=>{if(!netOn(s))return ERR('nc: not available on this lab machine');const pos=a.filter(x=>!x.startsWith('-'));const [hn,pt]=pos;if(!hn||!pt)return ERR('usage: nc -zv HOST PORT');const R=netResolve(s,hn);if(R.err)return ERR(`nc: getaddrinfo for host "${hn}" port ${pt}: Name or service not known`,1);
  const P=netPath(s,R.ip);if(!P.ok)return ERR(`nc: connect to ${hn} port ${pt} (tcp) timed out: Operation now in progress`,1);const st=netPort(P.dst.S,+pt);
  return st==='open'?{e:`Connection to ${hn} (${R.ip}) ${pt} port [tcp/*] succeeded!\n`}:ERR(st==='refused'?`nc: connect to ${hn} (${R.ip}) port ${pt} (tcp) failed: Connection refused`:`nc: connect to ${hn} (${R.ip}) port ${pt} (tcp) timed out: Operation now in progress`,1)};
C.tracepath=C.traceroute=(s,a)=>{if(!netOn(s))return ERR('tracepath: not available on this lab machine');const t=a.filter(x=>!x.startsWith('-'))[0];const R=netResolve(s,t||'');if(R.err)return ERR(`tracepath: ${t}: Name or service not known`,2);const P=netPath(s,R.ip);
  const T=s.topo;const hip=n=>{const h=netAll(T).find(x=>x.name===n);return h?ip0(h.S.netcfg.ip):'?'};let o=' 1?: [LOCALHOST]                      pmtu 1500\n';(P.hops||[]).forEach((h,k)=>o+=` ${k+1}:  ${hip(h).padEnd(30)}0.${400+k*120}ms\n`);
  if(!P.ok)o+=` ${(P.hops||[]).length+1}:  no reply\n ${(P.hops||[]).length+2}:  no reply\n     Too many hops: pmtu 1500\n`;else o+='     Resume: pmtu 1500 hops '+P.hops.length+' back '+P.hops.length+'\n';return {o}};
const _ip8=C.ip;C.ip=(s,a,i,r)=>{if(!netOn(s)&&!s.netcfg)return _ip8(s,a,i,r);const c=s.netcfg;const sub=a[0]||'';
  if(/^r/.test(sub)){if(a[1]==='add'||a[1]==='replace'){if(!r)return ERR('RTNETLINK answers: Operation not permitted',2);const k=a.indexOf('via');if(a[2]==='default'&&k>0){c.gw=a[k+1];return {}}return ERR('(lab) supported: ip route add default via ADDRESS')}
    if(a[1]==='del'&&a[2]==='default'){if(!r)return ERR('RTNETLINK answers: Operation not permitted',2);c.gw=null;return {}}
    return {o:(c.gw?`default via ${c.gw} dev eth0\n`:'')+netIPs(s).map((ip,k)=>`${net24(ip)}.0/24 dev eth${k} proto kernel scope link src ${ip}\n`).join('')}}
  if(/^a/.test(sub)||sub==='')return {o:`1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n`+[c.ip,c.ip2].filter(Boolean).map((ip,k)=>`${k+2}: eth${k}: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    inet ${ip} brd ${net24(ip)}.255 scope global eth${k}\n`).join('')};
  return _ip8(s,a,i,r)};
/* ssh between the lab's machines; exit comes back */
const _ssh8=C.ssh;C.ssh=(s,a,i,r)=>{const tgt=(a.filter(x=>!x.startsWith('-'))[0]||'').replace(/^[^@]+@/,'');if(!s.topo||!tgt)return _ssh8(s,a,i,r);
  if(s.me!=='client')return ERR('(lab) type exit first to go back to your own machine, then ssh to the next one.');
  const R=netResolve(s,tgt);if(R.err)return ERR(`ssh: Could not resolve hostname ${tgt}: Name or service not known`,255);const P=netPath(s,R.ip);if(!P.ok)return ERR(`ssh: connect to host ${tgt} port 22: Connection timed out`,255);
  const st=netPort(P.dst.S,22);if(st!=='open')return ERR(`ssh: connect to host ${tgt} port 22: ${st==='refused'?'Connection refused':'Connection timed out'}`,255);
  const key=Object.keys(s.topo.hosts).find(k=>s.topo.hosts[k].sys===P.dst.S);s.remote=key;s._local={user:s.user,host:s.host,cwd:s.cwd};const D=P.dst.S;s.user=D.user;s.host=D.host;s.cwd=D.cwd;
  return {o:`Last login: Tue Dec 29 09:12:44 2026 from ${ip0(s.netcfg.ip)}\n[now on ${D.host}: type exit to go back]\n`}};
const _runLine8=runLine;runLine=function(s,line,nohist){if(!s.remote)return _runLine8(s,line,nohist);const t=line.trim();const D=s.topo.hosts[s.remote].sys;
  if(t==='exit'||t==='logout'){const h=D.host;s.remote=null;Object.assign(s,s._local);if(!nohist)s.hist.push(line);return `logout\nConnection to ${h} closed.\n`}
  const out=_runLine8(D,line,nohist);if(!nohist)s.hist.push('@'+s.remote+' '+line);s.user=D.user;s.cwd=D.cwd;return out};
