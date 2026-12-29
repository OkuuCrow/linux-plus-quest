/* ==== 8.0: Log detective cases ====
   Each case has several logs from one incident. You put the events in order (timeline: the correct order is the
   order written here), tap the line that proves the cause (proof: [log name, line index]), name the root cause and
   choose the fix (a = 0, shuffled at display time). */
const CASES=[
{id:'case-oom',d:5,t:'The app that keeps restarting',brief:'The orders app on app01 restarts every few hours. Users see 502 errors for a minute each time.',
 logs:{'journalctl -u orders':`Dec 29 03:10:02 app01 systemd[1]: Started orders.service - Orders API.
Dec 29 05:41:17 app01 systemd[1]: orders.service: Main process exited, code=killed, status=9/KILL
Dec 29 05:41:17 app01 systemd[1]: orders.service: Failed with result 'oom-kill'.
Dec 29 05:41:22 app01 systemd[1]: orders.service: Scheduled restart job, restart counter is at 3.
Dec 29 05:41:22 app01 systemd[1]: Started orders.service - Orders API.`,
 'dmesg -T':`[Tue Dec 29 05:41:16 2026] java invoked oom-killer: gfp_mask=0x140cca(GFP_HIGHUSER_MOVABLE|__GFP_COMP), order=0
[Tue Dec 29 05:41:16 2026] Memory cgroup out of memory: Killed process 2210 (java) total-vm:6211840kB, anon-rss:1998720kB
[Tue Dec 29 05:41:16 2026] oom_reaper: reaped process 2210 (java), now anon-rss:0kB`,
 '/var/log/orders/app.log':`2026-12-29 05:20:01 INFO  nightly report: loading 1,400,000 orders into memory
2026-12-29 05:35:44 WARN  heap usage 91% (1.8 GB of 2.0 GB)
2026-12-29 05:41:02 WARN  heap usage 99% (1.98 GB of 2.0 GB)`},
 timeline:['The nightly report loads every order into memory','Heap usage climbs past 90%','The kernel OOM killer kills the java process','systemd marks the unit failed with oom-kill','systemd restarts the service'],
 proof:['dmesg -T',1],
 cause:{q:'What is the root cause?',o:['The nightly report job loads too much data for the service\'s 2 GB memory limit','A bug in systemd restarts healthy services','The disk is full so the app cannot write logs','The network drops connections every few hours'],e:'dmesg shows the cgroup OOM killer killing java right after the report pushed heap usage to 99%.',w:[null,'systemd only restarted it after the kernel killed it.','Nothing in the logs mentions disk space.','The process was killed by the kernel, not disconnected.']},
 fix:{q:'Which fix addresses the cause?',o:['Stream or page the report data, or raise MemoryMax/heap after measuring','Disable the OOM killer with vm.overcommit_memory','Restart the service every hour with a cron job','Add more swap so the kernel never kills anything'],e:'Change the job that uses the memory, or give the service a limit it really needs. Hiding the OOM killer only moves the crash.',w:[null,'Turning off protection risks the whole server freezing.','Scheduled restarts hide the problem and still drop requests.','Heavy swapping makes everything slow and the leak still grows.']}},
{id:'case-disk',d:5,t:'The database that stopped taking orders',brief:'At 02:14 the shop database stopped accepting writes. Reads still work.',
 logs:{'/var/log/postgresql/postgresql.log':`2026-12-29 02:13:58 UTC [812] LOG:  checkpoint starting: time
2026-12-29 02:14:03 UTC [812] PANIC:  could not write to file "pg_wal/xlogtemp.812": No space left on device
2026-12-29 02:14:03 UTC [790] LOG:  WAL writer process (PID 812) was terminated by signal 6: Aborted`,
 'journalctl -u backup':`Dec 29 01:00:01 db01 backup.sh[4410]: starting full dump to /var/lib/pgsql/backups/
Dec 29 02:13:40 db01 backup.sh[4410]: wrote 38 GB so far
Dec 29 02:14:05 db01 backup.sh[4410]: ERROR: write failed: No space left on device`,
 'df -h /var/lib/pgsql':`Filesystem              Size  Used Avail Use% Mounted on
/dev/mapper/vg0-pgdata  100G  100G     0 100% /var/lib/pgsql`},
 timeline:['The nightly backup starts writing a full dump','The dump grows to tens of gigabytes on the database disk','The filesystem fills to 100%','PostgreSQL cannot write its WAL and panics'],
 proof:['/var/log/postgresql/postgresql.log',1],
 cause:{q:'What is the root cause?',o:['The backup job writes its dumps to the same filesystem as the database','PostgreSQL has a bug in its checkpoint code','The WAL writer was killed by an administrator','The LVM volume group is corrupted'],e:'The backup log shows 38 GB written into /var/lib/pgsql/backups, on the same 100 GB filesystem that then hit 100%.',w:[null,'The checkpoint is just the moment it noticed: the error is ENOSPC.','Signal 6 here is PostgreSQL aborting itself after the PANIC.','df shows a healthy, simply full, volume.']},
 fix:{q:'Which fix addresses the cause?',o:['Write backups to a separate filesystem or remote storage and alert on disk use','Delete the pg_wal folder to free space','Turn off the WAL to save space','Run the backup at a different time of night'],e:'Keep backups off the database disk (and monitor usage). Deleting WAL files destroys the database.',w:[null,'Never delete pg_wal: it holds data not yet in the tables.','The WAL is how the database survives crashes.','A different time still fills the same disk.']}},
{id:'case-tls',d:3,t:'The certificate that expired',brief:'Since this morning, browsers show "Your connection is not private" on shop.example.com.',
 logs:{'curl -v https://shop.example.com':`*   Trying 203.0.113.40:443...
* Connected to shop.example.com (203.0.113.40) port 443
* SSL certificate problem: certificate has expired
curl: (60) SSL certificate problem: certificate has expired`,
 'journalctl -u certbot-renew':`Dec 20 03:12:01 web01 certbot[9123]: Attempting to renew cert (shop.example.com)
Dec 20 03:12:31 web01 certbot[9123]: Challenge failed for domain shop.example.com
Dec 20 03:12:31 web01 certbot[9123]: Timeout during connect (likely firewall problem)
Dec 20 03:12:31 web01 certbot[9123]: Failed to renew certificate shop.example.com`,
 'firewall-cmd --list-services':`cockpit https ssh`,
 '/root/changes.txt':`2026-12-15 removed http (port 80) from firewalld: "site is https only now"`},
 timeline:['Port 80 is removed from the firewall','The renewal timer tries to renew the certificate','The HTTP-01 challenge times out on port 80','The old certificate reaches its expiry date'],
 proof:['journalctl -u certbot-renew',2],
 cause:{q:'What is the root cause?',o:['Closing port 80 broke the HTTP-01 renewal challenge, so the certificate expired','The certificate authority revoked the certificate','The server clock is wrong','nginx is serving the wrong certificate file'],e:'certbot says the challenge timed out (likely firewall), and the change log shows port 80 was closed five days earlier.',w:[null,'A revoked certificate gives a different error.','curl reports expiry, and certbot did run on schedule.','The certificate is the right one: it is just old.']},
 fix:{q:'Which fix addresses the cause?',o:['Reopen port 80 (redirecting to https) or switch to the DNS-01 challenge, then renew and monitor expiry','Tell users to click through the warning','Make a self-signed certificate','Turn off certificate checking in the app'],e:'HTTP-01 needs port 80 reachable. Keep it open with a redirect, or use DNS-01, and alert before expiry.',w:[null,'That teaches users to ignore real attacks.','Browsers will still distrust it.','That hides attacks too.']}},
{id:'case-dns',d:5,t:'Nothing can find the database',brief:'After maintenance last night, the app on app02 logs "Temporary failure in name resolution" for db01.corp.',
 logs:{'/var/log/app/app.log':`2026-12-29 07:00:12 ERROR could not connect: getaddrinfo db01.corp: Temporary failure in name resolution
2026-12-29 07:00:42 ERROR could not connect: getaddrinfo db01.corp: Temporary failure in name resolution`,
 'cat /etc/resolv.conf':`# Generated by NetworkManager
nameserver 192.168.122.1`,
 'journalctl -u NetworkManager':`Dec 29 01:30:10 app02 NetworkManager[702]: <info> device (eth0): state change: activated -> deactivating
Dec 29 01:30:11 app02 NetworkManager[702]: <info> device (eth0): Activation: starting connection 'Wired connection 1'
Dec 29 01:30:11 app02 NetworkManager[702]: <info> dhcp4 (eth0): option domain_name_servers => '192.168.122.1'`,
 'nmcli -g ipv4.dns,ipv4.ignore-auto-dns con show "Wired connection 1"':`
no`,
 'dig @10.0.0.53 db01.corp +short':`10.0.5.20`},
 timeline:['During maintenance the network connection is restarted','DHCP hands out a different DNS server','NetworkManager writes it into resolv.conf','The app can no longer resolve db01.corp'],
 proof:['journalctl -u NetworkManager',2],
 cause:{q:'What is the root cause?',o:['The connection relies on DHCP for DNS, and DHCP now hands out a server that does not know corp names','The database server is down','The app has a typo in the database name','IPv6 is disabled'],e:'The corporate DNS (10.0.0.53) knows db01.corp, but after the restart DHCP set 192.168.122.1, and the profile has no static DNS.',w:[null,'Resolving fails before any connection is tried; the DB answers fine by IP.','The same name worked yesterday and resolves on 10.0.0.53.','Nothing here involves IPv6.']},
 fix:{q:'Which fix addresses the cause?',o:['Set the DNS on the profile: nmcli con mod "Wired connection 1" ipv4.dns 10.0.0.53 ipv4.ignore-auto-dns yes; nmcli con up','Edit /etc/resolv.conf by hand and lock it with chattr +i','Add db01.corp to /etc/hosts on every server','Restart the app'],e:'Fix it in NetworkManager so it survives restarts. Hand edits get overwritten; hosts files go stale.',w:[null,'Locking a managed file fights NetworkManager and hides the real setting.','It works until the database moves.','The app is fine; its resolver is pointed at the wrong server.']}},
{id:'case-selinux',d:3,t:'403 after the move',brief:'The intranet was moved from /home/web/site to /srv/site last night. Now every page is 403 Forbidden.',
 logs:{'/var/log/httpd/error_log':`[Tue Dec 29 08:01:12 2026] [core:error] [pid 3310] (13)Permission denied: [client 10.0.0.8:51022] AH00035: access to /index.html denied because search permissions are missing on a component of the path`,
 'ls -ldZ /srv/site /srv/site/index.html':`drwxr-xr-x. root root unconfined_u:object_r:user_home_t:s0 /srv/site
-rw-r--r--. root root unconfined_u:object_r:user_home_t:s0 /srv/site/index.html`,
 'ausearch -m avc -ts today':`type=AVC msg=audit(1798531272.114:412): avc:  denied  { getattr } for  pid=3310 comm="httpd" path="/srv/site/index.html" scontext=system_u:system_r:httpd_t:s0 tcontext=unconfined_u:object_r:user_home_t:s0 tclass=file permissive=0`,
 'history (root)':`  412  mv /home/web/site /srv/site
  413  chmod -R o+rX /srv/site
  414  systemctl restart httpd`},
 timeline:['The site folder is moved with mv','mv keeps the old SELinux label (user_home_t)','Normal permissions are checked and look fine','SELinux denies httpd access to user_home_t files'],
 proof:['ausearch -m avc -ts today',0],
 cause:{q:'What is the root cause?',o:['mv kept the home-folder SELinux label, which httpd may not read','The files are not readable by others','httpd was restarted with the wrong configuration','The firewall blocks port 80'],e:'Permissions are 755/644, but the AVC shows httpd_t denied on user_home_t. Moving files keeps their label; copying gives the label of the new place.',w:[null,'ls shows r for others, and chmod o+rX ran.','The error is a permission denial on files, not a config error.','The client got a 403 reply, so the network works.']},
 fix:{q:'Which fix addresses the cause?',o:['semanage fcontext -a -t httpd_sys_content_t "/srv/site(/.*)?" and restorecon -Rv /srv/site','setenforce 0','chmod -R 777 /srv/site','chcon -R -t httpd_sys_content_t /srv/site and nothing else'],e:'A permanent rule plus restorecon fixes it now and after any relabel.',w:[null,'That turns off protection for everything.','Permissions were never the problem, and 777 is unsafe.','chcon works until the next relabel, then it breaks again.']}},
{id:'case-clock',d:3,t:'Logins fail with "clock skew"',brief:'Since Monday, users cannot log in to app03 with their domain accounts. Local accounts work.',
 logs:{'journalctl -u sssd':`Dec 28 09:02:11 app03 sssd_be[1201]: Kerberos error: Clock skew too great
Dec 28 09:02:11 app03 sssd_be[1201]: authentication failed for user alice`,
 'timedatectl':`               Local time: Mon 2026-12-28 09:21:55 UTC
           Universal time: Mon 2026-12-28 09:21:55 UTC
System clock synchronized: no
              NTP service: inactive`,
 'journalctl -u chronyd':`Dec 26 18:00:03 app03 systemd[1]: Stopping chronyd.service - NTP client/server...
Dec 26 18:00:03 app03 systemd[1]: chronyd.service: Deactivated successfully.`,
 'date -u on the domain controller':`Mon Dec 28 09:29:40 UTC 2026`},
 timeline:['chronyd is stopped','The clock slowly drifts with nothing correcting it','The drift passes Kerberos\'s 5-minute limit','Domain logins fail with clock skew too great'],
 proof:['timedatectl',[2,3]],
 cause:{q:'What is the root cause?',o:['chronyd was stopped, so the clock drifted more than 5 minutes from the domain controller','The users\' passwords expired','The SSSD cache is corrupted','The domain controller is down'],e:'Kerberos rejects tickets when clocks differ by more than about 5 minutes; this clock is almost 8 minutes behind with NTP inactive.',w:[null,'Expired passwords give a different message.','Clearing the cache would not fix the time.','It answers: it just disagrees about the time.']},
 fix:{q:'Which fix addresses the cause?',o:['systemctl enable --now chronyd and check chronyc tracking','Set the time by hand with date -s','Restart sssd','Increase the Kerberos clock skew limit to one hour'],e:'Restore automatic time sync and make it start at boot.',w:[null,'It drifts again without NTP.','The time is still wrong after a restart.','That weakens protection against replayed tickets.']}},
{id:'case-deploy',d:4,t:'The deploy that broke the service',brief:'After the 14:00 deploy, the reports service will not start.',
 logs:{'systemctl status reports':`× reports.service - Nightly reports
     Active: failed (Result: exit-code) since Tue 2026-12-29 14:02:10 UTC
    Process: 5120 ExecStart=/opt/reports/bin/reportd (code=exited, status=203/EXEC)`,
 'journalctl -u reports -b':`Dec 29 14:02:10 app04 (reportd)[5120]: reports.service: Failed to locate executable /opt/reports/bin/reportd: No such file or directory
Dec 29 14:02:10 app04 systemd[1]: reports.service: Main process exited, code=exited, status=203/EXEC`,
 '/var/log/deploy.log':`14:00:01 deploying reports 3.0
14:00:20 new layout: binaries moved from bin/ to sbin/
14:01:58 copied /opt/reports/sbin/reportd
14:02:09 systemctl restart reports`,
 'ls /opt/reports/sbin':`reportd`},
 timeline:['Version 3.0 moves the binary from bin/ to sbin/','The deploy copies the new binary to sbin/','The deploy restarts the service','systemd cannot find the old ExecStart path'],
 proof:['journalctl -u reports -b',0],
 cause:{q:'What is the root cause?',o:['The unit file still points ExecStart at the old bin/ path','The binary is not executable','The server ran out of memory','systemd needs a reboot after deploys'],e:'Status 203/EXEC means systemd could not run the program; the journal says the path does not exist, and the deploy moved it.',w:[null,'That would give "Permission denied", not "No such file".','No memory errors appear.','Units load without reboots: a daemon-reload is enough after editing.']},
 fix:{q:'Which fix addresses the cause?',o:['Update ExecStart to /opt/reports/sbin/reportd (a drop-in), systemctl daemon-reload, restart, and ship the unit with the deploy','Copy the binary back to bin/ by hand','Reboot the server','Set Restart=always'],e:'Make the unit match the new layout, reload systemd, and keep unit and binary in the same deploy.',w:[null,'It works until the next deploy cleans bin/.','A reboot does not change the path.','Restarting a missing binary just fails faster.']}},
{id:'case-ssh',d:3,t:'Locked out after the attack',brief:'Alice cannot log in by SSH since 06:00, even with the right password. The security team says "there was an attack overnight".',
 logs:{'/var/log/secure':`Dec 29 03:12:40 bastion sshd[901]: Failed password for alice from 198.51.100.77 port 50211 ssh2
Dec 29 03:12:44 bastion sshd[901]: Failed password for alice from 198.51.100.77 port 50214 ssh2
Dec 29 03:12:49 bastion sshd[903]: pam_faillock(sshd:auth): Consecutive login failures for user alice account temporarily locked
Dec 29 06:01:12 bastion sshd[1720]: pam_faillock(sshd:auth): Consecutive login failures for user alice account temporarily locked`,
 'faillock --user alice':`alice:
When                Type  Source                                           Valid
2026-12-29 03:12:36 RHOST 198.51.100.77                                        V
2026-12-29 03:12:40 RHOST 198.51.100.77                                        V
2026-12-29 03:12:44 RHOST 198.51.100.77                                        V`,
 'grep -E "deny|unlock_time" /etc/security/faillock.conf':`deny = 3
unlock_time = 0`},
 timeline:['An attacker guesses alice\'s password from 198.51.100.77','faillock counts three failures','The account is locked with no automatic unlock','Alice\'s real login is refused'],
 proof:['grep -E "deny|unlock_time" /etc/security/faillock.conf',1],
 cause:{q:'Why is Alice still locked out?',o:['faillock locked the account after 3 failures and unlock_time = 0 means it never unlocks by itself','Her password was changed by the attacker','sshd is stopped','Her home folder was deleted'],e:'The lock came from the attacker\'s guesses; with unlock_time = 0 it stays until an admin resets it.',w:[null,'The logs show only failures, no successful login.','sshd is answering and logging.','Nothing points to missing files.']},
 fix:{q:'What should you do first, and then?',o:['faillock --user alice --reset now; then block the source and move SSH to keys only (and consider an unlock_time)','Disable faillock completely','Give alice a new password and do nothing else','Reboot the bastion'],e:'Unlock the real user, then stop the guessing: keys only, fail2ban or a firewall rule, and a sensible unlock_time.',w:[null,'That invites unlimited guessing.','The attacker can lock her out again tomorrow.','The lock is in faillock\'s records, which survive reboots.']}}
];
