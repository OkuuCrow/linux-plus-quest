<div align="center">

# Linux+ Quest

**A traditional fantasy RPG for passing the CompTIA Linux+ (XK0-006) exam.**
Read short lessons, fight tactical quiz battles, clear terminal dungeons, sharpen up in the Training Hall and open treasure chests, guided by a party of animated 3D heroes.

![Version](https://img.shields.io/badge/version-7.0.0-c9a44c?style=flat-square)
![Exam](https://img.shields.io/badge/CompTIA-Linux%2B%20XK0--006-6e1f26?style=flat-square)
![Platforms](https://img.shields.io/badge/platforms-Debian%20%7C%20Fedora%20%7C%20Arch%20%7C%20Windows%20%7C%20Android%20%7C%20iOS%20%7C%20Web-35543a?style=flat-square)
![Offline](https://img.shields.io/badge/works-offline-4f331f?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-555?style=flat-square)

![The world map: an aged parchment chart of seven regions, each guarded by a 3D character](docs/screenshots/03-world-map.png)

**[Download the latest release](https://github.com/OkuuCrow/linux-plus-quest/releases/latest)**

</div>

---

## Why this exists

Most certification prep is a wall of text and a timer. Linux+ Quest is built for brains that wander, including **ADHD and autistic learners**:

- **One small thing at a time.** Lessons take a few minutes. Each one opens with a plain-English line from a character, then the key facts, then the commands to know.
- **A clear next step, always.** The quest board in Camp pins three things to do, and Pip, the guide robot, stands on the map where your next quest waits.
- **Real hands-on practice.** Dungeons run in a simulated Linux terminal, so you type real commands and get realistic output without breaking anything.
- **Rewards that bring you back.** EXP, levels, daily bounties, streaks with shields, combo fever and treasure chests full of collectibles.
- **No shame mechanics.** Missed a day? A streak shield covers it. Wrong answer? You get the explanation, not a penalty.
- **Calm mode.** One switch stops all motion. Text size, font and colors are adjustable too.

---

## New in 7.0: exam realism, real Linux, comfort and phones

7.0 follows the roadmap in six phases. Totals: **159 lessons, every one with a deep dive** (plus the 8 RHCSA starter lessons), **690 questions** (474 in the exam domains, 79 of them output drills), **62 labs**, **40 hands-on tasks** and three fixed practice exam forms.

### Exam day simulator
- A full practice exam that looks and feels like the real one: **3 hands-on tasks first, then 87 multiple-choice questions**, a clock, a navigator grid, **flag for review**, **cross out options**, and a review screen before you submit.
- **Standard time, time and a half, double time, or untimed**, for anyone with exam accommodations.
- **Forms A, B and C**: three fixed 90-item exams weighted like XK0-006, with no question in two forms, so your scores are comparable. Or take a freshly shuffled mixed exam.
- Results with an estimated score on the 100 to 900 scale (720 passes), a breakdown by domain, the weakest objectives with a Practice button, and every missed question with its explanation and "Why not the others?".
- **Autosave and resume**: close the app mid-exam and carry on later from the same item, with the same answers. The clock pauses while it is closed.
- The exam settings live in one place (`EXAM_CFG`) and match CompTIA's published numbers (checked December 2026).

### Read the Signs: output drills
- **79 drills** across all 29 objectives: real-looking command output (journalctl, ss, df, lsblk, ip, sestatus, top, dmesg and more) with one question.
- After answering, an optional **evidence step** asks you to tap the lines that prove the answer, the way you would on a real server.
- A Training Hall station, a Read the Signs screen by objective, and drills mixed into region battles (both can be switched off).

### 40 hands-on tasks, with partial credit
- 25 new tasks with three new kinds: **Fix the file** (rewrite the broken lines of fstab, a unit file, sshd_config, a cron file, a script), **Build the rule** (pick each part of a command and watch it assemble) and **Match symptom to cause**.
- Every task now shows **partial credit**, and the Exam day simulator scores tasks the same way.
- Everything works with a keyboard and a screen reader, as well as with drag and drop.

### Real Linux (beta)
- **A real Linux kernel boots inside the app** (Alpine Linux 32-bit with BusyBox and Bash, in the v86 emulator), with a proper terminal. No network, nothing can touch your computer, and a reload gives you a fresh machine. It boots in about 15 seconds on a normal laptop.
- Tap-to-type practice commands for files, users, text tools, processes and archives. The simulator labs stay for systemd, firewalld, SELinux and LVM.

### 12 new labs (62 in total)
Kernel tuning with sysctl, SELinux booleans, nice and renice, a new XFS data disk, offboarding a contractor, limited sudo with a checked drop-in, time sync with chrony, delegated group admins with gpasswd, logrotate, umask, one-off jobs with at, and kernel boot options with grubby.

### Deep study everywhere
- **Deep dives for the last 60 lessons**: 38 Tinker's Wilds lessons, 14 Enterprise lessons and the 8 RHCSA starter lessons. Every lesson in the game now has one.
- **Deep-dive cards**: the "Check yourself" cards of lessons you finish join spaced review (again, good, easy), with a daily limit for new cards.
- **Cheat sheets**: one printable page per domain with the key commands and the biggest trap of every lesson. Print or save as PDF on desktop, or download it.

### Comfort
- **Line spacing**, **letter spacing**, the **OpenDyslexic** font, **high contrast**, and **One thing on screen** (hides the menu, characters and decorations).
- **How sure were you?** After a battle answer, tap Sure, Think so or Guessed: lucky guesses come back tomorrow, and confident misses are noted.
- **Just one card**: one question and you are done, for days when a battle is too much.

### Classroom, with no server
- Teachers make a class code, students join it and send a small progress file, and the teacher loads the files into a dashboard (by domain, exams, labs, weakest area) and exports a CSV. Nothing leaves a device unless someone sends a file. The CertForge export is unchanged.

### Phones and more ways to install
- **iPhone and iPad**: the GitHub Pages build is an installable web app. Add it to your Home Screen from Safari; it works offline after the first visit.
- **Android**: an APK built with Capacitor, with the Android back button and saving through the Share sheet.
- **AppImage**, a **Flatpak** manifest and an **AUR** `-bin` package join the .deb, .rpm, Arch, Windows and web builds.
- A mobile layout pass: wide terminals and tables scroll inside their cards instead of stretching the page.

### Under the hood
- A permanent test suite (`npm test`): content validation, every lab, every hands-on task played, a full Exam day sitting with a mid-exam restart, the 7.0 features, the Android bridge, a jsdom smoke test with an old save, the Electron crawler, a Real Linux boot and the offline web app. It runs in GitHub Actions on every push.

---

## New in 6.3: more good-to-know in Tinker's Wilds

Tinker's Wilds, the region for useful skills beyond the exam, gets **20 new lessons**. Each has a full deep dive (how it works, a worked terminal example, a comparison table, warnings, a real-world story and flip-card checks) and three linked questions. **All 166 Wilds questions** now explain every wrong option too.

| Theme | New lessons |
|---|---|
| Self-hosting | Podman Quadlet services · restic and Borg backups · your own DNS and DHCP (dnsmasq, Pi-hole, unbound) · Caddy with automatic HTTPS · Prometheus and Grafana · Syncthing · Tailscale and mesh VPNs |
| Security | Sandboxing services with systemd · hardware security keys for SSH, sudo and disk unlock · firmware updates with fwupd |
| Desktop and hardware | Laptop battery and power · PipeWire sound · printing with CUPS · UEFI boot entries and dual boot · immutable distros (Silverblue, Aeon) |
| Developer workflow | Make · Git hooks and pre-commit · eBPF tracing tools · Distrobox and Toolbx · community repos (AUR, COPR, PPA, OBS) |

| | |
|---|---|
| ![The Quadlet lesson's worked example: a rootless container as a systemd service](docs/screenshots/42-quadlet-example.png) | ![A Tinker's Wilds battle with "Why not the others?" open](docs/screenshots/44-wilds-why-not.png) |

---

## New in 6.2: 20 more lessons

Twenty new lessons, all built like the 6.1 ones: an XK0-006 objective, a full deep dive (how it works, a worked terminal example, a comparison table, extra exam traps, a real-world story and flip-card checks) and three linked Quick Check questions whose wrong options are all explained.

| Domain | New lessons |
|---|---|
| 1.0 System Management | GPU drivers · filesystem tools for ext4, XFS, Btrfs and tmpfs · NFS, SMB and autofs mounts · IPv6 in practice · VM disks, cloning, snapshots and templates |
| 2.0 Services and Users | Everyday file operations and file types · finding and comparing files · Flatpak, Snap, AppImage and language package managers · systemd analysis |
| 3.0 Security | PAM stacks and control flags · SSH keys, config, tunnels and SFTP jails · certificates and PKI |
| 4.0 Automation and Scripting | Ansible roles, handlers and vault · OpenTofu/Terraform · advanced Bash · Python admin scripts · Git for teams |
| 5.0 Troubleshooting | Failed package installs and updates · memory, OOM and leaks · storage latency and I/O |

The worked examples were checked: the Bash backup script and the Python cleanup script run as shown, and they pass shellcheck and flake8.

| | |
|---|---|
| ![The SSH lesson's worked example: a bastion, short host names and an SFTP-only group](docs/screenshots/38-sshsec-deep.png) | ![The storage latency lesson's worked example: iostat, iotop, dmesg and smartctl finding a failing disk](docs/screenshots/39-iolatency-example.png) |

---

## New in 6.1: Deep Study

The study content is much more detailed, and it now follows the official CompTIA XK0-006 objectives one by one.

### A deep dive in every exam lesson
All 67 exam lessons have a **Deep dive** section under the key facts. Open only the parts you want:
- **How it works:** two or three plain-language paragraphs on what is really going on.
- **Worked example:** a step-by-step terminal session showing each command, what the system printed, and what it tells you.
- **Compare at a glance:** a table, such as subnet sizes, RAID levels, signals, tar compressors or firewall tools.
- **More exam traps:** three to five extra traps per lesson.
- **In the real world:** a short scenario showing where the topic comes up at work.
- **Check yourself:** flip cards to test recall.

| | |
|---|---|
| ![The LVM lesson's deep dive: How it works and a worked example of growing /var](docs/screenshots/33-deep-dive.png) | ![The subnetting lesson's comparison table of prefixes, masks and usable hosts](docs/screenshots/34-deep-compare.png) |

### 14 new lessons for objectives that had no lesson
Network tools (capture, latency, bandwidth), backup strategy and restores, redirection and here-documents, the account lifecycle and login history, job control, container images, volumes and networks, firewall concepts, account hardening and MFA, compliance and secure disposal, **Python for sysadmins**, **using AI tools responsibly**, troubleshooting security problems, monitoring and alerting, and performance tuning.

### 122 new questions and "Why not the others?"
- 122 new exam questions for the objectives that had few, including Python (4.3), AI (4.5), containers (2.6), account hardening (3.4) and monitoring (5.5). Every exam objective now has at least 7 questions.
- **Every one of the 335 exam questions now explains every wrong option.** After a battle answer, open "Why not the others?" (it opens by itself when you miss). Quick Checks and the mock exam review show why your pick was wrong too.

| | |
|---|---|
| ![A battle after a wrong answer, with "Why not the others?" explaining each wrong option](docs/screenshots/35-why-not.png) | ![The Exam objectives screen: domain 1.0 with each objective's lessons, question count, recent accuracy and Practice button](docs/screenshots/36-syllabus.png) |

### Study by objective
- **Exam objectives** (Library): all 29 XK0-006 objectives in their 5 domains, with each objective's lessons, question count and your recent accuracy, plus Study and Practice buttons.
- Each lesson shows its objective number and has a **Practice objective** button.
- Lessons and new questions carry their objective explicitly, so the readiness estimate, the mock exam breakdown and the CertForge export now use the real exam domains.

![The new "Using AI tools responsibly" lesson with its deep dive open](docs/screenshots/37-new-lesson-deep.png)

---

## New in 6.0

### Every lab is now a 3D server room
Each dungeon shows its server as a small 3D room built live from the simulated system:
- **Services** are rack units with status lights.
- **Disks** are drive bays, lit when mounted.
- **The firewall** is a gate with the open ports on plaques.
- **SELinux** is a shield, **DNS** is a globe and **cron jobs** are a wall clock.
- **Files** in your folder are crates: green if executable, chained if immutable, striped if setuid/setgid.
- **Users** are little pawns.

Drag to look around, and click anything to inspect it. A button puts the matching command in the terminal. After every command, the room tells you what changed ("sshd is now failed", "deploy.sh permissions are now -rwxr-xr-x"). A "Just used" shelf shows the paths your last commands touched.

### 14 new labs (50 in total)
- **Practical:** back up and restore, your own commands on PATH, a shared team folder (setgid), turning a script into a systemd service, a nightly cron backup, a security sweep with `find`, password policy, immutable files, log analysis, and the slow server.
- **Break it, then fix it:** SSH config, fstab, permissions and DNS. You cause the failure on purpose, read the logs, and repair it.
- **Simulator upgrades:** `mount -a` reads fstab with real error messages, plus custom systemd units with `daemon-reload`, `find -perm/-user/-exec`, `ls -d`, setuid/setgid/sticky bits in listings, `chattr +i` that actually blocks changes, `blkid` and `findmnt`.

### Jobs (new menu)
- **First week on the job:** a five-day story as a junior sysadmin.
- **Helpdesk queue:** 12 tickets from users, solved in the terminal. Stars for fewer commands and no hints.
- **Real Linux kits:** 8 scripts (also in [`kits/`](kits/)) that set up a lab on your own VM or container, check your work, and give you a code to enter in the app.
- **RHCSA starter track:** 8 new lessons, 25 new questions and 22 matched labs for Red Hat's next exam.

### Library (new menu)
- **Am I ready?** An estimated exam score with the three objectives most likely to cost you points.
- **Study plan:** set your exam date and rest days, and get a day-by-day plan that adjusts if you miss a day.
- **Spellbook:** every command in the game, searchable, with examples and links to lessons and labs.
- **Mistake journal:** tag why you missed a question and see your patterns.
- **Weekly report card:** your last seven days at a glance, which you can save as an image.
- **Question packs:** write your own questions and share them as files.
- **Study buddy:** swap codes with friends and take on the weekly challenge. There are no accounts and no server.
- **Hall of achievements:** a 3D hall with your badges, boss trophies, hats and a wandering party.

### More
- **Training Hall:** two new drills, Flag decoder (30 commands) and Command builder (25 puzzles).
- **Adaptive battles:** region battles get harder when you are on a roll and gentler when you struggle.
- **Read aloud:** a speaker button on every dialog and lesson, using your computer's voices.
- **Pebble the penguin:** hatches after a week of study and grows as you keep going. It never punishes a missed day.
- **Export for CertForge:** Options can add your XK0-006 progress to a CertForge progress file, mapped to the 29 official objectives (see below).

| 3D lab room | Helpdesk ticket |
|:---:|:---:|
| ![A break-it lab: the 3D server room shows a failed sshd light and two file crates above the terminal](docs/screenshots/25-lab-room.png) | ![A helpdesk ticket from the security team, solved in the lab terminal with the 3D room beside it](docs/screenshots/26-helpdesk-ticket.png) |
| **Study plan and readiness** | **Hall of achievements** |
| ![The study plan: an estimated score of 610 with weak objectives, the exam date form and the next two weeks](docs/screenshots/27-study-plan.png) | ![A 3D hall with badge plaques on the wall, guardian trophies on pedestals and the party walking on a red carpet](docs/screenshots/28-museum.png) |
| **Spellbook** | **Jobs** |
| ![The spellbook filtered to chmod, with examples and links to lessons and labs](docs/screenshots/29-spellbook.png) | ![The Jobs screen: First week on the job, Helpdesk queue, Real Linux kits and the RHCSA starter track](docs/screenshots/30-jobs.png) |

### CertForge export
Under **Options → Export for CertForge**, Linux+ Quest can write your progress in CertForge's progress-file format:
- **Add to an existing save (recommended):** you pick your CertForge file, and you get a new file with all of your existing data unchanged, plus Linux+ Quest as its own device under XK0-006.
- **Standalone:** a file with only your Linux+ Quest progress.

The export includes the objectives you have lessons for, right and wrong answers per objective (new questions carry their objective; older ones are matched by topic), and mock exams taken in 6.0 or later. Older mock exams are left out because earlier versions did not record the per-region breakdown. Keep a copy of your original file.

## New in 5.7

### Built for passing the exam
- **Mock exam:** 90 questions in 90 minutes, weighted like the real XK0-006, with an estimated score, the time you used and a breakdown by region.
- **Weak-spot review:** every question you miss goes into a review deck. It comes back after 10 minutes, then after 1, 2, 4, 8, 16 and 32 days each time you get it right (spaced repetition).
- **15 hands-on tasks:** practice versions of the exam's performance-based questions. Put steps in order, drag commands onto tasks, fill in fstab lines, systemd units, crontabs and sshd_config, or select all that apply. Covers every exam region.
- **Explain it differently:** after any battle question, one tap gives a plain-language analogy plus the matching lesson's key point.

### Built for focus
- **Just 5 minutes:** one tap on the Camp starts five questions picked for you (due ones first). No choices to make.
- **Today's routine:** the same four steps in the same order every day (warm up, learn, battle, review), with the next one highlighted.
- **Simple camp:** an option that shows only the routine and the next step.
- **Quiet mode:** no confetti, no sounds, no movement, softer colors.
- **Study and break timer:** the Focus button now runs study rounds with breaks between them, then asks "one more round?"

### Built for fun
- **Boss rush:** all seven guardians back to back with three hearts for the whole run. It unlocks once every region boss is beaten.
- **24 story chapters:** three per character, unlocked by friendship (Pip's unlock by your level). They're told one line at a time.
- **Seasonal events:** Winter Lights, Bloom Week, Summer Uptime and Lantern Night each run for a few weeks a year, with a hat you can only earn during that event.
- **The realm server:** a free-roam pretend server to explore with no goals, plus five hidden runestones to find using `ls -a`, `sudo grep`, `find`, `chmod`, `systemctl` and `journalctl`.

### Practical
- **Save files:** download your progress as a file and load it in the web version or the desktop app, on any computer.
- **Signed Windows builds, ready to switch on:** `.github/workflows/windows.yml` builds the Windows apps and signs them with Azure Artifact Signing once the secrets are added. See [docs/SIGNING.md](docs/SIGNING.md).

| Today's routine | Hands-on task |
|:---:|:---:|
| ![Camp with the Just 5 minutes card, today's four-step routine and the Winter Lights Festival event](docs/screenshots/21-routine.png) | ![A drag-and-drop task: firewall commands to drop onto the jobs they do](docs/screenshots/22-hands-on.png) |
| **Explain it differently** | **The realm server** |
| ![A missed battle question with the normal explanation and an "In plain words" analogy below it](docs/screenshots/23-explain.png) | ![The free-roam server: a runestone tracker beside a terminal showing the README](docs/screenshots/24-realm-server.png) |

## New in 5.1

### The Training Hall

Five quick drills, each hosted by a party member. Each one takes a minute or two and teaches by doing. Wins give EXP, bits and friendship, and count toward a new daily bounty.

![The Training Hall with five drill stations](docs/screenshots/14-training-hall.png)

| Drill | Host | How it works |
|---|---|---|
| **Spellcraft** | Octavia | Build a command from rune tiles to meet a goal, then cast it. 40 spells, with decoy tiles and flag order that doesn't matter. |
| **Order of Rites** | Vesper | Put shuffled steps in order: the boot process, LVM, SSH keys, the troubleshooting method, patch night and 11 more. |
| **Permission Forge** | Bastion | Toggle read, write and execute bits to match an octal number, a symbolic string or plain words. Also read permissions back as numbers and work out umasks. |
| **Rune Match** | Rook | A memory pairs game with six decks: ports, signals, key files, permissions, tools and systemd targets. |
| **Quick Draw** | Ore | Type the command for each task against a 60-second clock. 50 tasks, with flexible answer checking and a list of what you missed. |

| Spellcraft | Permission Forge |
|:---:|:---:|
| ![Spellcraft: building ssh-keygen -t ed25519 from tiles](docs/screenshots/15-spellcraft.png) | ![Permission Forge: toggling rwx bits for owner, group and others](docs/screenshots/16-permission-forge.png) |
| **Rune Match** | **Order of Rites** |
| ![Rune Match: matching ports with services](docs/screenshots/17-rune-match.png) | ![Order of Rites: the steps of opening a web page, checked](docs/screenshots/18-order-of-rites.png) |

### Battle skills

Right answers now earn **MP**. Spend it on three skills mid-battle, with the mouse or the keys `S`, `F` and `G`:
- **Scan** (Pip, 2 MP): two wrong answers fade away.
- **Focus** (Ore, 1 MP): this answer deals and earns double.
- **Guard** (Bastion, 2 MP): your next miss keeps your combo.

![A battle with the MP orbs and skill buttons above the question](docs/screenshots/19-battle-skills.png)

### Lots more good to know

Tinker's Wilds grew from 10 to **38 lessons** and from 21 to **106 questions**. The new topics include:
- rsync, backups (3-2-1, restic, borg), jq, curl, tcpdump and Wireshark, strace and lsof
- systemd timers, journalctl filters, safe Bash scripting, xargs, sed and awk recipes
- Nginx reverse proxies, TLS and Let's Encrypt, WireGuard, fail2ban, GPG
- Flatpak, Snap and AppImage, Python venvs, dotfiles, finding help, the desktop stack (Wayland, PipeWire)
- cloud-init, logrotate, disk health (SMART, trim), git rescue, namespaces and cgroups, modern CLI tools, career paths

New lessons end with an interactive **Quick Check**: answer right on the page for instant feedback, with no penalty. **Rook's riddle of the day** on the Camp screen asks one good-to-know question every day.

![A Quick Check at the end of the TLS lesson](docs/screenshots/20-quick-check.png)

---

## New in 5.0

### A party of 3D characters

Every party member and monster is now a small 3D model with an animated face, drawn live with [Three.js](https://threejs.org/).

![All eight party members and seven monsters as 3D models](docs/screenshots/10-models.png)

![The party wearing the new 5.3 cosmetics: fez, toadstool cap, pirate bicorne, knight's helm, dragon horns, brass goggles, masquerade mask and cyber visor](docs/screenshots/11-cosmetics.png)

- **They talk.** Mouths move with the dialog as it types out, opening wider on vowels.
- **They're alive.** They breathe, blink, glance around and follow your pointer with their eyes. Octavia's tentacles curl, tails swish, Atlas's coffee steams and Pip's antenna glows.
- **They each move their own way.** Pip moves in stiff robot steps and spins when happy. Ore taps a hoof and swings a pickaxe. Marlo sways like a ship's deck and salutes. Bastion stands at attention and checks left and right. Octavia floats and waves with both arms. Vesper tips a hat and raises a magnifier. Rook fidgets and rubs his hands together. Atlas does everything at half speed and sips his coffee. Monsters have their own attacks too: the Golem slams, the Slime leaps and the Fork Bomb swells.
- **They react.** Hover over one to get a wave and a hello. In battle they cheer, think, lunge and flinch, and defeated monsters topple over.
- **They're detailed.** Buttons, belts, stitching, rivets, suction cups, pocket tools, blush, glossy highlights and two catchlights in every eye. A painted grain and a warm rim light are drawn in the shader, so this detail adds no extra geometry.
- **They dress up.** All 20 hats and 6 face items from the treasure chests appear on the 3D models. The propeller and halo spin.
- **They're light.** One shared renderer draws every character on screen, with a per-frame time budget. Small details are hidden automatically when a character is drawn too small to see them. On computers without a usable graphics card the app switches to a lighter mode automatically. If WebGL isn't available at all, the original 2D drawings appear instead.

### A traditional RPG interface

The whole interface was redesigned in the spirit of classic Final Fantasy, Dragon Quest and Chrono Trigger menus:

- **Materials:** a dark walnut desk, parchment and vellum panels, carved wooden frames with antique gold corner brackets, and subtle paper grain.
- **Menu:** a command window on the right with a gold gauntlet cursor, plus a status window with your level, EXP bar and purse.
- **Type:** Cinzel for titles, Alegreya for reading, and a pixel font only for small labels.
- **Icons:** 31 hand-placed 16x16 pixel icons in the style of RPG inventory art.
- **Screens:** an aged parchment world map with a compass rose, painted battle backdrops for every region, Dragon Quest style text windows and a notice board with wax-sealed quests.
- **Themes:** Parchment by day, leather and gold for Night.
- **Phones:** the command window becomes a header and a wooden bar along the bottom.

---

## Screenshots

### New in 7.0

| Exam day | A hands-on task in the exam |
|:---:|:---:|
| ![The Exam day screen with time options and the three exam forms](docs/screenshots/50-exam-day.png) | ![Item 1 of 90: a hands-on task to put disk steps in order, with the clock and navigator buttons](docs/screenshots/51-exam-day-task.png) |
| **A realistic practice exam** with extra-time options and three fixed forms. | **Hands-on tasks first**, like the real exam, with partial credit. |

| Navigator and flags | Exam results |
|:---:|:---:|
| ![The 90-item navigator grid with answered and flagged items above a multiple-choice question with cross-out buttons](docs/screenshots/52-exam-day-navigator.png) | ![An estimated score of 583 with bars by domain and the objectives to study next](docs/screenshots/53-exam-day-result.png) |
| **Jump anywhere, flag, cross out.** | **Score, domains and what to study next.** |

| Read the Signs | Fix the file |
|:---:|:---:|
| ![A drill showing ping output with an evidence step asking which lines prove the answer](docs/screenshots/54-read-the-signs.png) | ![A broken SSH drop-in file with one line open for editing](docs/screenshots/55-fix-the-file.png) |
| **Output drills** with an evidence step. | **Rewrite the broken lines** of a real config file. |

| Real Linux | Classroom |
|:---:|:---:|
| ![A real Linux kernel booted inside the app, with a terminal](docs/screenshots/59-real-linux.png) | ![A teacher dashboard with four students and their results by domain](docs/screenshots/61-classroom.png) |
| **A real kernel and shell** inside the app. | **A class dashboard** from progress files, with CSV export. |

| Build the rule | On a phone |
|:---:|:---:|
| ![Dropdowns that assemble a semanage port command](docs/screenshots/56-build-the-rule.png) | ![Exam day navigator on a phone](docs/screenshots/m-52-exam-day-navigator.png) ![A drill on a phone](docs/screenshots/m-54-read-the-signs.png) |

More 7.0 screens: [deep-dive cards](docs/screenshots/57-deep-cards.png), [cheat sheets](docs/screenshots/58-cheat-sheet.png), [a new lab](docs/screenshots/60-new-labs.png), [comfort settings](docs/screenshots/62-comfort-settings.png), [install on your phone](docs/screenshots/63-install.png).

### The game

| Camp | Your party on stage |
|:---:|:---:|
| ![Camp: Pip's dialog window, a wooden quest board with pinned notices, and the adventurer ledger](docs/screenshots/01-camp.png) | ![The seven guardians standing on a red carpet stage with name plates and readiness bars](docs/screenshots/02-party-stage.png) |
| **Your home base.** The quest board, your adventurer ledger and daily bounties. | **Your party.** Hover to say hello, click to travel to that region. |

| Lesson | Battle |
|:---:|:---:|
| ![A lesson page on file permissions with Marlo the otter talking in a dialog window](docs/screenshots/04-lesson.png) | ![Pip and Bastion fight the Brute Force Imp in front of a castle wall; a correct answer is marked](docs/screenshots/05-battle.png) |
| **Short lessons.** A page from the region's tome, read aloud by its guardian. | **Turn-based battles.** Answer from the command window and watch the hit land. |

| Dungeon | Treasure |
|:---:|:---:|
| ![An SELinux dungeon: a quest log scroll beside an iron-framed terminal](docs/screenshots/06-dungeon.png) | ![A wooden chest bursting open to reveal a lore card](docs/screenshots/07-treasure.png) |
| **Terminal dungeons.** A quest log of objectives, hints when you want them and a real-feeling shell. | **Treasure chests.** Hats, glasses, titles, terminal themes and 48 lore cards. |

| Party | Enterprise Keep |
|:---:|:---:|
| ![The party screen: Octavia in a wizard hat with her stats, bio and equipment](docs/screenshots/08-party.png) | ![The Enterprise Keep region with Atlas the tortoise and its lessons and dungeons as waypoint seals](docs/screenshots/09-enterprise-keep.png) |
| **Profiles.** Stats, bios, favorite commands, friendship and equipment. | **Rocky Linux and RHEL** skills for real jobs, guarded by Atlas. |

| Night theme | On a phone |
|:---:|:---:|
| ![The world map and Enterprise Keep in the Night theme](docs/screenshots/11-night.png) | ![A battle on a phone screen](docs/screenshots/12-mobile-battle.png) ![Camp on a phone screen](docs/screenshots/13-mobile-camp.png) |

---

## What's inside

| | |
|---|---|
| **159 lessons** | Short reads with key facts, "spells to know" (commands) and Quick Checks; 107 of them (all 87 exam lessons and 20 Wilds lessons) also have a deep dive |
| **611 battle questions** | Explanations for every answer and for every wrong option on exam and Wilds questions, options shuffled each time, and battle skills |
| **50 dungeon labs** | Hands-on tasks in a simulated terminal, each with a clickable 3D server room |
| **12 helpdesk tickets** | Real-world requests solved in the terminal, scored with stars |
| **8 real Linux kits** | Scripts that run labs on your own VM or container |
| **7 region bosses** | Ten-question boss battles, one per region |
| **7 Training Hall drills** | Spellcraft, Order of Rites, Permission Forge, Rune Match, Quick Draw, Flag decoder and Command builder |
| **RHCSA starter track** | 8 lessons and 25 questions for Red Hat's exam |
| **Mock exam** | 90 questions in 90 minutes, weighted like the real exam |
| **15 hands-on tasks** | Practice performance-based questions: order, drag and drop, fill in, select all |
| **Weak-spot review** | Spaced repetition for every question you miss |
| **24 story chapters** | Three per character, unlocked by friendship |
| **Realm server** | A free-roam sandbox with five hidden runestones |
| **Spell cards** | Flashcards that track which commands you know |
| **93 collectibles** | 24 hats (4 only from seasonal events), 6 face items, 10 titles, 5 terminal themes, 48 lore cards |
| **29 badges and 11 ranks** | Ranks run from Fresh Login to Linux+ Legend |

### The seven regions

| # | Region | Guardian | Exam weight | Lessons | Questions | Labs |
|:-:|---|---|:-:|:-:|:-:|:-:|
| 1 | **Kernel Peaks**: System Management | Ore, mountain goat miner | 23% | 16 | 48 | 9 |
| 2 | **Service Harbor**: Services and User Management | Marlo, harbor master otter | 20% | 11 | 45 | 4 |
| 3 | **Fortress Gate**: Security | Bastion, hedgehog gate guard | 18% | 9 | 41 | 4 |
| 4 | **Automation Works**: Automation, Orchestration, Scripting | Octavia, octopus engineer | 17% | 9 | 43 | 5 |
| 5 | **Fix-It Canyon**: Troubleshooting | Vesper, fox detective | 22% | 8 | 36 | 6 |
| 6 | **Tinker's Wilds**: Bonus, good to know | Rook, raccoon tinkerer | bonus | 58 | 166 | 2 |
| 7 | **Enterprise Keep**: Rocky Linux and RHEL | Atlas, tortoise sysadmin | bonus | 14 | 50 | 6 |

Pip, the guide robot, travels with you everywhere and leads the party in the status window.

### The labs

The terminal is a full simulation written in JavaScript. It has a virtual filesystem with owners, permissions, ACLs, symlinks and hard links, and SELinux contexts. It also supports pipes, redirects, `sudo`, variables, aliases, scripts, and one-line `for` and `if`. Each lab step is checked against the system's real state, not against the exact text you typed, so any valid approach passes.

<details>
<summary><b>Full lab list (36)</b></summary>

**Kernel Peaks:** Look around · Files and folders · Stop a runaway process · Add a new disk · Shortcuts and second names · Back up and restore a website · Build flexible storage with LVM · Load and block kernel modules · Add emergency swap

**Service Harbor:** Permissions · Users and groups · Start a service · Make your own command

**Fortress Gate:** SSH keys and a safer SSH server · Open the firewall for a website · Forbidden! The SELinux mystery · Share one file with one person

**Automation Works:** Schedule a job · Write your first script · Track changes with git · Slice text with awk and cut · Loops and decisions

**Fix-It Canyon:** Find things and use pipes · The service will not start · No internet by name · Boss mission: bring the shop back online (boss) · The disk is full! · Why can Alice not log in?

**Tinker's Wilds:** Hunt through logs with regex · SSH shortcuts with a config file

**Enterprise Keep:** Rocky repos: CRB and EPEL · Set up the Cockpit web console · SELinux: custom port and folder · Security patch night (boss) · Tune a VM and capture crashes · Give a server a static IP

</details>

### Enterprise Keep (Rocky Linux and RHEL)

A whole region for working on **Rocky Linux, RHEL, AlmaLinux and friends**, the systems you'll actually run at a job:

- **Lessons:**
  - The RHEL family and its 10-year support lifecycle.
  - `dnf` in depth.
  - BaseOS, AppStream, CRB and EPEL.
  - Subscriptions and fleet management.
  - Cockpit.
  - `tuned` and `kdump`.
  - SELinux in production.
  - `nmcli` networking.
  - XFS and Stratis.
  - Identity management.
  - Patch and change management.
  - Major upgrades (Leapp and `migrate2rocky`).
  - Podman.
  - Ansible at scale.
- **A Rocky Linux server simulation:**
  - `dnf` refuses packages from repos you haven't enabled.
  - `dnf history undo` works, and `dnf updateinfo` lists real-looking security advisories.
  - `needs-restarting -r` tells you when to reboot.
  - A new kernel becomes active only after a reboot.
  - SELinux blocks Apache on an unlabeled port and logs an AVC denial for you to read with `ausearch` and `audit2why`.
- **Security patch night (boss lab):**
  1. Check for advisories.
  2. Apply only the security updates.
  3. Confirm a reboot is needed.
  4. Reboot.
  5. Verify the running kernel and that services came back.

---

## Install

Download from **[Releases](https://github.com/OkuuCrow/linux-plus-quest/releases/latest)**.

| System | File | How |
|---|---|---|
| Debian, Ubuntu, Mint, Pop!_OS | `linux-plus-quest_7.0.0_amd64.deb` | `sudo apt install ./linux-plus-quest_7.0.0_amd64.deb` |
| Fedora, RHEL, Rocky, Alma | `linux-plus-quest-7.0.0.x86_64.rpm` | `sudo dnf install ./linux-plus-quest-7.0.0.x86_64.rpm` |
| openSUSE | `linux-plus-quest-7.0.0.x86_64.rpm` | `sudo zypper install ./linux-plus-quest-7.0.0.x86_64.rpm` |
| Arch, EndeavourOS, Manjaro | `linux-plus-quest-7.0.0-x86_64.pkg.tar.xz` | `sudo pacman -U ./linux-plus-quest-7.0.0-x86_64.pkg.tar.xz` |
| Windows 10/11 (installer) | `Linux-Plus-Quest-Setup-7.0.0.exe` | Run it. It installs for your account only and doesn't need admin rights. |
| Windows (portable) | `Linux-Plus-Quest-7.0.0-Windows-portable.zip` | Unzip it and run `Linux+ Quest.exe`. |
| Any Linux (AppImage) | `Linux-Plus-Quest-7.0.0-x86_64.AppImage` | `chmod +x Linux-Plus-Quest-7.0.0-x86_64.AppImage && ./Linux-Plus-Quest-7.0.0-x86_64.AppImage` (if it was built for the release; see the release notes) |
| Android | `linux-plus-quest-7.0.0.apk` | Built by the Android workflow. Open the file and allow your browser to install apps. |
| iPhone, iPad | (website) | Open the GitHub Pages site in Safari, tap Share, then Add to Home Screen. See [docs/MOBILE.md](docs/MOBILE.md). |
| Any browser | `linux-plus-quest-web-7.0.0.html` | Open the file in a browser. Real Linux needs the `vm/` folder next to it, so it is not available in this single file. |

> **Windows note:** the builds aren't code-signed yet, so SmartScreen may say "Windows protected your PC". Click **More info**, then **Run anyway**. The repo includes a ready-made signing workflow; see [docs/SIGNING.md](docs/SIGNING.md).

### Arch Linux

The release includes a native pacman package. Install it with:

```bash
sudo pacman -U ./linux-plus-quest-7.0.0-x86_64.pkg.tar.xz
linux-plus-quest        # or find "Linux+ Quest" in your app menu
```

It installs to `/opt/Linux+ Quest`, with a menu launcher, icons and a `linux-plus-quest` command. To remove it: `sudo pacman -R linux-plus-quest`.

To build the package yourself from this repository, use the included [PKGBUILD](packaging/arch/PKGBUILD). You need `base-devel`, `nodejs` and `npm`:

```bash
git clone https://github.com/OkuuCrow/linux-plus-quest.git
cd linux-plus-quest/packaging/arch
makepkg -si
```

Your progress is saved on your device. Use **Options, Save crystal** to copy a backup code you can restore on another computer.

Other packages: a [Flatpak manifest](packaging/flatpak/) and an [AUR `-bin` PKGBUILD](packaging/aur/PKGBUILD). See [docs/PACKAGING.md](docs/PACKAGING.md) for how every format is built and what each one needs.

---

## Controls

| Key | Action |
|---|---|
| `1` – `4` | Pick an answer in a battle |
| `S` / `F` / `G` | Battle skills: Scan, Focus, Guard |
| `Enter` | Next question, or run a command |
| `Space` | Flip a spell card |
| `Up` / `Down` | Command history in the terminal |
| `Tab` | Complete a command or path in the terminal |
| `Tab` (Quick Draw) | Pass on a task |
| `Esc` | Close a pop-up |
| `1` – `4`, `F`, `←` `→` (Exam day) | Answer, flag, previous and next item |
| `Space`, `1` `2` `3` (deep-dive cards) | Show the answer; Again, Good, Easy |

The **Focus** button under the menu starts a quiet study timer. Finishing a session earns 30 EXP.

### Comfort options

- **Text size:** Smaller, Normal, Larger, Largest
- **Font:** Book serif (Alegreya), Easy-to-read (Atkinson Hyperlegible, designed for low vision readers), OpenDyslexic, or your system font
- **Line and letter spacing:** Normal, roomy or extra roomy lines; normal, wider or widest letters
- **High contrast** and **One thing on screen** (only the task in front of you)
- **How sure were you?** confidence rating after battle answers
- **Exam day time:** standard, time and a half, double time or untimed
- **Read the Signs:** evidence step on or off, and drills in region battles on or off
- **Daily deep-dive cards:** 5, 15 or 30 new cards a day
- **Colors:** Match my device, Parchment, Night
- **Motion:** Full, or Calm (nothing moves and text appears at once)
- **Sounds:** off by default
- **Quiet mode:** no confetti, sounds or movement, and softer colors
- **Simple camp:** only today's routine and the next step
- **Focus timer:** 10, 15 or 25 minute study rounds with 3, 5 or 10 minute breaks
- **Save files:** move your progress between the web and desktop versions

---

## Build from source

You need **Node.js 22+** (and Python 3 for the Real Linux image).

```bash
git clone https://github.com/OkuuCrow/linux-plus-quest.git
cd linux-plus-quest

npm ci                       # test tools (jsdom, sharp)
npm run vm                   # optional: fetch v86, xterm.js and the Alpine guest, build the Real Linux files
node scripts/build.js        # builds dist/web/index.html and desktop/app/index.html
npm test                     # the full test suite (npm run test:fast skips the Electron tests)
npm run pages                # the installable web app (PWA) for GitHub Pages, in dist/pages/

cd desktop
npm install
npm start                    # run the desktop app
npm run dist:linux           # .deb, .rpm, Arch .pkg.tar.xz and AppImage into desktop/dist/
npm run dist:arch            # just the Arch package
npm run dist:win             # unpacked Windows build into desktop/dist/win-unpacked/
```

To build the Windows installer, install [NSIS](https://nsis.sourceforge.io/) and run:

```bash
mkdir -p release
makensis installer/windows/installer.nsi   # writes release/Linux-Plus-Quest-Setup-<version>.exe
```

Building the Arch package on a non-Arch system needs `bsdtar` (Debian/Ubuntu: `libarchive-tools`).

The Android app is in `mobile/` (Capacitor); see [docs/MOBILE.md](docs/MOBILE.md). Flatpak, AUR and GitHub Pages are covered in [docs/PACKAGING.md](docs/PACKAGING.md).

### Project layout

```
src/                 app source, concatenated in a fixed order into one HTML file
  1x_lessons_*.js    lessons (LESSONS) and regions (DOMAINS); 19_lessons_wilds.js is the good-to-know expansion
  19c_plus_data.js   hands-on tasks (PBQS), story chapters, plain-language hooks, seasonal events
  19d-19h_deep_*.js  deep dives for each exam lesson (DEEP: objective, how, worked example, table, traps, real world, check)
  19i_obj_lessons.js the 14 lessons added in 6.1 for objectives that had none
  19j_why.js         "why not the others" notes for the original exam questions
  19k_q_obj.js       the 122 questions added in 6.1; each has an objective (ob) and per-option notes (w)
  19l_more_*.js      the 20 lessons (with deep dives) added in 6.2
  19m_q_more.js      their 60 linked questions
  19n_wilds_*.js     the 20 Tinker's Wilds lessons (with deep dives) added in 6.3
  19o_q_wilds.js     "why not the others" notes for the Wilds questions, plus 60 new Wilds questions
  1x_q_*.js          battle questions (QS); the correct answer is index 0, shuffled at display time;
                     an l field links a question to a lesson's Quick Check
  2x_engine_*.js     terminal simulator: virtual filesystem, shell parser, commands (C.*)
  27_engine_ent.js   Rocky Linux layer: dnf/rpm, SELinux tools, firewalld zones, nmcli, tuned, kdump
  28_engine_plus.js  mount -a, custom systemd units, find -perm/-user/-exec, ls -d, special bits, chattr +i
  3x_labs_*.js       labs (LABS); each step has a hint, a model answer and an ok(state) check
  35_labs_plus.js    the 14 labs added in 6.0, including the break-it labs
  48_sprites.js      2D full-body sprites (fallback when WebGL is unavailable)
  48b_art.js         2D monsters and treasure chests
  48c_map.js         the parchment world map
  49_chars.js        2D portraits, dialog windows and wearable items
  49c_atlas.js       the Enterprise Keep guardian, monster and landmark
  50_state.js        save data, EXP, levels, badges, toasts
  5x_views_*.js      screens: Camp, map, lessons, battles (with painted backdrops), dungeons, options
  55_items.js        the collectible catalog
  56_meta.js         bits, tickets, chests with pity, dailies, streaks, fever, friendship
  57_meta_views.js   treasure vault, party and collection screens
  58_c3d_core.js     3D engine: shared WebGL renderer, toon materials, animation, lip sync, scheduler
  58b_c3d_crew.js    the eight 3D party members
  58c_c3d_mon.js     the seven 3D monsters, plus 3D hats and glasses
  58d_c3d_detail.js  small detail parts for every model (hidden when drawn small)
  58e_c3d_moves.js   each character's own animations
  67_scene3d.js      3D scenes: the live lab server room, the hall of achievements, the pet
  68a_six_data.js    XK0-006 objectives, flag decoder, command builder, tickets, campaign, RHCSA, kits
  68_six.js          readiness, study plan, journal, spellbook, voice, adaptive battles, report, packs,
                     buddy codes, museum, pet, drills, jobs, CertForge export
  69_deep.js         6.1 Deep Study: lesson deep dives, "why not the others", objective practice, the Exam objectives screen
  19p_output_drills.js  7.0 Read the Signs drills (OUTDRILLS), also added to QS with out, cmd and ev fields
  19q_pbq_more.js    the 25 hands-on tasks added in 7.0 (fix, build and pair parts)
  19r_exam_forms.js  Exam day forms A, B and C (generated by scripts/make-forms.js)
  19s-19u_deep_*.js  deep dives for the Wilds, Enterprise and RHCSA lessons
  29_engine_seven.js sysctl, SELinux booleans, nice/renice, mkfs.xfs, visudo -c, chrony, gpasswd, logrotate, umask, at, grubby
  36_labs_seven.js   the 12 labs added in 7.0
  70_drills.js       Read the Signs: terminal panel, evidence step, drill battles, Training Hall station
  71_examday.js      Exam day simulator (EXAM_CFG), forms, autosave, review and results
  72_pbq7.js         Fix the file and Build the rule task types
  73_review7.js      deep-dive cards in spaced review, cheat sheets
  74_comfort.js      spacing, OpenDyslexic, high contrast, one thing on screen, confidence, Just one card
  75_realvm.js       Real Linux mode (v86 + xterm.js)
  76_teacher.js      Classroom: class codes, progress files, teacher dashboard, CSV
  77_mobile.js       download helper for every platform, Android back button, Install page
  70_seven.css       styles for everything new in 7.0
  59_icons.js        16x16 pixel icon set
  64_arcade.js       Training Hall drills with their puzzle data, plus the riddle of the day
  66_plus.js         review deck, mock exam extras, hands-on tasks, boss rush, routine, quiet mode,
                     study/break timer, stories, events, the realm server, save files
  54_events.js       routing, keyboard and click handling, typewriter dialog
  60_base.css        design tokens, material textures, frames, typography
  61_ui.css          shell, command menu, buttons, dialog windows, gauges, ledgers, modal
  62_screens.css     per-screen layouts
  63_art.css         2D sprite and map animations
  64_arcade.css      Training Hall, battle skills and Quick Checks
  65_detail.css      ornament layer: corner flourishes, gauges, scrollbars
  66_plus.css        5.7 screens: routine, hands-on tasks, events, realm server, quiet mode
  67_six.css         6.0 screens: lab room, plan, library, jobs, drills, museum, pet
kits/                real Linux lab kits (bash scripts: setup, check, clean)
  45_body.html       page shell: command window and status window
  meta.html          page metadata
vendor/three.min.js  Three.js r158 (MIT), inlined by the build
desktop/             Electron wrapper (sandboxed, no Node in the page), icons and bundled fonts
installer/windows/   NSIS installer script
packaging/arch/      PKGBUILD for building the Arch package with makepkg
packaging/flatpak/   Flatpak manifest, launcher, desktop file and AppStream metainfo
packaging/aur/       PKGBUILD and .SRCINFO for the linux-plus-quest-bin AUR package
mobile/              Capacitor project for the Android app (android/ is the Gradle project)
scripts/             build.js, order.js (file order), build-pages.js (PWA), make-forms.js (exam forms)
scripts/vm/          fetch.js and build-image.py: build the Real Linux files (not kept in git)
scripts/test/        the test suite: run-all.js runs everything; fixtures/ holds an old save
.github/workflows/   tests, GitHub Pages, Android and Flatpak builds
docs/screenshots/    images used in this README
```

### Adding a lab

Labs live in `src/3x_labs_*.js`. Each one is an object like this:

```js
{id:'mylab', t:'Title shown in the list', d:7, m:10,           // region, minutes
 story:'What the guardian says to set the scene.',
 setup:s=>{ /* change the starting system state */ },
 steps:[
   {t:'Objective text', hint:'A nudge, not the answer', ans:'the model command',
    ok:s=>/* true when the system state shows the step is done */},
 ]}
```

`npm test` (or just `node scripts/test/labs.js`) must still pass. For each step it checks that the step doesn't already pass, runs the model answer, and checks that it passes afterwards. Set `V=mylab` to print the full transcript.

---

## Privacy

- No accounts, no analytics, and nothing is sent anywhere.
- The desktop app loads only its own bundled files, under a strict Content Security Policy.
- The web version loads its fonts from Google Fonts.
- Real Linux runs entirely on your device, with no network inside the VM.
- Classroom progress files are made only when you press the button, and go only where you send them.

## Disclaimer

This is an independent study aid. It is not affiliated with or endorsed by CompTIA, Red Hat, or the Rocky Enterprise Software Foundation. CompTIA and Linux+ are trademarks of CompTIA, Inc. Always check the official exam objectives for XK0-006.

## License

[MIT](LICENSE) © 2026 Jacob Holby.

Credits: [Three.js](https://threejs.org/) (MIT, see `vendor/THREE-LICENSE.txt`). Fonts under the SIL Open Font License: Cinzel, Alegreya and Alegreya SC, Atkinson Hyperlegible, Pixelify Sans, JetBrains Mono, OpenDyslexic (see `vendor/fonts/OpenDyslexic-LICENSE.txt`). Real Linux: [v86](https://github.com/copy/v86) (BSD-2-Clause), [xterm.js](https://xtermjs.org/) (MIT), and the Alpine Linux guest from [external-sandbox-v86](https://github.com/prime-radiant-inc/external-sandbox-v86) (Apache-2.0 package; Linux, BusyBox, Bash and Alpine keep their own free licences, listed in `vm/NOTICE.txt`). See [THIRD_PARTY.md](THIRD_PARTY.md).
