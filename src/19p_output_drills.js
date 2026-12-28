/* ==== 7.0: "Read the Signs" output drills ====
   D(id, objective, title, command, output, question, [right, wrong, wrong, wrong], explanation, [why each wrong option is wrong], evidence line(s))
   Evidence lines are 0-based indexes into the output: the line(s) that prove the answer. */
const OUTDRILLS=[];
(function(){const D=(id,ob,title,cmd,out,q,o,e,w,ev)=>OUTDRILLS.push({id,ob,d:+ob[0],title,cmd,out,q,o,a:0,e,w:[null,...w],ev,wrap:out.split('\n').some(l=>l.length>140)});
/* ---------- 1.1 basic concepts ---------- */
D('od-boot-default','1.1','Which target?','systemctl get-default; systemctl list-units --type=target --state=active | head -6',
`multi-user.target
  UNIT                  LOAD   ACTIVE SUB    DESCRIPTION
  basic.target          loaded active active Basic System
  getty.target          loaded active active Login Prompts
  local-fs.target       loaded active active Local File Systems
  multi-user.target     loaded active active Multi-User System
  network.target        loaded active active Network`,
'A user says the server "has no desktop". What does this output show?',
['It boots to text mode on purpose: the default target is multi-user.target','The display manager crashed during boot','graphical.target failed to load','The server is in rescue mode'],
'get-default printed multi-user.target, so no graphical login is started. systemctl set-default graphical.target would change that.',
['A crash would show a failed unit; nothing here failed.','graphical.target is simply not requested; it did not fail.','Rescue mode would show rescue.target, not multi-user.target.'],[0]);
D('od-fhs-du','1.1','Where did the space go?','sudo du -xh --max-depth=1 / | sort -h | tail -5',
`812M	/usr
1.1G	/opt
2.4G	/home
14G	/var
19G	/`,
'Which folder should you look in first to free space, and what usually lives there?',
['/var, which holds logs, caches, spools and databases that grow over time','/usr, which holds user home folders','/opt, which holds temporary files','/home, because it is the largest'],
'/var is 14 of the 19 GB. It holds data that changes and grows: /var/log, /var/cache, /var/lib (databases, containers) and mail spools.',
['/usr holds installed programs, and at 812M it is small here. Homes are in /home.','/opt holds add-on software; temporary files are in /tmp and /var/tmp.','/home is 2.4G, far smaller than /var.'],[3]);
D('od-cmdline','1.1','Boot parameters','cat /proc/cmdline',
`BOOT_IMAGE=(hd0,gpt2)/vmlinuz-5.14.0-503.15.1.el9_5.x86_64 root=/dev/mapper/rl-root ro resume=/dev/mapper/rl-swap rd.lvm.lv=rl/root rd.lvm.lv=rl/swap rhgb quiet`,
'What does this tell you about how the system booted?',
['The root filesystem is an LVM volume (rl/root) mounted read-only at first, then remounted','The system booted from the network with PXE','SELinux is disabled','The kernel was booted in single-user mode'],
'root=/dev/mapper/rl-root and rd.lvm.lv=rl/root show root on LVM. "ro" mounts it read-only for the early check; systemd remounts it read-write later.',
['A PXE boot would not load the kernel from (hd0,gpt2), the local disk.','selinux=0 or enforcing=0 would appear if SELinux were turned off on the command line.','Single-user mode would show "single", "1" or systemd.unit=rescue.target.'],[0]);
/* ---------- 1.2 devices ---------- */
D('od-lspci-driver','1.2','Is the driver loaded?','lspci -k -s 03:00.0',
`03:00.0 Ethernet controller: Intel Corporation I210 Gigabit Network Connection (rev 03)
	Subsystem: Super Micro Computer Inc Device 1533
	Kernel modules: igb`,
'The new network card shows no interface in ip link. What does this output tell you?',
['No driver is bound to the card: there is no "Kernel driver in use" line, so load igb with modprobe','The card is broken','The igb driver is in use but the cable is unplugged','The card needs a firmware update first'],
'"Kernel modules" lists drivers that COULD handle it. Without a "Kernel driver in use" line, none is attached. sudo modprobe igb usually fixes it.',
['Broken hardware would normally not be listed with a correct vendor and model.','If igb were in use, lspci -k would say "Kernel driver in use: igb".','Nothing here points to firmware.'],[2]);
D('od-dmesg-usb','1.2','What did you plug in?','dmesg -T | tail -6',
`[Mon Dec 28 10:02:11 2026] usb 2-1: new SuperSpeed USB device number 3 using xhci_hcd
[Mon Dec 28 10:02:11 2026] usb 2-1: New USB device found, idVendor=0781, idProduct=5581, bcdDevice= 1.00
[Mon Dec 28 10:02:11 2026] usb-storage 2-1:1.0: USB Mass Storage device detected
[Mon Dec 28 10:02:12 2026] scsi 6:0:0:0: Direct-Access     SanDisk  Ultra            1.00 PQ: 0 ANSI: 6
[Mon Dec 28 10:02:12 2026] sd 6:0:0:0: [sdc] 60063744 512-byte logical blocks: (30.8 GB/28.6 GiB)
[Mon Dec 28 10:02:12 2026]  sdc: sdc1`,
'Which device name should you use to mount the stick\'s partition?',
['/dev/sdc1','/dev/sd6','/dev/usb2-1','/dev/scsi6'],
'The kernel named the disk sdc and found one partition, sdc1. Mount the partition, not the whole disk.',
['There is no sd6; "6:0:0:0" is the SCSI address.','USB bus addresses are not device files.','SCSI host numbers are not device files either.'],[4,5]);
D('od-lsmod-nouveau','1.2','Which GPU driver?','lsmod | grep -E "^(nvidia|nouveau)"; glxinfo -B | grep "OpenGL renderer"',
`nouveau              3096576  12
OpenGL renderer string: NV107`,
'A gamer installed the NVIDIA driver, but performance is poor. What is happening?',
['The open nouveau driver is still in use; the nvidia module is not loaded','The NVIDIA driver is working correctly','Graphics are being drawn by the CPU (software rendering)','The GPU is overheating'],
'Only nouveau is loaded and it is the renderer. Blacklist nouveau, rebuild the initramfs, and reboot so the nvidia module can load.',
['No nvidia line appears in lsmod.','Software rendering would show llvmpipe as the renderer.','Nothing about temperature is shown.'],[0]);
/* ---------- 1.3 storage ---------- */
D('od-df-inodes','1.3','Disk full?','df -h /var; df -i /var',
`Filesystem      Size  Used Avail Use% Mounted on
/dev/sdb1        50G   21G   27G  44% /var
Filesystem      Inodes   IUsed IFree IUse% Mounted on
/dev/sdb1      3276800 3276800     0  100% /var`,
'New files in /var fail with "No space left on device". Why?',
['All inodes are used: millions of small files, even though space is free','The disk is 100% full of data','The filesystem is mounted read-only','The user has hit a disk quota'],
'df -h shows 27G free, but df -i shows 0 free inodes. Find the folder with huge numbers of files (sessions, cache, mail queue) and clean it.',
['df -h shows only 44% used.','A read-only mount gives "Read-only file system", a different error.','Quota errors say "Disk quota exceeded".'],[3]);
D('od-lsblk-unmounted','1.3','The new disk','lsblk -f',
`NAME        FSTYPE      FSVER    LABEL UUID                                   FSAVAIL FSUSE% MOUNTPOINTS
sda
├─sda1      vfat        FAT32          7A1C-3F0B                               591.8M     1% /boot/efi
├─sda2      xfs                        5d1e2b8f-6b8e-4c1f-9e7a-1c2d3e4f5a6b    712.4M    27% /boot
└─sda3      LVM2_member LVM2 001       Jc3kX9-aaaa-bbbb-cccc-dddd-eeee-ffff
  ├─rl-root xfs                        0f0e0d0c-1111-2222-3333-444455556666     31.2G    37% /
  └─rl-swap swap        1              aa11bb22-cc33-dd44-ee55-ff6677889900                [SWAP]
sdb`,
'You must use the second disk for /data. What is its state?',
['sdb has no partitions and no filesystem yet','sdb is already mounted at /','sdb is part of the LVM volume group','sdb is the swap disk'],
'sdb has no children, no FSTYPE and no mount point. Partition it (or add it to LVM), make a filesystem, then mount it.',
['/ is mounted from rl-root on sda3.','Only sda3 is an LVM2_member.','Swap is rl-swap on sda3.'],[7]);
D('od-mdstat','1.3','RAID health','cat /proc/mdstat',
`Personalities : [raid1]
md0 : active raid1 sdc1[1] sdb1[0](F)
      976630464 blocks super 1.2 [2/1] [_U]
      bitmap: 3/8 pages [12KB], 65536KB chunk

unused devices: <none>`,
'What is the state of md0?',
['Degraded: sdb1 has failed (F) and only one mirror member is working','Healthy: both disks are up','Rebuilding onto a new disk','Stopped'],
'[2/1] means 2 members expected, 1 working, and [_U] shows the first one down. (F) marks sdb1 as failed: remove it, replace the disk and mdadm --add the new one.',
['Healthy would be [2/2] [UU].','A rebuild shows a "recovery = 37.5%" progress line.','It says "active", so it is running.'],[1,2]);
D('od-findmnt-verify','1.3','Check fstab before reboot','sudo findmnt --verify',
`/data
   [E] unreachable source: UUID=7d1c90aa-23f1-4a5c-8f10-b6c0d2e8a913
   [W] recommended root FS passno is 1 (current is 2)
/backup
   [E] unknown filesystem type 'ext5'

0 parse errors, 2 errors, 1 warning`,
'What will happen at the next boot if nothing is changed?',
['Boot will likely stop in emergency mode because of the bad /data and /backup lines','Nothing; findmnt warnings are harmless','Only /backup will be skipped, quietly','The system will reformat /data'],
'An unreachable UUID and a non-existent filesystem type (ext5) are errors. Without nofail, a failed mount blocks boot. Fix the UUID (blkid) and the type (ext4).',
['These are [E] errors, not just warnings.','Without nofail, a failed mount is not quiet.','Linux never reformats disks because of fstab.'],[1,4]);
/* ---------- 1.4 networking config ---------- */
D('od-ip-apipa','1.4','No address?','ip -br addr; ip route',
`lo               UNKNOWN        127.0.0.1/8 ::1/128
ens192           UP             169.254.47.12/16 fe80::250:56ff:fe8a:1b2c/64`,
'The server cannot reach anything. What is the most likely cause?',
['DHCP failed: 169.254.x.x is a self-assigned address and there is no default route','The DNS server is down','The firewall blocks outgoing traffic','The interface is administratively down'],
'169.254.0.0/16 is link-local, used when DHCP gets no answer, and ip route printed nothing (no default gateway). Check the DHCP server or set a static address.',
['DNS would not stop pinging IP addresses, and the real problem is the missing address.','The address and routes are wrong before any firewall matters.','The interface is UP.'],[1]);
D('od-ss-localhost','1.4','Listening where?','sudo ss -tlnp',
`State   Recv-Q  Send-Q   Local Address:Port    Peer Address:Port  Process
LISTEN  0       128            0.0.0.0:22           0.0.0.0:*      users:(("sshd",pid=880,fd=3))
LISTEN  0       511          127.0.0.1:3000         0.0.0.0:*      users:(("node",pid=4410,fd=21))
LISTEN  0       128               [::]:22              [::]:*      users:(("sshd",pid=880,fd=4))`,
'Other machines cannot reach the app on port 3000. Why?',
['The app only listens on 127.0.0.1, so it accepts local connections only','sshd is blocking port 3000','The app is not running','Port 3000 is IPv6 only'],
'127.0.0.1:3000 means loopback only. Configure the app to bind to 0.0.0.0 (or the server address) and open the firewall port.',
['sshd only listens on 22.','node is listening (pid 4410).','The 3000 line is IPv4 loopback; there is no IPv6 listener for it.'],[2]);
D('od-resolv-stub','1.4','Which DNS server?','cat /etc/resolv.conf | grep -v "^#"; resolvectl dns',
`nameserver 127.0.0.53
options edns0 trust-ad
search corp.example.com
Global:
Link 2 (ens192): 10.0.0.10 10.0.0.11`,
'Which servers actually answer this machine\'s DNS queries?',
['10.0.0.10 and 10.0.0.11, through the systemd-resolved stub at 127.0.0.53','127.0.0.53, a DNS server on the internet','There are no DNS servers configured','corp.example.com'],
'127.0.0.53 is the local systemd-resolved stub. resolvectl shows the real upstream servers for the interface.',
['127.0.0.53 is a local address, not an internet server.','Two servers are listed for ens192.','corp.example.com is the search domain, not a server.'],[4]);
D('od-nmcli-dev','1.4','Which connection?','nmcli device status',
`DEVICE  TYPE      STATE                   CONNECTION
ens192  ethernet  connected               ens192
ens224  ethernet  disconnected            --
lo      loopback  connected (externally)  lo`,
'You plugged a second cable into ens224. Why has it no address?',
['No connection profile is active on ens224; create or bring up one with nmcli','ens224 is unmanaged by NetworkManager','The cable is faulty','ens224 is a loopback device'],
'"disconnected" with no CONNECTION means NetworkManager manages it but no profile is up. nmcli con add type ethernet ifname ens224 (or nmcli dev connect ens224).',
['Unmanaged devices show STATE "unmanaged".','A missing cable shows "unavailable".','ens224 is ethernet.'],[2]);
/* ---------- 1.5 shell operations ---------- */
D('od-path','1.5','Command not found','echo $PATH; ls -l ~/bin/deploy',
`/usr/local/bin:/usr/bin:/bin:/usr/local/sbin:/usr/sbin
-rwxr-xr-x. 1 sam sam 412 Dec 28 09:40 /home/sam/bin/deploy`,
'Typing "deploy" gives "command not found". Why?',
['~/bin is not in PATH','The script is not executable','The script belongs to another user','deploy is a reserved word'],
'The shell only searches folders in PATH. Add export PATH="$HOME/bin:$PATH" to ~/.bashrc, or run ~/bin/deploy.',
['It has rwx for the owner.','sam owns it, and others can execute it too.','deploy is not a shell keyword.'],[0]);
D('od-redirect','1.5','Where did the errors go?','./backup.sh > backup.log; echo "exit=$?"; wc -l backup.log',
`tar: /srv/missing: Cannot stat: No such file or directory
tar: Exiting with failure status due to previous errors
exit=2
0 backup.log`,
'Why are the error messages on the screen and not in backup.log?',
['Only stdout was redirected; errors go to stderr. Use > backup.log 2>&1','The log file is read-only','tar does not print errors','backup.log was deleted after writing'],
'> redirects file descriptor 1 (stdout). tar writes errors to descriptor 2 (stderr), which still points at the terminal.',
['A read-only file would give "Permission denied".','tar did print errors, to stderr.','wc shows the file exists with 0 lines.'],[0,1,3]);
D('od-history-alias','1.5','What really ran?','type ls rm; alias | grep rm',
`ls is aliased to \`ls --color=auto'
rm is aliased to \`rm -i'
alias rm='rm -i'`,
'Why does rm ask "remove regular file?" before every file for this user?',
['rm is an alias for rm -i (interactive)','rm is a shell builtin','The files are immutable','SELinux forces confirmation'],
'type shows the alias. Use \\rm or command rm to skip it once, or remove the alias from ~/.bashrc.',
['rm is a program in /usr/bin, here hidden behind an alias.','Immutable files cannot be removed at all, even after you confirm.','SELinux never asks questions.'],[1]);
/* ---------- 1.6 backup ---------- */
D('od-tar-list','1.6','What is in the backup?','tar -tvzf etc-backup.tar.gz | head -4',
`drwxr-xr-x root/root         0 2026-12-27 02:30 etc/
-rw-r--r-- root/root        37 2026-12-27 02:30 etc/hostname
-rw-r--r-- root/root       667 2026-12-27 02:30 etc/fstab
-rw------- root/root      1240 2026-12-27 02:30 etc/shadow`,
'If you extract this archive while in /, where will the files go?',
['Into /etc, because the paths are stored relative (etc/...) to the current folder','Into /tmp','Into the home folder of the user who made the archive','Nowhere; tar -t extracts nothing and the archive is broken'],
'tar strips the leading / when creating, so paths start with etc/. Extracting in / writes /etc/... Extract into a test folder first with -C /tmp/restore.',
['tar extracts relative to the current folder unless -C is given.','The original user does not matter.','-t only lists; the archive itself is fine.'],[1]);
D('od-rsync-dry','1.6','What will rsync do?','rsync -avn --delete /srv/www/ backup:/srv/www/',
`sending incremental file list
deleting old/index.bak
deleting old/
css/site.css
index.html

sent 312 bytes  received 45 bytes  714.00 bytes/sec
total size is 18,204  speedup is 50.99 (DRY RUN)`,
'What happens if you run the same command without -n?',
['old/ is deleted on the backup, and two changed files are copied','Nothing, because it is a dry run','Every file on the backup is deleted','Only old/index.bak is copied'],
'-n is a dry run. Without it, --delete removes files that no longer exist in the source, and changed files are sent.',
['Removing -n is exactly what makes it run.','Only files missing from the source are deleted.','old/index.bak is DELETED, not copied.'],[1,2,3,4]);
/* ---------- 1.7 virtualization ---------- */
D('od-virsh-list','1.7','VM states','virsh list --all',
` Id   Name      State
--------------------------
 1    web01     running
 3    db01      paused
 -    test01    shut off`,
'Why is db01 not responding, even though it is not shut off?',
['It is paused: its CPUs are stopped until you run virsh resume db01','It has crashed and must be reinstalled','It is booting','It has no network card'],
'Paused VMs keep their memory but do not run. Check why it paused (for example a full host disk), then virsh resume.',
['A crash shows "crashed" or "shut off".','Booting VMs show "running".','State says nothing about network cards.'],[3]);
D('od-qemu-img','1.7','Disk image','qemu-img info /var/lib/libvirt/images/app1.qcow2',
`image: /var/lib/libvirt/images/app1.qcow2
file format: qcow2
virtual size: 40 GiB (42949672960 bytes)
disk size: 1.2 GiB
backing file: app-base.qcow2
backing file format: qcow2`,
'What happens if someone edits app-base.qcow2 directly?',
['app1.qcow2 can be corrupted, because it only stores changes on top of the base','Nothing; overlays are independent copies','app1 gets the changes automatically and safely','The base image grows to 40 GiB'],
'app1 is an overlay: it reads unchanged blocks from app-base.qcow2. Changing the base under it breaks that relationship.',
['It is not a copy: disk size is only 1.2 GiB.','Changes do not merge safely.','Virtual size is unrelated to editing the base.'],[4]);
/* ---------- 2.1 files ---------- */
D('od-stat-times','2.1','When did it change?','stat -c "%n %A %U  modify=%y  change=%z" /etc/sudoers.d/90-extra',
`/etc/sudoers.d/90-extra -r--r----- root  modify=2026-11-02 08:00:00  change=2026-12-28 03:14:07`,
'An audit asks when this file was last touched. What does the output suggest?',
['Its content looks old, but its metadata changed at 03:14 today; the old mtime could have been set by hand','It has not been changed since November','It was created at 03:14 today','It was only read at 03:14'],
'mtime (modify) can be set with touch -d, but ctime (change) cannot be set by hand. A recent ctime with an old mtime is worth investigating.',
['ctime shows a change today.','ctime is not creation time.','Reading changes atime, not ctime.'],[0]);
D('od-ls-types','2.1','What kind of file?','ls -l /run/docker.sock /dev/sda /dev/tty1 /tmp/fifo1 /usr/bin/python3',
`srw-rw----. 1 root docker      0 Dec 28 08:01 /run/docker.sock
brw-rw----. 1 root disk    8,  0 Dec 28 08:01 /dev/sda
crw--w----. 1 root tty     4,  1 Dec 28 08:01 /dev/tty1
prw-r--r--. 1 sam  sam         0 Dec 28 09:30 /tmp/fifo1
lrwxrwxrwx. 1 root root        9 Nov 12 10:00 /usr/bin/python3 -> python3.9`,
'Which line is a named pipe?',
['/tmp/fifo1','/run/docker.sock','/dev/tty1','/usr/bin/python3'],
'The first letter gives the type: p is a named pipe (FIFO). s is a socket, b block, c character, l symlink.',
['s means socket.','c means character device.','l means symbolic link.'],[3]);
D('od-find-perm','2.1','World-writable files','sudo find /srv -xdev -type f -perm -0002 -ls',
`  2097331      4 -rw-rw-rw-   1 www-data www-data      912 Dec 20 11:02 /srv/www/uploads/config.php
  2097540      4 -rwxrwxrwx   1 root     root          233 Dec 21 09:10 /srv/scripts/cleanup.sh`,
'Why is cleanup.sh the more serious finding?',
['Anyone can change a script that root may run (for example from cron)','It is larger than config.php','It belongs to www-data','It is in /srv/scripts'],
'-perm -0002 finds files writable by others. A root-owned script that anyone can edit is a privilege-escalation risk. chmod 755 or 700 it.',
['It is smaller (233 bytes).','It belongs to root.','The folder name is not the risk.'],[1]);
/* ---------- 2.2 accounts ---------- */
D('od-chage','2.2','Password aging','sudo chage -l priya',
`Last password change					: password must be changed
Password expires					: password must be changed
Password inactive					: password must be changed
Account expires						: Jan 31, 2027
Minimum number of days between password change		: 1
Maximum number of days between password change		: 90
Number of days of warning before password expires	: 14`,
'What will happen when priya next logs in?',
['She must choose a new password; the account itself stays valid until Jan 31, 2027','She is locked out permanently','Her account has expired','Nothing; the settings are defaults'],
'"password must be changed" means the last-change date was set to 0 (chage -d 0). The account expiry is a separate date.',
['Must-change is not a lock.','The account expires in January, not now.','A forced change is not the default.'],[0,3]);
D('od-passwd-S','2.2','Locked?','sudo passwd -S bob; sudo faillock --user bob',
`bob PS 2026-12-01 0 90 7 -1 (Password set, SHA512 crypt.)
bob:
When                Type  Source                                           Valid
2026-12-28 08:01:10 RHOST 10.0.1.33                                            V
2026-12-28 08:01:15 RHOST 10.0.1.33                                            V
2026-12-28 08:01:22 RHOST 10.0.1.33                                            V`,
'Bob\'s correct password is refused. Why?',
['pam_faillock locked him after three failed attempts; the password itself is fine','His password is locked with passwd -l','His password has expired','His shell is /sbin/nologin'],
'passwd -S shows PS (password set), not L/LK. faillock lists three valid failures, which hit the deny limit. faillock --user bob --reset clears it.',
['A passwd lock shows L or LK.','Expiry would be shown by chage, and here the password is set and recent.','Nothing here shows his shell.'],[0,3,4,5]);
D('od-getent-user','2.2','Where is the user?','getent passwd jdoe; grep jdoe /etc/passwd; echo "grep exit=$?"',
`jdoe:*:1834600501:1834600513:Jane Doe:/home/jdoe:/bin/bash
grep exit=1`,
'Where does the account jdoe come from?',
['A directory service (such as AD through SSSD), not the local /etc/passwd file','It does not exist','It was deleted from /etc/passwd but is cached by grep','It is a system account'],
'getent follows nsswitch.conf and finds jdoe, but grep finds no line in /etc/passwd. The large UID also points to SSSD ID mapping.',
['getent found it.','grep does not cache anything.','System accounts have small UIDs, below 1000.'],[0,1]);
/* ---------- 2.3 processes ---------- */
D('od-ps-zombie','2.3','Strange processes','ps -eo pid,ppid,stat,cmd | grep -E "PID|defunct"',
`    PID    PPID STAT CMD
   7712    7701 Z    [worker] <defunct>
   7713    7701 Z    [worker] <defunct>
   7714    7701 Z    [worker] <defunct>`,
'How do you get rid of these entries?',
['Fix or restart the parent process 7701, which is not collecting its children','kill -9 each zombie PID','Reboot is the only option','Run renice on them'],
'Z means zombie: the child has already exited, and its parent has not read its exit status. Killing the zombie does nothing; ending or fixing the parent lets init clean them up.',
['Zombies are already dead; signals do nothing.','Restarting the parent is enough.','A dead process has no CPU priority to change.'],[1,2,3]);
D('od-top-load','2.3','Busy server','top -b -n1 | head -8',
`top - 10:14:02 up 12 days,  3:01,  2 users,  load average: 3.92, 3.70, 2.11
Tasks: 212 total,   2 running, 210 sleeping,   0 stopped,   0 zombie
%Cpu(s): 97.8 us,  1.9 sy,  0.0 ni,  0.3 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   7771.4 total,   2034.1 free,   3880.2 used,   1857.1 buff/cache
MiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   3612.0 avail Mem

    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
   4410 alice     20   0  812344 120456  10440 R 389.6   1.5  41:02.17 python3`,
'This server has 4 CPUs. What is the problem?',
['CPU: python3 (PID 4410) is using almost all 4 cores in user space','Memory: the server is swapping heavily','Disk: processes are waiting on I/O','The hypervisor is stealing CPU time'],
'97.8% us with 0.3% idle and a load near 4 on 4 CPUs is a CPU bottleneck. One process uses 389% (nearly 4 cores). renice it or find out why.',
['Swap is unused and 3.6 GiB is available.','wa is 0.0.','st is 0.0.'],[2,7]);
D('od-crontab','2.3','When does it run?','crontab -l',
`# m h dom mon dow command
*/15 * * * * /usr/local/bin/sync.sh
30 2 * * 1-5 /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1
0 0 1 * * /usr/local/bin/report.sh`,
'When does backup.sh run?',
['02:30 on weekdays (Monday to Friday)','Every 30 minutes','At 02:30 on the 1st to 5th of each month','At 30 past every hour'],
'Fields: minute 30, hour 2, any day of month, any month, day of week 1-5 (Mon-Fri).',
['That would be */30 in the minute field.','1-5 is in the day-of-WEEK field, not day of month.','The hour field is 2, not *.'],[2]);
/* ---------- 2.4 software ---------- */
D('od-dnf-nothing','2.4','Install fails','sudo dnf install monitoring-agent',
`Last metadata expiration check: 0:12:44 ago on Mon 28 Dec 2026 09:10:02 AM EST.
Error:
 Problem: conflicting requests
  - nothing provides perl(JSON::XS) needed by monitoring-agent-4.2-1.el9.noarch
(try to add '--skip-broken' to skip uninstallable packages or '--nobest' to use not only best candidate packages)`,
'What is the right fix?',
['Enable the repository that provides perl(JSON::XS), such as CRB or EPEL','Run with --skip-broken and carry on','Download the RPM and install it with rpm --nodeps','Run dnf clean all'],
'A dependency is missing from the enabled repos. On RHEL-family systems that is often CodeReady Builder (CRB) or EPEL.',
['--skip-broken would just skip the agent.','--nodeps installs a broken package.','Metadata is fresh (12 minutes old); cleaning it changes nothing.'],[3]);
D('od-rpm-qf','2.4','Who owns this file?','rpm -qf /usr/sbin/httpd; rpm -V httpd',
`httpd-2.4.62-1.el9.x86_64
S.5....T.  c /etc/httpd/conf/httpd.conf`,
'What does the rpm -V line tell you?',
['httpd.conf (a config file) was changed: size, checksum and time differ from the package','The httpd binary was tampered with','The package is not installed','The file permissions are wrong'],
'S = size, 5 = checksum, T = modification time. The c marks a config file, which admins are expected to edit. The binary is not listed, so it matches.',
['Only the config file is listed.','rpm -qf found the package.','M would indicate a mode (permission) change.'],[1]);
D('od-apt-policy','2.4','Which version will install?','apt policy nginx',
`nginx:
  Installed: (none)
  Candidate: 1.26.2-1~noble
  Version table:
     1.26.2-1~noble 500
        500 https://nginx.org/packages/ubuntu noble/main amd64 Packages
     1.24.0-2ubuntu7.1 500
        500 http://archive.ubuntu.com/ubuntu noble-updates/main amd64 Packages`,
'Which nginx will "apt install nginx" install, and from where?',
['1.26.2 from the nginx.org repository, because it is the higher version at equal priority','1.24.0 from Ubuntu, because official repos always win','Neither; there is a conflict','The newest from Snap'],
'Both sources have priority 500, so apt picks the highest version: the candidate line says 1.26.2.',
['Official repos do not automatically win at equal priority.','apt chose a candidate; there is no conflict.','apt does not install snaps here.'],[2]);
/* ---------- 2.5 systemd ---------- */
D('od-status-failed','2.5','Why did it fail?','systemctl status app.service',
`× app.service - Team app
     Loaded: loaded (/etc/systemd/system/app.service; enabled; preset: disabled)
     Active: failed (Result: exit-code) since Mon 2026-12-28 09:51:03 EST; 8s ago
    Process: 9921 ExecStart=/usr/bin/node /srv/app.js (code=exited, status=1/FAILURE)
   Main PID: 9921 (code=exited, status=1/FAILURE)
Dec 28 09:51:03 web01 node[9921]: Error: Cannot find module '/srv/app.js'
Dec 28 09:51:03 web01 systemd[1]: app.service: Failed with result 'exit-code'.`,
'What is wrong?',
['The program file /srv/app.js does not exist where the unit expects it','systemd needs daemon-reload','The service is masked','The service is not enabled'],
'The journal line shows node cannot find /srv/app.js. Fix the path in ExecStart= (then daemon-reload) or put the file back.',
['A stale unit gives a "changed on disk" warning, not this error.','Masked units show "masked" in Loaded.','Loaded says "enabled".'],[5]);
D('od-timers','2.5','Did the backup run?','systemctl list-timers backup.timer',
`NEXT                        LEFT    LAST                        PASSED  UNIT         ACTIVATES
Tue 2026-12-29 02:30:00 EST 16h left Mon 2026-12-28 02:30:01 EST 7h ago  backup.timer backup.service`,
'Did backup.service run last night, and where do you see whether it succeeded?',
['It was started at 02:30:01; check journalctl -u backup.service for the result','It has never run','The timer is disabled','It runs every 16 hours'],
'LAST shows when the timer fired. Whether the job succeeded is in the service\'s own log or systemctl status backup.service.',
['LAST has a time, so it ran.','A disabled timer would not show a NEXT time.','LEFT is the time until the next run.'],[1]);
D('od-blame','2.5','Slow boot','systemd-analyze blame | head -4',
`30.112s app.service
 8.104s NetworkManager-wait-online.service
 1.233s dnf-makecache.service
  812ms firewalld.service`,
'Which unit is the first one to investigate for the slow boot?',
['app.service, which took 30 seconds to start','firewalld.service','dnf-makecache.service','systemd-analyze itself'],
'blame lists units by start-up time. 30.1 s stands out (often a start timeout). systemd-analyze critical-chain confirms whether it delayed the boot target.',
['firewalld took under a second.','1.2 s is minor.','systemd-analyze is a reporting tool, not a unit.'],[0]);
/* ---------- 2.6 containers ---------- */
D('od-podman-ps','2.6','Container exited','podman ps -a --format "table {{.Names}} {{.Status}} {{.Ports}}"',
`NAMES   STATUS                     PORTS
web     Up 3 hours                 0.0.0.0:8080->80/tcp
db      Exited (1) 2 minutes ago`,
'What is the first command to run to find out why db stopped?',
['podman logs db','podman rmi db','podman start --all','podman network prune'],
'Exited (1) means the main process failed. podman logs shows its output, usually the reason (for example a missing password variable).',
['rmi removes images.','Starting it again without the cause repeats the failure.','Pruning networks is unrelated.'],[2]);
D('od-inspect-mounts','2.6','Where is the data?','podman inspect db --format "{{range .Mounts}}{{.Type}} {{.Source}} -> {{.Destination}}{{println}}{{end}}"',
`volume /home/sam/.local/share/containers/storage/volumes/pgdata/_data -> /var/lib/postgresql/data`,
'If you remove and recreate the db container with the same -v pgdata:..., what happens to the data?',
['It is kept: it lives in the named volume pgdata, not in the container','It is lost with the container','It moves to /tmp','It is copied into the image'],
'Named volumes outlive containers. Removing the volume itself (podman volume rm pgdata) would delete the data.',
['Only the writable layer is lost; this data is in a volume.','Nothing moves to /tmp.','Volumes are never baked into images.'],[0]);
/* ---------- 3.1 authentication ---------- */
D('od-klist','3.1','Kerberos login fails','klist; date; chronyc tracking | grep "System time"',
`klist: No credentials cache found (filename: /tmp/krb5cc_1834600501)
Mon Dec 28 10:31:55 AM EST 2026
System time     : 412.881305 seconds fast of NTP time`,
'Domain logins fail on this server only. What is the likely cause?',
['The clock is about 7 minutes off, beyond Kerberos\'s 5-minute tolerance','The user has no home folder','SELinux is blocking SSH','The DNS server is down'],
'Kerberos rejects tickets when clocks differ by more than about 5 minutes. chronyc makestep and a working NTP source fix it.',
['A missing home folder does not stop authentication.','SELinux denials would appear in the audit log.','The output says nothing about DNS.'],[2]);
D('od-pam-stack','3.1','Read the PAM stack','grep "^auth" /etc/pam.d/system-auth',
`auth        required      pam_env.so
auth        required      pam_faillock.so preauth silent
auth        sufficient    pam_unix.so try_first_pass nullok
auth        sufficient    pam_sss.so use_first_pass
auth        required      pam_faillock.so authfail
auth        required      pam_deny.so`,
'A local user types the correct password. Which module ends the auth stack with success?',
['pam_unix.so, because it is sufficient and nothing required has failed','pam_sss.so','pam_deny.so','pam_env.so'],
'sufficient means: if it succeeds and no earlier required module failed, stop with success. Local passwords are checked by pam_unix.',
['pam_sss is only reached if pam_unix fails.','pam_deny always fails; it is reached only if nothing succeeded.','pam_env sets environment variables; it does not authenticate.'],[2]);
/* ---------- 3.2 firewalls ---------- */
D('od-fw-listall','3.2','Why is the API unreachable?','sudo firewall-cmd --list-all',
`public (active)
  target: default
  interfaces: ens192
  services: cockpit dhcpv6-client ssh
  ports: 8080/udp
  rich rules:`,
'Clients cannot reach a web API on TCP 8080. What is wrong?',
['Port 8080 was opened for UDP, not TCP','The ssh service blocks it','The zone is not active','The interface is in the wrong zone'],
'The rule says 8080/udp. Add 8080/tcp (--permanent, then --reload) and remove the UDP rule if it is not needed.',
['Allowing ssh does not block other ports.','It says "public (active)".','ens192 is in the active public zone.'],[4]);
D('od-nft','3.2','Read the ruleset','sudo nft list chain inet filter input',
`table inet filter {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		iif "lo" accept
		tcp dport 22 accept
		tcp dport { 80, 443 } drop
		tcp dport { 80, 443 } accept
	}
}`,
'Why does the web server on 443 still time out?',
['The drop rule for 80 and 443 comes before the accept rule, and the first match wins','The policy is accept','Established traffic is dropped','Loopback is blocked'],
'Rules are checked in order. The drop matches first, so the accept below never runs. Delete the drop rule.',
['The policy is drop.','established,related is accepted.','lo is accepted.'],[6,7]);
/* ---------- 3.3 OS hardening ---------- */
D('od-avc','3.3','Denied by whom?','sudo ausearch -m avc -ts recent | grep denied | tail -1',
`type=AVC msg=audit(1767001402.311:812): avc:  denied  { read } for  pid=7012 comm="httpd" name="index.html" dev="sdb1" ino=2097160 scontext=system_u:system_r:httpd_t:s0 tcontext=unconfined_u:object_r:user_home_t:s0 tclass=file permissive=0`,
'Apache returns 403 for index.html. What is the correct fix?',
['Restore the right label: restorecon -Rv on the web folder (the file has the user_home_t type)','chmod 777 index.html','setenforce 0 permanently','Add Apache to the wheel group'],
'tcontext shows user_home_t, typical after mv from a home folder. restorecon (or semanage fcontext plus restorecon for custom paths) sets httpd_sys_content_t.',
['chmod does not change SELinux labels.','That switches off protection instead of fixing the label.','Groups do not affect SELinux types.'],[0]);
D('od-sudo-l','3.3','What may she run?','sudo -l -U dana',
`User dana may run the following commands on web01:
    (root) NOPASSWD: /usr/bin/systemctl restart nginx
    (root) /usr/bin/journalctl -u nginx`,
'Which statement is true?',
['Dana can restart nginx without a password, and read its logs after entering her own password','Dana has full root access','Dana can restart any service','Dana needs the root password for journalctl'],
'Only those two exact commands are allowed. NOPASSWD applies to the first line; the second asks for Dana\'s own password.',
['Only two commands are listed.','The rule names nginx only.','sudo asks for the user\'s own password, not root\'s.'],[1,2]);
D('od-sshd-T','3.3','Effective SSH config','sudo sshd -T | grep -E "^(permitrootlogin|passwordauthentication|pubkeyauthentication)"',
`permitrootlogin yes
passwordauthentication yes
pubkeyauthentication yes`,
'You set PermitRootLogin no at the bottom of sshd_config, but sshd -T still says yes. Why?',
['A drop-in in sshd_config.d (read first) sets it, and the first value wins','sshd -T shows defaults only','You must reboot for sshd -T to change','The setting is case-sensitive'],
'For most keywords sshd uses the FIRST value it reads, and the Include of sshd_config.d is near the top. Change the drop-in (grep -r PermitRootLogin /etc/ssh/).',
['sshd -T prints the effective configuration, not just defaults.','No reboot is needed; sshd -T reads the files now.','Keywords are case-insensitive.'],[0]);
/* ---------- 3.4 account hardening ---------- */
D('od-pwscore','3.4','Policy check','grep -vE "^#|^$" /etc/security/pwquality.conf; echo "Winter2026" | pwscore',
`minlen = 14
minclass = 3
dictcheck = 1
Password quality check failed:
 The password is shorter than 14 characters`,
'Which change would make a password pass this policy?',
['At least 14 characters using 3 of the 4 classes (upper, lower, digits, symbols), and not a dictionary word','Exactly 8 characters with one symbol','Any password if typed twice','Any password if changed every 30 days'],
'minlen 14 and minclass 3 are the rules shown. dictcheck rejects dictionary words.',
['8 characters is below minlen 14.','Typing it twice does not affect quality checks.','Rotation is not part of pwquality.'],[0,1,4]);
D('od-nologin','3.4','Service account','getent passwd svc_backup; sudo -u svc_backup -i',
`svc_backup:x:984:984:Backup service:/var/lib/backup:/sbin/nologin
This account is currently not available.`,
'Is this a problem to fix?',
['No: a service account with /sbin/nologin is meant to have no interactive login','Yes: the account is broken and needs a real shell','Yes: the UID is too low','Yes: the home folder must be in /home'],
'nologin prints exactly this message and exits. Services can still run as this user.',
['Giving it a shell would weaken security.','UIDs below 1000 are normal for system accounts.','Service homes often live in /var/lib.'],[0,1]);
/* ---------- 3.5 crypto ---------- */
D('od-x509','3.5','Certificate check','openssl s_client -connect shop.example.com:443 -servername shop.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -enddate -ext subjectAltName',
`subject=CN=example.com
notAfter=Mar 14 23:59:59 2027 GMT
X509v3 Subject Alternative Name:
    DNS:example.com, DNS:www.example.com`,
'Browsers show a warning on https://shop.example.com. Why?',
['shop.example.com is not in the certificate\'s SAN list','The certificate has expired','The key is too short','TLS 1.3 is not supported'],
'The SAN lists only example.com and www.example.com. Reissue the certificate with shop.example.com included, or use a wildcard.',
['notAfter is in 2027.','Nothing about key size is shown.','Nothing about protocol versions is shown.'],[2,3]);
D('od-sha256','3.5','Download check','sha256sum -c Rocky-9.5-x86_64-dvd.iso.CHECKSUM 2>&1 | grep -v "^#"',
`Rocky-9.5-x86_64-dvd.iso: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match`,
'What should you do?',
['Do not use the image: download it again (from a trusted mirror) and recheck','Use it anyway; checksums often differ','Rename the file and check again','Convert the checksum to MD5'],
'A mismatch means the file is corrupt or tampered with. Re-download and verify again before writing it to a USB stick.',
['A correct download matches exactly.','The name is not part of the hash.','MD5 is weaker and the file would still differ.'],[0,1]);
/* ---------- 3.6 compliance ---------- */
D('od-aide','3.6','Integrity report','sudo aide --check | head -9',
`AIDE found differences between database and filesystem!!
Summary:
  Total number of entries:	48211
  Added entries:		1
  Removed entries:		0
  Changed entries:		2
Added entries:
f++++++++++++++++: /usr/local/bin/.update
Changed entries:`,
'Which finding needs investigating first?',
['The new hidden file /usr/local/bin/.update','The total number of entries','That no files were removed','That AIDE ran at all'],
'A new hidden executable location in a PATH folder is a classic sign of tampering. Check its owner, ctime and contents, and the changed entries next.',
['The total is just the database size.','No removals is normal.','Running AIDE is good practice.'],[7]);
D('od-oscap','3.6','Compliance scan','sudo oscap xccdf eval --profile cis_server_l1 /usr/share/xml/scap/ssg/content/ssg-rl9-ds.xml 2>/dev/null | grep -A2 "sshd_disable_root_login"',
`Title	Disable SSH Root Login
Rule	xccdf_org.ssgproject.content_rule_sshd_disable_root_login
Result	fail`,
'What does this result mean?',
['The host does not meet the CIS rule: SSH still allows root login','The scanner crashed','Root login has been disabled','The rule does not apply to this host'],
'fail means the check ran and the system is not compliant. Set PermitRootLogin no, reload sshd and scan again.',
['A crash would show an error, not a rule result.','That would be "pass".','Rules that do not apply show "notapplicable".'],[2]);
/* ---------- 4.1 automation ---------- */
D('od-ansible-recap','4.1','Read the recap','ansible-playbook site.yml | tail -4',
`PLAY RECAP *********************************************************************
web01 : ok=7  changed=0  unreachable=0  failed=0  skipped=1  rescued=0  ignored=0
web02 : ok=7  changed=2  unreachable=0  failed=0  skipped=1  rescued=0  ignored=0
web03 : ok=0  changed=0  unreachable=1  failed=0  skipped=0  rescued=0  ignored=0`,
'Which statement is true?',
['web02 needed changes, web01 was already correct, and Ansible could not connect to web03','All three servers failed','web01 was changed twice','web03 ran every task successfully'],
'changed=0 means already in the desired state (idempotent). unreachable=1 means SSH (or Python) failed on web03, so nothing ran there.',
['failed=0 everywhere.','web01 shows changed=0.','web03 has ok=0 and unreachable=1.'],[1,2,3]);
D('od-tofu-plan','4.1','Read the plan','tofu plan | tail -8',
`  # libvirt_domain.web must be replaced
-/+ resource "libvirt_domain" "web" {
      ~ name   = "web01" -> "web-01" # forces replacement
        # (4 unchanged attributes hidden)
    }

Plan: 1 to add, 0 to change, 1 to destroy.`,
'What happens if you apply this plan?',
['The VM is destroyed and recreated, because renaming it forces replacement','The VM is renamed in place with no downtime','Nothing; it is only a plan','A second VM is added next to the first'],
'-/+ means replace. The plan counts it as 1 add and 1 destroy. Data on that VM is lost unless it is elsewhere.',
['~ would mean in-place; here the change "forces replacement".','Applying a plan carries it out.','The old one is destroyed too.'],[1,2,6]);
/* ---------- 4.2 scripting ---------- */
D('od-bash-x','4.2','Trace the bug','bash -x ./clean.sh',
`+ dir=
+ find /tmp/ -mtime +7 -delete
find: cannot delete '/tmp/.X11-unix': Operation not permitted`,
'What is the bug in clean.sh?',
['$dir is empty, so the script deletes old files from /tmp/ instead of the intended folder','find does not support -delete','The script needs sudo','-mtime +7 means newer than 7 days'],
'The trace shows dir= (empty). The script probably uses find "$dir/tmp/" or similar. Use ${dir:?} to stop when it is unset.',
['find supports -delete.','sudo would make the bug worse.','+7 means older than 7 days.'],[0,1]);
D('od-exitcodes','4.2','Pipeline status','grep -c ERROR app.log | tee count.txt; echo "status=$? pipe=${PIPESTATUS[*]}"',
`grep: app.log: No such file or directory
status=0 pipe=2 0`,
'Why is $? zero even though grep failed?',
['$? is the status of the last command in the pipeline (tee); grep\'s 2 is in PIPESTATUS','grep succeeded','tee hides all errors','status is always 0 in Bash'],
'Without set -o pipefail, a pipeline returns the last command\'s status. PIPESTATUS shows grep exited 2.',
['grep printed an error and exited 2.','tee printed nothing wrong; it just succeeded.','Bash reports real statuses; this is about pipelines.'],[1]);
/* ---------- 4.3 python ---------- */
D('od-py-trace','4.3','Read the traceback','python3 report.py',
`Traceback (most recent call last):
  File "/opt/report/report.py", line 18, in <module>
    data = json.load(open(cfg["path"]))
                          ~~~^^^^^^^^
KeyError: 'path'`,
'What is the problem?',
['The config dictionary has no "path" key','The JSON file is corrupt','The json module is not installed','Python 2 is being used'],
'KeyError means a dictionary lookup failed. Check the config, or use cfg.get("path") with a clear error message.',
['A corrupt file would raise json.JSONDecodeError.','A missing module raises ModuleNotFoundError; json is in the standard library.','The ~~~^^^ markers are Python 3.11+ style.'],[4]);
D('od-pip-ext','4.3','pip refuses','pip install requests',
`error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.`,
'What is the recommended way to install requests for your script?',
['Create a virtual environment (python3 -m venv .venv) and install there, or use the distro package','Add --break-system-packages and sudo','Delete /usr/lib/python3*/EXTERNALLY-MANAGED','Use Python 2'],
'Modern distros protect the system Python. A venv isolates your packages; python3-requests from the distro also works.',
['That can break OS tools.','That removes the protection.','Python 2 is end-of-life.'],[0,2]);
/* ---------- 4.4 git ---------- */
D('od-git-status','4.4','Mid-rebase','git status',
`interactive rebase in progress; onto 9a0b111
Last command done (1 command done):
   pick 4e1c2d9 Raise timeout to 120s
You are currently rebasing branch 'fix-timeout' on '9a0b111'.
  (fix conflicts and then run "git rebase --continue")

Unmerged paths:
	both modified:   nginx.conf`,
'What are the next steps?',
['Edit nginx.conf to fix the conflict, git add nginx.conf, then git rebase --continue','git commit -am fix, then git push --force','git merge --continue','Delete the .git folder and clone again'],
'Unmerged paths need resolving and staging. Then continue the rebase (or git rebase --abort to give up).',
['Committing and force-pushing mid-rebase is wrong and risky.','This is a rebase, not a merge.','Destroying the repository loses your work.'],[4,7]);
D('od-git-log','4.4','Read the history','git log --oneline --graph -5',
`*   c3f9a21 (HEAD -> main, origin/main) Merge branch 'feature-login'
|\\
| * 77ab1e0 Add login form
| * 51d02c4 Add auth helper
* | 8e6d3f2 Fix footer typo
|/
* 1a2b3c4 Initial layout`,
'How did feature-login get into main?',
['With a merge commit (c3f9a21), because main had moved on (8e6d3f2) while the branch was worked on','With a fast-forward','With a rebase','With cherry-pick'],
'The graph shows two parents joining at c3f9a21. A fast-forward or rebase would give a straight line.',
['A fast-forward needs main to have no new commits.','A rebase would leave a straight line with no merge commit.','Cherry-picks copy single commits without a merge commit.'],[0,1,4]);
/* ---------- 4.5 AI ---------- */
D('od-ai-flag','4.5','Check the suggestion','man tar | grep -c -- "--auto-encrypt"; tar --auto-encrypt -czf x.tgz dir',
`0
tar: unrecognized option '--auto-encrypt'
Try 'tar --help' or 'tar --usage' for more information.`,
'An AI assistant suggested tar --auto-encrypt. What does this output show?',
['The option does not exist: the suggestion was a hallucination, so verify AI output against man pages','tar needs updating to get the option','The option only works as root','The man page is out of date'],
'The man page has no such option and tar rejects it. Use real tools for encryption (for example gpg or age) and always check suggestions before using them.',
['No tar version has this option.','Root changes nothing here.','tar itself rejects the option, not just the man page.'],[0,1]);
D('od-ai-secret','4.5','Before you paste','grep -nE "password|secret|token" debug.log | head -3',
`12:2026-12-28 09:12:02 DB connect postgres://app:Spr1ng-2026!@db01.internal:5432/orders
57:2026-12-28 09:12:09 using token ghp_8sK2vQ9xYzW4mN7pL1tR6uE3bA0cD5fG8hJ2
91:2026-12-28 09:13:44 password reset requested for user maria@example.com`,
'You want to ask a public AI tool about errors in this log. What should you do first?',
['Remove the password, token, internal hostname and customer email (or use an approved internal tool)','Paste the whole file; AI tools never store input','Paste it, then delete the chat','Rename the file to hide its contents'],
'The log holds a database password, a GitHub token, an internal hostname and personal data. Redact them, or follow policy and use an approved tool. If a secret leaked, rotate it.',
['You cannot assume input is never stored or reviewed.','Deleting the chat afterwards does not undo the leak.','The file name does not matter; the contents do.'],[0,1,2]);
/* ---------- 5.1 hardware, storage and OS ---------- */
D('od-lsof-deleted','5.1','Space that will not free','df -h /var; sudo lsof +L1 | head -3',
`Filesystem      Size  Used Avail Use% Mounted on
/dev/sda3        20G   20G     0 100% /var
COMMAND  PID USER   FD   TYPE DEVICE    SIZE/OFF NLINK  NODE NAME
java     990  app    9w   REG    8,3 16011223040     0  1310 /var/log/app/app.log (deleted)`,
'You already deleted app.log, but /var is still full. Why?',
['java still has the deleted 16 GB file open, so its space is not freed','The filesystem needs fsck','The trash bin holds the file','df output is cached'],
'NLINK 0 with "(deleted)" means the name is gone but the data is still open. Restart the app, or truncate it through /proc/990/fd/9.',
['Nothing points to corruption.','rm on the command line has no trash.','df reads live values.'],[3]);
D('od-oom','5.1','Who killed the database?','journalctl -k -g "Out of memory" --since today',
`Dec 28 03:12:58 db01 kernel: Out of memory: Killed process 990 (postgres) total-vm:9873420kB, anon-rss:6012344kB, file-rss:0kB, shmem-rss:0kB, UID:26 pgtables:12188kB oom_score_adj:0`,
'What happened at 03:12?',
['The kernel ran out of memory and the OOM killer ended postgres','postgres crashed because of a bug','An admin ran kill -9 990','The disk filled up'],
'The kernel log says "Out of memory: Killed process". Find what used the memory (often another growing process), add memory or swap, and protect the database with OOMScoreAdjust=.',
['The kernel chose to kill it.','A manual kill does not produce an OOM message.','Disk space is unrelated to this message.'],[0]);
D('od-dpkg-interrupted','5.1','Broken upgrade','sudo apt upgrade',
`E: dpkg was interrupted, you must manually run 'sudo dpkg --configure -a' to correct the problem.`,
'What caused this, and what do you run?',
['An earlier install or upgrade was cut off; run sudo dpkg --configure -a','The repositories are offline; run apt clean','The disk is full; run df -h','The package is held; run apt-mark unhold'],
'This message appears after a power cut, closed SSH session or killed apt. dpkg --configure -a finishes the half-installed packages, then apt --fix-broken install if needed.',
['Offline repositories give download errors.','A full disk gives "No space left on device".','Held packages are listed as "kept back".'],[0]);
D('od-emergency','5.1','Boot stops','journalctl -b -p err | tail -3',
`Dec 28 07:01:12 srv01 systemd[1]: Timed out waiting for device /dev/disk/by-uuid/7d1c90aa-23f1-4a5c-8f10-b6c0d2e8a913.
Dec 28 07:01:12 srv01 systemd[1]: Dependency failed for /data.
Dec 28 07:01:12 srv01 systemd[1]: Dependency failed for Local File Systems.`,
'The server boots into emergency mode. What is the fix?',
['Correct or remove the /data line in /etc/fstab (or add nofail), then mount -a and reboot','Reinstall GRUB','Rebuild the initramfs','Disable SELinux'],
'A device listed in fstab never appeared, and because local-fs.target depends on it, boot stops. Fix the UUID (blkid) or mark it nofail.',
['GRUB already worked: systemd is running.','The root filesystem mounted fine; /data did not.','SELinux is unrelated to a missing disk.'],[0,1,2]);
D('od-smart','5.1','Failing disk?','sudo smartctl -A /dev/sda | grep -E "ID#|Reallocated_Sector|Current_Pending|Offline_Uncorrectable"',
`ID# ATTRIBUTE_NAME          FLAG     VALUE WORST THRESH TYPE      UPDATED  WHEN_FAILED RAW_VALUE
  5 Reallocated_Sector_Ct   0x0033   089   089   010    Pre-fail  Always       -       312
197 Current_Pending_Sector  0x0012   100   100   000    Old_age   Always       -       48
198 Offline_Uncorrectable   0x0010   100   100   000    Old_age   Offline      -       48`,
'What should you do?',
['Back up now and plan to replace the disk: it has hundreds of remapped and pending sectors','Nothing: VALUE is still above THRESH','Run fsck to repair the sectors','Defragment the disk'],
'Rising reallocated, pending and uncorrectable counts mean the disk is failing, even before VALUE drops below THRESH.',
['Waiting for the threshold risks data loss.','fsck repairs filesystems, not failing hardware.','Defragmenting adds stress and fixes nothing.'],[1,2,3]);
/* ---------- 5.2 networking issues ---------- */
D('od-tracepath','5.2','Where does it stop?','tracepath -n 10.9.0.20',
` 1?: [LOCALHOST]                      pmtu 1500
 1:  10.0.0.1                                              0.412ms
 2:  172.16.1.1                                            1.103ms
 3:  no reply
 4:  no reply
     Too many hops: pmtu 1500
     Resume: pmtu 1500`,
'What does this suggest?',
['Traffic leaves your network fine but stops after 172.16.1.1; check the next router or a firewall there','Your own interface is down','DNS is broken','The MTU is too small'],
'Hops 1 and 2 answer, so the local network and gateway work. Packets stop after hop 2. Note that some routers simply do not reply to probes; confirm with a TCP test to the real service.',
['Hop 1 answered.','-n uses no DNS at all.','pmtu stays at 1500 throughout.'],[2,3]);
D('od-curl-refused','5.2','Refused or timed out?','curl -sv --max-time 5 http://10.0.5.20:8443/ 2>&1 | tail -2',
`*   Trying 10.0.5.20:8443...
* connect to 10.0.5.20 port 8443 failed: Connection refused`,
'What does "Connection refused" tell you?',
['The host is reachable, but nothing is listening on 8443 (or a REJECT rule answered)','A firewall silently dropped the packets','DNS failed','The route to the host is missing'],
'Refused is an active answer. Check the service with ss -tlnp on the server. Silent drops show as timeouts instead.',
['Drops cause timeouts.','An IP address was used, so no DNS.','A missing route gives "No route to host" or a timeout.'],[1]);
D('od-ping-mtu','5.2','Big packets vanish','ping -c2 -M do -s 1472 10.8.0.1; ping -c2 -M do -s 1372 10.8.0.1',
`PING 10.8.0.1 (10.8.0.1) 1472(1500) bytes of data.
ping: local error: message too long, mtu=1420
ping: local error: message too long, mtu=1420
PING 10.8.0.1 (10.8.0.1) 1372(1400) bytes of data.
1380 bytes from 10.8.0.1: icmp_seq=1 ttl=64 time=12.3 ms`,
'SSH over the VPN freezes on large output. Why?',
['The path MTU is 1420, so 1500-byte packets cannot pass; lower the MTU or clamp MSS','DNS is slow','The VPN is down','The firewall blocks ICMP'],
'Packets of 1500 fail and 1400 work, and the kernel reports mtu=1420. Large packets are dropped while small ones work, which is the classic MTU symptom.',
['Nothing involves names.','Small pings get replies.','ICMP replies are coming back.'],[1,4]);
D('od-arp-dup','5.2','Flapping connection','ip neigh show 10.0.1.50; sleep 30; ip neigh show 10.0.1.50',
`10.0.1.50 dev ens192 lladdr 00:50:56:aa:bb:cc REACHABLE
10.0.1.50 dev ens192 lladdr 52:54:00:12:34:56 REACHABLE`,
'Connections to 10.0.1.50 work, then fail, then work. What explains this?',
['Two devices are using the same IP address: its MAC address changes','The cable is loose','DNS round robin','The gateway is down'],
'The same IP resolves to two different MAC addresses. Find the second device (for example a cloned VM) and give it its own address. arping -D confirms duplicates.',
['A loose cable would not change the MAC.','The neighbour table has nothing to do with DNS.','The target is on the local network; the gateway is not involved.'],[0,1]);
/* ---------- 5.3 security issues ---------- */
D('od-namei','5.3','Permission denied','sudo -u apache cat /srv/web/reports/q4.html; namei -l /srv/web/reports/q4.html',
`cat: /srv/web/reports/q4.html: Permission denied
f: /srv/web/reports/q4.html
dr-xr-xr-x root  root  /
drwxr-xr-x root  root  srv
drwxr-xr-x root  root  web
drwxr-x--- alice alice reports
-rw-r--r-- alice alice q4.html`,
'The file is readable by everyone. Why can apache not read it?',
['The reports folder has no x (search) permission for others, so apache cannot pass through it','The file needs execute permission','apache must own the file','SELinux is the only possible cause'],
'Every folder on the path needs x for the user. reports is 750 owned by alice. Add o+x (or a group or ACL for apache).',
['Reading a file never needs x on the file.','Ownership is not required if permissions allow.','namei shows a plain permission cause here.'],[5]);
D('od-lastb','5.3','Brute force?','sudo lastb -i | head -4; sudo lastb -i | awk "{print \\$3}" | sort | uniq -c | sort -rn | head -2',
`root     ssh:notty    203.0.113.9      Mon Dec 28 02:55 - 02:55  (00:00)
admin    ssh:notty    203.0.113.9      Mon Dec 28 02:55 - 02:55  (00:00)
oracle   ssh:notty    203.0.113.9      Mon Dec 28 02:55 - 02:55  (00:00)
test     ssh:notty    203.0.113.9      Mon Dec 28 02:55 - 02:55  (00:00)
   4182 203.0.113.9
     12 10.0.1.33`,
'What is the best response?',
['Block 203.0.113.9 (for example with fail2ban) and make sure SSH uses keys only with root login off','Delete the root account','Turn off logging','Change the server\'s hostname'],
'Thousands of failures for common account names from one address is a brute-force attack. Ban it and remove what makes it dangerous (passwords and root login).',
['Deleting root breaks the system.','Logging is how you saw the attack.','The hostname is irrelevant.'],[4]);
D('od-cert-expired','5.3','Monitoring broke','curl -sI https://grafana.internal 2>&1 | head -2',
`curl: (60) SSL certificate problem: certificate has expired
More details here: https://curl.se/docs/sslcerts.html`,
'What is the fix?',
['Renew the certificate (and set up automatic renewal or expiry monitoring)','Use curl -k everywhere','Disable TLS','Restart curl'],
'The certificate passed its notAfter date. Renew it, deploy it, reload the service, and add monitoring so it does not happen again.',
['-k hides the problem and removes protection.','Disabling TLS exposes traffic.','curl is not a service.'],[0]);
/* ---------- 5.4 performance ---------- */
D('od-iostat','5.4','Slow database','iostat -x 1 2 | tail -4',
`Device   r/s    w/s   rkB/s    wkB/s  r_await w_await aqu-sz  %util
nvme0n1  210.0  340.0  1680.0  5440.0    0.12    0.31   0.10   18.0
sda      180.0   20.0 11520.0   160.0   48.70   12.40   9.10   99.6`,
'Which disk is the bottleneck, and why?',
['sda: reads take about 49 ms each, with a long queue and 99.6% busy','nvme0n1, because it does more writes','Both are fine','nvme0n1, because its %util is 18'],
'r_await (48.7 ms) and aqu-sz (9.1) show users waiting on sda. The NVMe answers in about 0.1 ms. Check sda\'s health with smartctl and dmesg.',
['More writes at 0.3 ms latency is healthy.','49 ms reads are very slow.','18% busy with sub-millisecond latency is fine.'],[2]);
D('od-vmstat-swap','5.4','Everything is slow','vmstat 1 4',
`procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st
 2  5 1843200  52124   1012  60212 4120 5310  4980  5600 2210 3120  9  6 12 73  0
 1  6 1851392  48012    980  58720 3980 5122  4310  5410 2180 3011  8  5 10 77  0
 3  5 1860608  50240    960  57104 4410 5520  5120  5830 2301 3250 10  6  9 75  0`,
'What is happening?',
['Memory pressure: the system is swapping heavily (si/so in the thousands), so it waits on disk','A CPU bottleneck','A network problem','Nothing; this is normal'],
'free and cache are tiny, swpd keeps growing, and si/so stay high. The high wa is the result of that swap traffic. Find the process using memory, or add RAM.',
['us is only about 9%.','vmstat shows no network numbers, and nothing points there.','Constant swapping is not normal.'],[2,3,4]);
D('od-uptime','5.4','Read the load','nproc; uptime',
`2
 10:40:01 up 41 days,  2:13,  1 user,  load average: 6.12, 5.98, 5.40`,
'What does this say about the server?',
['It is overloaded: a load of about 6 on 2 CPUs means processes are waiting (for CPU or disk)','It is idle','It needs a reboot because uptime is 41 days','The load is fine because it is below 10'],
'Compare load with the CPU count. About 3 processes are waiting for every CPU. Use top and vmstat to see whether it is CPU or I/O wait.',
['A load of 6 on 2 CPUs is not idle.','Long uptime alone is not a problem.','There is no fixed "fine" number; it depends on the CPU count.'],[0,1]);
/* ---------- 5.5 monitoring ---------- */
D('od-prom-up','5.5','Empty dashboard','curl -s "localhost:9090/api/v1/query?query=up" | jq -r ".data.result[] | \\"\\(.metric.instance) \\(.value[1])\\""',
`192.168.1.10:9100 1
192.168.1.11:9100 0
192.168.1.12:9100 1`,
'One server\'s Grafana panels are empty. What is the first thing to check?',
['Whether node_exporter on 192.168.1.11 is running and reachable on port 9100 (firewall)','Grafana\'s colour theme','Prometheus\'s disk retention','The other two servers'],
'up is 0 for that target, so Prometheus cannot scrape it. Check the exporter service and that port 9100 is open to the Prometheus server.',
['A theme does not hide data.','Retention affects old data, not current scrapes.','They report up = 1.'],[1]);
D('od-journal-rate','5.5','Missing logs','journalctl -u myapp --since "1 hour ago" | tail -2',
`Dec 28 10:02:13 web01 systemd-journald[412]: Suppressed 18237 messages from myapp.service
Dec 28 10:02:43 web01 myapp[8812]: ERROR worker 4 timeout after 30s`,
'Why are many log lines from myapp missing?',
['journald rate-limited the service because it logged too fast; fix the spam or raise RateLimitBurst','The disk is full','myapp stopped logging','The journal is not persistent'],
'"Suppressed N messages" is journald\'s rate limiting. Fix the log flood, or adjust RateLimitIntervalSec/RateLimitBurst (globally or per unit with LogRateLimit*).',
['A full disk gives other errors.','It is still logging (the next line).','Persistence affects old boots, not suppression.'],[0]);
D('od-sla','5.5','Read the SLO','curl -s localhost:9090/api/v1/query --data-urlencode "query=sum(rate(http_requests_total{code!~\\"5..\\"}[30d]))/sum(rate(http_requests_total[30d]))" | jq -r ".data.result[0].value[1]"',
`0.99871`,
'The team\'s SLO is 99.9% successful requests over 30 days. What does the result mean?',
['The service is below its SLO (99.871% < 99.9%) and has used up its error budget','The service exceeds its SLA','The service is at 9.987% availability','Nothing; SLOs are not measured'],
'The query is an SLI: successful requests divided by all requests. 0.99871 is 99.871%, below the 99.9% target, so the error budget is spent.',
['An SLA is the customer contract; this is the internal target, and it is missed.','0.99871 is 99.871%, not 9.987%.','This query is exactly how SLOs are measured.'],[0]);
})();
/* Drills are also battle questions: they join QS so battles, review, the mock exam and the syllabus all use them.
   Generic question wording ("What should you do?") gets the drill title added so every question text stays unique. */
for(const x of OUTDRILLS){let q=x.q;if(QS.some(y=>y.q===q))q=q+' ('+x.title+')';x.qq=q;QS.push({d:x.d,ob:x.ob,q,o:x.o,a:0,e:x.e,w:x.w,out:x.out,cmd:x.cmd,ev:x.ev,wrap:x.wrap,drill:x.id})}
