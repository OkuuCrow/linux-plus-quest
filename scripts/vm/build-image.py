#!/usr/bin/env python3
"""Builds the small Linux image used by the app's "Real Linux" mode.

Input: the Alpine Linux x86 guest from the external-sandbox-v86 npm package (Apache-2.0 package; the
kernel, BusyBox, Bash and Alpine packages inside keep their own licences, listed in its images/licenses
and THIRD-PARTY-NOTICES). We keep its kernel and the Alpine userland, drop Python, Git, ripgrep, curl and
their libraries, add a tiny lab setup, and replace /init with one that gives a root shell on the serial port.

Usage: python3 scripts/vm/build-image.py PACKAGE_DIR OUT_DIR
  PACKAGE_DIR  the unpacked npm package (contains images/linux/bzimage and initrd.img)
  OUT_DIR      where bzimage, initrd.img, seabios.bin, vgabios.bin and NOTICE.txt are written
"""
import gzip, os, re, shutil, sys, subprocess, tempfile
sys.path.insert(0, os.path.dirname(__file__))
import cpio
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
E = cpio.read(gzip.open(os.path.join(src, 'images/linux/initrd.img')).read())
DROP = [r'^usr/lib/python3', r'^usr/lib/libpython', r'^usr/bin/python', r'^usr/bin/pydoc', r'^usr/bin/git', r'^usr/libexec/git-core', r'^usr/share/git-core',
        r'^usr/bin/rg$', r'^usr/lib/libsqlite', r'^usr/lib/libcurl', r'^usr/lib/libnghttp2', r'^usr/lib/libbrotli', r'^usr/lib/libcares', r'^usr/lib/libidn2',
        r'^usr/lib/libpsl', r'^usr/lib/libunistring', r'^usr/lib/libstdc\+\+', r'^usr/lib/libexpat', r'^usr/lib/libffi', r'^usr/lib/libmpdec', r'^usr/lib/libgdbm',
        r'^usr/lib/libbz2', r'^usr/lib/libpcre2', r'^usr/local/', r'^usr/share/terminfo/(?!v|x|l)', r'^usr/lib/libcryptsetup', r'^usr/lib/libdevmapper',
        r'^sbin/nlplug-findfs', r'^sbin/cryptsetup', r'^sbin/dmsetup', r'^etc/v86', r'^home/agent', r'^workspace']
keep = []
for e in E:
    n = e['name'].lstrip('./')
    if n == 'init' or any(re.search(p, n) for p in DROP): continue
    keep.append(e)
ino = max(e['ino'] for e in keep) + 1
def add(name, body, mode):
    global ino
    keep.append(dict(ino=ino, mode=mode, uid=0, gid=0, nlink=1, mtime=1798416000, dmaj=0, dmin=0, rmaj=0, rmin=0, name=name, body=body)); ino += 1
def text(name):
    for e in keep:
        if e['name'].lstrip('./') == name: return e
    return None
