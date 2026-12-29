/* ==== 8.0: scripting workbench challenges ====
   Each challenge is a Bash script you write; tests run it inside the Real Linux VM.
   A test: args (array), optional stdin, optional setup (shell, run in an empty temp folder first),
   and expectations: out (exact stdout, trimmed), re (regex on stdout), err (regex on stderr), rc (exit code),
   after (a shell check that must exit 0). */
const WBENCH=[
{id:'wb-hello',d:4,t:'Hello, you',task:'Print "Hello, NAME!" using the first argument. With no argument, print "Hello, world!".',
 starter:'#!/bin/bash\n# $1 is the first argument\n',
 solve:'#!/bin/bash\necho "Hello, ${1:-world}!"\n',
 tests:[{args:['Ada'],out:'Hello, Ada!'},{args:[],out:'Hello, world!'},{args:['Grace Hopper'],out:'Hello, Grace Hopper!'}]},
{id:'wb-count',d:4,t:'Count the lines',task:'Print how many lines the file in $1 has (just the number). If the file does not exist, print an error to stderr and exit with code 1.',
 starter:'#!/bin/bash\n',
 solve:'#!/bin/bash\nif [ ! -f "$1" ]; then echo "no such file: $1" >&2; exit 1; fi\nwc -l < "$1" | tr -d " "\n',
 tests:[{setup:"printf 'a\\nb\\nc\\n' > f.txt",args:['f.txt'],out:'3'},{setup:': > empty.txt',args:['empty.txt'],out:'0'},{args:['missing.txt'],rc:1,err:'.',out:''}]},
{id:'wb-backup',d:4,t:'Make a backup copy',task:'Copy the file in $1 to $1.bak. If $1 is not a file, print "not found" to stderr and exit 2. Never overwrite an existing .bak: exit 3 instead.',
 starter:'#!/bin/bash\nset -euo pipefail\n',
 solve:'#!/bin/bash\nset -euo pipefail\nf=${1:-}\n[ -f "$f" ] || { echo "not found" >&2; exit 2; }\n[ -e "$f.bak" ] && exit 3\ncp -p "$f" "$f.bak"\n',
 tests:[{setup:'echo data > app.conf',args:['app.conf'],rc:0,after:'cmp app.conf app.conf.bak'},{args:['nope.conf'],rc:2,err:'not found'},{setup:'echo new > a.conf; echo old > a.conf.bak',args:['a.conf'],rc:3,after:'grep -q old a.conf.bak'},{setup:'echo x > "my file.txt"',args:['my file.txt'],rc:0,after:'[ -f "my file.txt.bak" ]'}]},
{id:'wb-disk',d:4,t:'Disk alert',task:'$1 is a file of lines like "/var 93". Print the mount point of every line whose number is over 80, one per line, in the same order.',
 starter:'#!/bin/bash\n',
 solve:"#!/bin/bash\nwhile read -r mnt pct; do\n  [ \"${pct:-0}\" -gt 80 ] && echo \"$mnt\"\ndone < \"$1\"\nexit 0\n",
 tests:[{setup:"printf '/ 41\\n/var 93\\n/home 81\\n/boot 80\\n' > df.txt",args:['df.txt'],out:'/var\n/home'},{setup:"printf '/ 10\\n' > ok.txt",args:['ok.txt'],out:'',rc:0}]},
{id:'wb-sum',d:4,t:'Add up a column',task:'$1 is a CSV file with a header row: name,team,hours. Print the total of the hours column.',
 starter:'#!/bin/bash\n',
 solve:"#!/bin/bash\nawk -F, 'NR>1 {s+=$3} END {print s+0}' \"$1\"\n",
 tests:[{setup:"printf 'name,team,hours\\nada,ops,5\\nbo,dev,7\\ncy,ops,3\\n' > h.csv",args:['h.csv'],out:'15'},{setup:"printf 'name,team,hours\\n' > none.csv",args:['none.csv'],out:'0'}]},
{id:'wb-topip',d:5,t:'Busiest visitor',task:'$1 is a web access log; the client IP is the first field. Print the IP that appears most often.',
 starter:'#!/bin/bash\n',
 solve:"#!/bin/bash\nawk '{print $1}' \"$1\" | sort | uniq -c | sort -rn | head -1 | awk '{print $2}'\n",
 tests:[{setup:"for i in 1 2 3; do echo '10.0.0.5 - - [29/Dec/2026] \"GET / HTTP/1.1\" 200'; done > a.log; echo '10.0.0.9 - - x' >> a.log; for i in 1 2 3 4; do echo '192.0.2.44 - - y' >> a.log; done",args:['a.log'],out:'192.0.2.44'}]},
{id:'wb-rename',d:4,t:'Rename the notes',task:'Rename every .txt file in the folder $1 to .md (keep the name), then print how many files you renamed. Names may contain spaces.',
 starter:'#!/bin/bash\n',
 solve:'#!/bin/bash\nn=0\nfor f in "$1"/*.txt; do\n  [ -e "$f" ] || continue\n  mv "$f" "${f%.txt}.md"; n=$((n+1))\ndone\necho "$n"\n',
 tests:[{setup:'mkdir d; touch d/a.txt d/"b c.txt" d/keep.log',args:['d'],out:'2',after:'[ -f d/a.md ] && [ -f "d/b c.md" ] && [ -f d/keep.log ] && ! ls d/*.txt 2>/dev/null'},{setup:'mkdir e',args:['e'],out:'0'}]},
{id:'wb-users',d:2,t:'Do these users exist?',task:'Read user names from standard input, one per line. For each, print "NAME yes" if it is in /etc/passwd, otherwise "NAME no".',
 starter:'#!/bin/bash\nwhile read -r name; do\n  :\ndone\n',
 solve:'#!/bin/bash\nwhile read -r name; do\n  if getent passwd "$name" >/dev/null; then echo "$name yes"; else echo "$name no"; fi\ndone\n',
 tests:[{stdin:'root\nnobody-here\n',out:'root yes\nnobody-here no'}]},
{id:'wb-retry',d:4,t:'Try again',task:'Run the command given as arguments ("$@"). If it fails, try again, up to 3 tries in total. Exit with the exit code of the last try.',
 starter:'#!/bin/bash\n',
 solve:'#!/bin/bash\nfor i in 1 2 3; do\n  "$@" && exit 0\n  rc=$?\ndone\nexit $rc\n',
 tests:[{setup:"printf '#!/bin/sh\\nn=$(cat c 2>/dev/null || echo 0); n=$((n+1)); echo $n > c; [ $n -ge 3 ]\\n' > flaky; chmod +x flaky",args:['./flaky'],rc:0,after:'[ "$(cat c)" = 3 ]'},{args:['false'],rc:1},{args:['true'],rc:0}]},
{id:'wb-rotate',d:5,t:'Rotate a big log',task:'If the file $1 is larger than $2 bytes, move it to $1.1 and create a new empty $1. Otherwise do nothing. Print "rotated" or "ok".',
 starter:'#!/bin/bash\n',
 solve:'#!/bin/bash\nsize=$(wc -c < "$1")\nif [ "$size" -gt "$2" ]; then mv "$1" "$1.1"; : > "$1"; echo rotated; else echo ok; fi\n',
 tests:[{setup:'head -c 2000 /dev/zero > app.log',args:['app.log','1000'],out:'rotated',after:'[ -f app.log.1 ] && [ ! -s app.log ]'},{setup:'echo small > s.log',args:['s.log','1000'],out:'ok',after:'[ ! -e s.log.1 ]'}]},
{id:'wb-fizz',d:4,t:'Loops: FizzBuzz',task:'Print the numbers 1 to $1, but print Fizz for multiples of 3, Buzz for multiples of 5, and FizzBuzz for both.',
 starter:'#!/bin/bash\nfor ((i=1; i<=$1; i++)); do\n  :\ndone\n',
 solve:'#!/bin/bash\nfor ((i=1; i<=$1; i++)); do\n  if (( i % 15 == 0 )); then echo FizzBuzz\n  elif (( i % 3 == 0 )); then echo Fizz\n  elif (( i % 5 == 0 )); then echo Buzz\n  else echo $i; fi\ndone\n',
 tests:[{args:['5'],out:'1\n2\nFizz\n4\nBuzz'},{args:['15'],re:'14\\nFizzBuzz$'}]},
{id:'wb-flags',d:4,t:'Options with getopts',task:'Accept -v (verbose) and -n NAME. Print "verbose=1 name=NAME" (verbose=0 without -v, name=none without -n). An unknown option exits with code 2.',
 starter:'#!/bin/bash\nverbose=0; name=none\nwhile getopts "" opt; do\n  :\ndone\n',
 solve:'#!/bin/bash\nverbose=0; name=none\nwhile getopts "vn:" opt; do\n  case $opt in\n    v) verbose=1 ;;\n    n) name=$OPTARG ;;\n    *) exit 2 ;;\n  esac\ndone\necho "verbose=$verbose name=$name"\n',
 tests:[{args:['-v','-n','web01'],out:'verbose=1 name=web01'},{args:[],out:'verbose=0 name=none'},{args:['-x'],rc:2}]},
{id:'wb-clean',d:2,t:'Clean old files',task:'Delete the regular files in the folder $1 that were last changed more than 7 days ago, and print each deleted name. Leave newer files and subfolders alone.',
 starter:'#!/bin/bash\n',
 solve:'#!/bin/bash\nfind "$1" -maxdepth 1 -type f -mtime +7 -print -delete\n',
 tests:[{setup:'mkdir t; touch t/new.log; touch -d "2020-01-01 00:00" t/old.log; mkdir t/sub; touch -d "2020-01-01 00:00" t/sub',args:['t'],re:'old\\.log',after:'[ ! -e t/old.log ] && [ -e t/new.log ] && [ -d t/sub ]'}]},
{id:'wb-guard',d:3,t:'A safe cleanup',task:'Empty the folder $1 (delete what is inside, keep the folder). Refuse with exit code 1 if $1 is empty, is "/", or is not a folder.',
 starter:'#!/bin/bash\n# Careful: rm -rf "$1"/* with an empty $1 would delete /*\n',
 solve:'#!/bin/bash\nd=${1:-}\nif [ -z "$d" ] || [ "$d" = / ] || [ ! -d "$d" ]; then echo "refusing" >&2; exit 1; fi\nfind "$d" -mindepth 1 -delete\n',
 tests:[{setup:'mkdir w; touch w/a w/.hidden; mkdir w/x',args:['w'],rc:0,after:'[ -d w ] && [ -z "$(ls -A w)" ]'},{args:[],rc:1},{args:['/'],rc:1,after:'[ -d /etc ]'},{args:['no-such-dir'],rc:1}]},
{id:'wb-ipcheck',d:4,t:'Valid IPv4?',task:'For each line on standard input, print "LINE valid" if it is an IPv4 address with four numbers from 0 to 255, otherwise "LINE invalid".',
 starter:'#!/bin/bash\n',
 solve:'#!/bin/bash\nwhile read -r ip; do\n  ok=invalid\n  if [[ $ip =~ ^([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})$ ]]; then\n    ok=valid; for n in "${BASH_REMATCH[@]:1}"; do (( 10#$n > 255 )) && ok=invalid; done\n  fi\n  echo "$ip $ok"\ndone\n',
 tests:[{stdin:'10.0.0.1\n256.1.1.1\n192.168.1\nabc\n255.255.255.255\n',out:'10.0.0.1 valid\n256.1.1.1 invalid\n192.168.1 invalid\nabc invalid\n255.255.255.255 valid'}]}
];
/* Builds the shell script that runs one challenge's tests in the VM. The VM reports exit codes, the "after"
   checks and the raw output; wbJudge (below) compares them with what the test expects. */
function wbB64(s){try{return btoa(unescape(encodeURIComponent(s)))}catch(e){return Buffer.from(s).toString('base64')}}
function wbUnB64(s){try{return decodeURIComponent(escape(atob(s)))}catch(e){try{return Buffer.from(s,'base64').toString()}catch(x){return ''}}}
function wbScript(W,code){const q=s=>"'"+String(s).replace(/'/g,"'\\''")+"'";
  let sh=`R=/tmp/wb; rm -rf $R; mkdir -p $R; echo ${q(wbB64(code.replace(/\r/g,'')))} | base64 -d > $R/script.sh; chmod +x $R/script.sh\n`;
  W.tests.forEach((t,i)=>{sh+=`T=$R/t${i}; mkdir -p $T; cd $T; ${t.setup?`( ${t.setup} ) >/dev/null 2>&1;`:''} `+
    `printf %s ${q(wbB64(t.stdin||''))} | base64 -d > $R/in${i}; timeout 5 bash $R/script.sh ${(t.args||[]).map(q).join(' ')} < $R/in${i} > $R/out${i} 2> $R/err${i}; rc=$?; af=1\n`+
    (t.after?`( ${t.after} ) >/dev/null 2>&1 || af=0\n`:'')+
    `echo "WB_TEST ${i} $rc $af $(head -c 4000 $R/out${i} | base64 | tr -d '\\n') $(head -c 2000 $R/err${i} | base64 | tr -d '\\n')"\n`});
  return sh+'echo WB_DONE\n'}
function wbJudge(W,raw){const res=W.tests.map(()=>({ok:false,why:'did not run',out:'',err:'',rc:null}));
  for(const line of String(raw).split('\n')){const m=line.match(/^WB_TEST (\d+) (\d+) ([01]) ?(\S*) ?(\S*)$/);if(!m)continue;const i=+m[1],t=W.tests[i];if(!t)continue;
    const out=wbUnB64(m[4]),err=wbUnB64(m[5]),rc=+m[2];const r={ok:true,why:'',out,err,rc};const trim=x=>x.replace(/\s+$/,'');
    if(rc===124){r.ok=false;r.why='took longer than 5 seconds'}
    else if(t.out!==undefined&&trim(out)!==t.out){r.ok=false;r.why='output'}
    else if(t.re&&!new RegExp(t.re).test(trim(out))){r.ok=false;r.why='output'}
    else if(t.err&&!new RegExp(t.err).test(err)){r.ok=false;r.why='error message'}
    else if(t.rc!==undefined&&rc!==t.rc){r.ok=false;r.why='exit code'}
    else if(m[3]!=='1'){r.ok=false;r.why='result'}
    res[i]=r}
  return res}