INIT = r'''#!/bin/sh
# Linux+ Quest practice VM: a real Alpine Linux userland in your browser or desktop app.
export PATH=/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin HOME=/root TERM=xterm-256color
mount -t proc proc /proc; mount -t sysfs sysfs /sys; mount -t devtmpfs devtmpfs /dev
mkdir -p /dev/pts /run /tmp /home/student /srv/www /var/log/app
mount -t devpts devpts /dev/pts; mount -t tmpfs -o mode=1777 tmpfs /tmp; mount -t tmpfs tmpfs /run
hostname lab01
ip link set lo up 2>/dev/null
grep -q '^student:' /etc/passwd || { echo 'student:x:1000:1000:Student:/home/student:/bin/bash' >> /etc/passwd; echo 'student:x:1000:' >> /etc/group; echo 'student:!::0:::::' >> /etc/shadow; }
chown 1000:1000 /home/student
printf 'Welcome to the Linux+ Quest practice VM.\nThis is a real Linux kernel (%s) with Alpine and BusyBox tools.\nYou are root. Nothing here can touch your computer, and a reload starts fresh.\nTry: uname -a, ls /etc, ps, free -m, df -h, ip addr, cat /proc/cpuinfo\n\n' "$(uname -r)" > /etc/motd
for i in 1 2 3; do echo "$(date '+%b %d %H:%M:%S') lab01 app[$((400+i))]: request $i ok" >> /var/log/app/app.log; done
echo "$(date '+%b %d %H:%M:%S') lab01 app[404]: ERROR database timeout" >> /var/log/app/app.log
echo '<h1>Practice site</h1>' > /srv/www/index.html
cat /etc/motd > /dev/ttyS0
# control channel for graded labs and the scripting workbench (second serial port, never shown in the terminal)
[ -e /dev/ttyS1 ] && setsid bash /usr/sbin/lpq-agent </dev/null >/dev/null 2>&1 &
printf '\033]0;LPQ_VM_READY\007' > /dev/ttyS0
cd /root
exec setsid sh -c 'exec bash -l </dev/ttyS0 >/dev/ttyS0 2>&1'
'''
add('init', INIT.encode(), 0o100755)
AGENT = r'''#!/bin/bash
# Linux+ Quest control agent: reads "ID BASE64" lines on /dev/ttyS1, runs each script as root with a time limit,
# and answers "@@LPQ ID BEGIN", the base64 output, and "@@LPQ ID END RC". Used by graded labs and the workbench.
stty -F /dev/ttyS1 raw -echo 2>/dev/null
exec 3<>/dev/ttyS1
printf '\n@@LPQ 0 READY\n' >&3
while IFS= read -r line <&3; do
  line=${line%$'\r'}; id=${line%% *}; b64=${line#* }
  [ -z "$id" ] && continue
  printf '%s' "$b64" | base64 -d > /tmp/.lpq-cmd 2>/dev/null
  out=$(cd /root && timeout 20 bash /tmp/.lpq-cmd 2>&1 </dev/null); rc=$?
  printf '\n@@LPQ %s BEGIN\n%s\n@@LPQ %s END %s\n' "$id" "$(printf '%s' "$out" | head -c 60000 | base64 | tr -d '\n')" "$id" "$rc" >&3
done
'''
add('usr/sbin/lpq-agent', AGENT.encode(), 0o100755)
add('usr/bin/sudo', b'#!/bin/sh\n# In this practice VM you are already root, so sudo just runs the command.\n[ $# -eq 0 ] && { echo "usage: sudo COMMAND"; exit 1; }\nexec "$@"\n', 0o100755)
add('root/.bashrc', b"PS1='\\[\\e[1;31m\\]\\u@\\h\\[\\e[0m\\]:\\[\\e[1;34m\\]\\w\\[\\e[0m\\]# '\nalias ll='ls -l'\n", 0o100644)
add('root/.bash_profile', b'[ -f ~/.bashrc ] && . ~/.bashrc\n', 0o100644)
data = gzip.compress(cpio.write(keep), 9, mtime=0)
open(os.path.join(out, 'initrd.img'), 'wb').write(data)
for f in ['bzimage', 'seabios.bin', 'vgabios.bin']: shutil.copy(os.path.join(src, 'images/linux', f), os.path.join(out, f))
lic = open(os.path.join(src, 'images/THIRD-PARTY-NOTICES.md')).read() if os.path.exists(os.path.join(src, 'images/THIRD-PARTY-NOTICES.md')) else ''
open(os.path.join(out, 'NOTICE.txt'), 'w').write('Linux+ Quest practice VM image\n\nBuilt by scripts/vm/build-image.py from the guest image in the external-sandbox-v86 npm package\n(https://github.com/prime-radiant-inc/external-sandbox-v86, Apache-2.0), which records the exact sources it was built from\nin images/sources.lock.json. Linux, BusyBox, Bash, musl and the Alpine packages are free software under their own licences\n(GPL-2.0, GPL-3.0, LGPL, MIT and others); source code is available from the Alpine Linux project (https://alpinelinux.org)\nand the upstream projects. SeaBIOS (LGPL-3.0) and the VGA BIOS come from the v86 project.\n\n' + lic)
print('initrd', len(data) // 1024, 'KB from', len(E), 'to', len(keep), 'entries')
