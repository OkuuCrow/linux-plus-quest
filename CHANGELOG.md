# Changelog

## 8.1.0 — 2026-12-29

A new look after role-playing games of the 1980s, 1990s and early 2000s. Design notes in docs/RETRO_UI.md.

### Window styles
- **16-bit** (new default): blue gradient windows with a bevelled white border, a pointing-hand cursor, and red, green and blue sliders for the window colour.
- **8-bit**: black windows, thick white rounded borders, a triangle cursor.
- **Pastel**: patterned windows in five flavours (Plain, Mint, Berry, Lemon, Cocoa).
- **Stone**: carved stone and gold, serif type, like PC role-playing games of the late 90s.
- **Terminal**: green, amber or white phosphor on black, with scanlines; pictures are tinted to match.
- **Parchment**: the 8.0 look.

### Everywhere
- Every card, dialog, table, menu, status panel and toast is the same window. Hard pixel edges and whole-pixel shadows.
- Pixel fonts (Press Start 2P, DotGothic16, VT323, Silkscreen), bundled for the desktop app and inlined in the web build. Code blocks keep a monospace font. A new Era font option follows the window style; Easy-to-read, OpenDyslexic and the system font still win when chosen.
- A menu cursor next to the focused or hovered choice. Arrow keys move it between choices, Enter picks, Escape goes back.
- Square-wave sounds for cursor, confirm and back; fanfares for level-ups and victories; a flash when a battle starts. Only with Sounds on, never in Quiet mode.
- Text speed: Slow, Normal, Fast, Instant.
- A title screen with Continue and Options (can be turned off), and optional CRT lines.
- Battles: foe and party status windows under the battlefield, and a posterised battlefield and world map.
- The 3D characters and lab rooms render at low resolution.
- Windows open in four quick steps; Calm motion and Quiet mode turn all movement off.
- Phones: the bottom command bar shows icons with small pixel labels.

### Moving from 8.0
- Saves move to the 16-bit style and the Era font once. An explicit reading-font choice is kept. Pick Parchment in Options, Window style, to go back.

### Tests
- New `retro` check: all six styles on every screen, the title screen, arrow keys, window colour, text speed and an old save. 17 checks in all.

## 8.0.0 — 2026-12-29

Sixteen new tools: graded labs on Real Linux, more ways to study, sharing, Spanish, and the full RHCSA track.

### Hands-on
- **Graded Real Linux labs**: 14 scenarios set up and checked inside the real VM through a new control channel on the second serial port (runaway process, full disk, unreadable page, new team member, set-GID team folder, broken fstab, SSH attackers in a log, config backup, a script that will not run, a suspicious setuid file, a release symlink, a nightly cron job, a sed edit, PATH).
- **Scripting workbench**: 15 Bash challenges with an editor; the tests run your script in the VM and compare output, errors, exit codes and side effects.
- **Debian vs RHEL mode**: the simulator learned apt, apt-get, apt-cache, dpkg, apt-file, ufw and AppArmor. Six labs can be played as Rocky or Debian, and a new page compares the two families side by side.
- **Log detective**: 8 cases. Read the logs in tabs, put the events in order, tap the line that proves the cause, then pick the cause and the fix.
- **Multi-host network labs**: 4 labs over a client, a router, a DNS server and a web server, with ssh between them and forwarding, name resolution, firewall and DNS-record faults.

### Study tools
- **Final week mode**: in the seven days before your exam date, camp shows a short daily list from your weakest objectives, an Exam day form three days out, and a light last day.
- **Command explainer**: paste any command line and each command, option, value, pipe and redirection is explained, with links to lessons.
- **Energy check-in**: low, medium or high, with a matching session.
- **Study with me**: a quiet room with the party and your focus timer; rounds and minutes are counted.
- **Welcome back plan**: after four or more days away, a short way back in.
- **Calendar export**: the study plan as an .ics file with a reminder per study day and the exam date.

### Sharing and classrooms
- **Classroom assignments**: lessons, dungeon labs, objective practice with a target, Real Linux labs, scripts, log cases and Exam day forms, with a due date. Students load the file; items tick off from their own progress; progress files report completion and lateness to the teacher's dashboard.
- **Community question packs**: a `packs/` folder in the repo, checked by `scripts/test/packs.js` and built into the app. Four packs to start (vim, regular expressions, systemd, shell traps).
- **Anki export**: every exam question, one domain, your missed questions, RHCSA, your packs or the spellbook, as a tab-separated file with Anki's import headers.
- **Spanish interface**: menus, buttons, headings, settings and messages, switched in Options. Lessons, questions and labs stay in English.

### RHCSA
- **Full RHCSA track**: Red Hat's ten EX200 objective groups for RHEL 10, 7 new lessons with deep dives (15 in all), 59 new questions (84 in all), and labs matched to each group, including Real Linux labs.
- **Timed RHCSA practice exam**: 15 tasks on two machines, node2 on the Rocky Linux simulator (storage, services, SELinux, firewall, networking, boot) and node1 on Real Linux (files, scripts, users, cron), against a 1, 1.5 or 2.5 hour clock. Checked from the saved settings, scored out of 300, with every model answer afterwards. Without Real Linux it runs on node2 alone.

### Simulator
- LVM sizes in M and G (lvcreate -L 512M), vgcreate -s, systemctl get-default, set-default and isolate, swapon -a from fstab, swap on logical volumes, chage -d and passwd -e.

### Tests
- New: `packs`, `i18n` and `rhcsa`; `vmlabs` also plays the node1 exam tasks; `realvm` runs a graded lab, the workbench and an RHCSA exam through the desktop app; `labs` plays the dual-family labs on both families. 16 checks in all.

### Fixes
- Pip's label read "Pip, the your guide".

## 7.0.0 — 2026-12-28

The roadmap release: exam realism, real Linux, deep study everywhere, comfort settings, classroom mode and phones.

### Exam realism
- **Exam day simulator**: 3 hands-on tasks first, then 87 multiple-choice questions; navigator grid, flag for review, cross-out, review screen, autosave and resume; standard, 1.5x, 2x or untimed; results with an estimated scaled score, domain breakdown, weakest objectives and every missed question explained. Settings in `EXAM_CFG`, checked against CompTIA's published numbers (up to 90 questions, 90 minutes, 720 on 100 to 900).
- **Forms A, B and C**: three fixed 90-item exams weighted by domain, with no overlap (`scripts/make-forms.js`).
- **Read the Signs**: 79 output drills across all 29 objectives, with an optional evidence step; a Training Hall station and a screen by objective.
- **Hands-on tasks**: 25 new (40 in total) with three new kinds: Fix the file, Build the rule, Match symptom to cause. Partial credit everywhere.

### Labs
- **Real Linux (beta)**: a real Alpine Linux kernel and shell boot inside the app in the v86 emulator, with an xterm.js terminal. Falls back to the simulator where WebAssembly or the files are not available.
- **12 new labs** (62 in total): sysctl, SELinux booleans, nice/renice, XFS data disk, offboarding, sudo drop-in, chrony, gpasswd, logrotate, umask, at, grubby. The simulator learned the commands they need.

### Deep study
- Deep dives for the remaining 60 lessons (38 Wilds, 14 Enterprise, 8 RHCSA starter). Every lesson has one now.
- Deep-dive "Check yourself" cards join spaced review (Again, Good, Easy) with a daily cap for new cards.
- Printable cheat sheets for every domain, Good to know, Enterprise and RHCSA.

### Comfort
- Line spacing, letter spacing, OpenDyslexic, high contrast, One thing on screen.
- "How sure were you?" confidence rating; lucky guesses return tomorrow.
- Just one card.

### Classroom and distribution
- Classroom mode with no server: class codes, student progress files, a teacher dashboard and CSV export.
- Installable web app for GitHub Pages (manifest, service worker, iOS Home Screen tags), with a Pages workflow.
- Android app with Capacitor (back button, saving through the Share sheet) and a workflow that builds a debug APK on every push and a signed release on tags when the signing secrets exist.
- AppImage target, Flatpak manifest and workflow, AUR `-bin` PKGBUILD, docs/PACKAGING.md and docs/MOBILE.md.
- Mobile layout pass.

### Tests
- `npm test`: syntax and duplicate names, content validation (now including drills, forms and every lesson's deep dive), every lab step, every hands-on task played, a full Exam day sitting with a restart, the 7.0 features, the Android bridge, a jsdom smoke test with a 6.3.0 save, the Electron crawler, a Real Linux boot, and the offline web app. Runs in GitHub Actions.

### Fixes
- The swap lab's last step passed too early (found by the new lab test).

## 6.3.0 — 2026-12-26

More good-to-know content in Tinker's Wilds.

### New lessons (20, all with deep dives)
- **Self-hosting:** Podman Quadlet, restic and Borg, dnsmasq/Pi-hole/unbound, Caddy, Prometheus and Grafana, Syncthing, Tailscale and mesh VPNs
- **Security:** systemd service sandboxing, FIDO2 security keys, firmware updates with fwupd
- **Desktop and hardware:** laptop power, PipeWire, CUPS printing, UEFI boot entries and dual boot, immutable distros
- **Developer workflow:** Make, Git hooks and pre-commit, eBPF tools, Distrobox and Toolbx, community repositories (AUR, COPR, PPA, OBS)

### Questions
- 60 new Wilds questions, three linked to each new lesson's Quick Check.
- "Why not the others?" notes for all 106 existing Wilds questions, so every one of the 166 Wilds questions explains its wrong options.

### Totals
- 159 lessons (107 with deep dives) and 611 questions. Tinker's Wilds now has 58 lessons and 166 questions.

## 6.2.0 — 2026-12-26

20 more lessons, built the same way as 6.1: each has an XK0-006 objective, a full deep dive and three linked questions with every wrong option explained.

### New lessons
- **System Management:** GPU drivers (1.2); ext4/XFS/Btrfs/tmpfs tools (1.3); NFS, SMB and autofs (1.3); IPv6 in practice (1.4); VM disks, cloning, snapshots and templates (1.7)
- **Services and Users:** file operations and file types (2.1); finding and comparing files (2.1); Flatpak, Snap, AppImage and language package managers (2.4); systemd analysis (2.5)
- **Security:** PAM stacks and control flags (3.1); SSH keys, config, tunnels and SFTP jails (3.3); certificates and PKI (3.5)
- **Automation and Scripting:** Ansible roles, handlers and vault (4.1); OpenTofu/Terraform (4.1); advanced Bash (4.2); Python admin scripts (4.3); Git for teams (4.4)
- **Troubleshooting:** failed package installs and updates (5.1); memory, OOM and leaks (5.1); storage latency and I/O (5.4)

### Questions
- 60 new questions (3 per lesson) that also appear in each lesson's Quick Check, with per-option explanations. 551 questions in total, 395 of them exam questions.

### Totals
- 139 lessons, 87 exam lessons with a deep dive.

## 6.1.0 — 2026-12-26

Deep Study: much more detailed study content, organised by the official XK0-006 objectives.

### Lessons
- **Deep dive in all 67 exam lessons**, below the key facts. Each one has:
  - How it works: two or three plain-language paragraphs
  - a worked terminal example (command, output, and what it means)
  - a comparison table
  - three to five extra exam traps
  - a real-world scenario
  - flip-card self-checks
  Sections stay open or closed as you left them, and the deep dive can be read aloud.
- **14 new lessons** for objectives that had no lesson or a thin one: network tools, backup strategy, redirection, the account lifecycle, job control, container images and networks, firewall concepts, account hardening, compliance and secure disposal, Python, responsible AI use, security troubleshooting, monitoring, and performance tuning (119 lessons in total).
- Every exam lesson shows its objective number and has a **Practice objective** button.

### Questions
- **122 new exam questions** (491 in total), aimed at the thinnest objectives. Every objective now has at least 7.
- **"Why not the others?"** for all 335 exam questions: every wrong option has its own short explanation. It appears after each battle answer (open by default when you miss), in Quick Checks, and in the mock exam review.

### Study by objective
- New **Exam objectives** screen in the Library: all 29 objectives with their lessons, question counts, recent accuracy, and Study and Practice buttons.
- New objective practice battles (10 questions, missed and unseen ones first).
- Lessons and new questions carry their objective explicitly. The readiness estimate, the mock exam breakdown and the CertForge export now use the real exam domains rather than the game regions.

## 6.0.0 — 2026-12-25

The biggest update so far: every lab is now 3D and interactive, there are 14 new labs, and two new menus (Jobs and Library).

### Labs
- **3D server room in every lab.** It's built live from the simulated system:
  - services as rack units with status lights
  - disks as drive bays
  - the firewall as a gate with plaques for open ports
  - an SELinux shield, a DNS globe and a clock for cron jobs
  - files as crates showing permissions, immutability and special bits
  - users as pawns
  - the region guardian, who cheers when you finish a step

  Drag to look around, and click anything to inspect it and drop the matching command into the terminal. After each command the room says what changed, and a "Just used" shelf shows the paths your last commands touched. It can be turned off in Options.
- **14 new labs (50 in total):** archive, pathenv, teamdir, myunit, cronbak, findaudit, pwpolicy, attrs, logscan and killhog, plus four break-it labs: SSH config, fstab, permissions and DNS.
- **Simulator:**
  - `mount -a` reads fstab and reports real errors
  - custom systemd units load with `daemon-reload`
  - `find -perm/-user/-group/-exec`, `ls -d`, and 4-digit `chmod`
  - special bits show in listings
  - `chattr +i` blocks rm, mv, sed -i and tee
  - `blkid` and `findmnt` work, and `head -N`/`tail -N` are accepted
  - /tmp is 1777, and /etc/systemd/system, /usr/local/bin, /srv and /opt exist by default

### Jobs
- **First week on the job:** a 5-day campaign, with +100 bits for each day.
- **Helpdesk queue:** 12 tickets, scored with 1 to 3 stars against a par number of commands.
- **Real Linux kits:** 8 bash scripts (setup, check, clean), each with a verification code. 6 work in a home folder and 2 need a VM.
- **RHCSA starter track:** 8 lessons, 25 questions, an RHCSA practice battle and 22 matched labs.

### Library
- Readiness estimate, a study plan with an exam date, the spellbook (162 commands), the mistake journal, a weekly report card (can be saved as a PNG), custom question packs (import/export), study buddy codes with a weekly challenge, and a 3D hall of achievements.

### Everywhere
- **New drills:** Flag decoder (30 commands) and Command builder (25 puzzles).
- **Adaptive region battles**, which can be turned off in Options.
- **Read aloud**, turned on in Options.
- **Pebble the penguin pet** on the Camp.
- **Mock exams** now record the per-region breakdown and time taken.
- **Lessons** now record the date you read them.

### CertForge export
- Options → Export for CertForge writes XK0-006 progress in the CertForge progress-file format, mapped to the 29 official objectives.
- **Merge mode** keeps every existing exam, device and lesson date untouched and adds Linux+ Quest as its own device.
- **Standalone mode** writes a file with only Linux+ Quest progress.
- Mock exams from before 6.0 are not exported, because they lack the per-region breakdown.

### Checked
- The crawler clicked 764 buttons across 53 screens with no script errors.
- All 50 labs and all 12 tickets pass with their model answers.
- The 6 home-folder kits were run end to end on real bash, and the 2 VM kits pass a syntax check.
- The CertForge merge was checked against a real CertForge progress file: other exams and existing devices are unchanged.

## 5.7.0 — 2026-12-24

A big release for passing the exam, staying focused and having fun.

### Exam prep
- **Mock exam:** the Grand Tournament is now a 90-question, 90-minute mock exam weighted like XK0-006. The results show the time used, and missed questions go into the review deck.
- **Weak-spot review** with spaced repetition. A missed question returns after 10 minutes, then after 1, 2, 4, 8, 16 and 32 days as long as you keep answering it right. A card on the Battle page shows what is due.
- **15 hands-on tasks**, practice versions of performance-based questions, across all five exam regions. Four kinds:
  - put the steps in order
  - drag and drop (click or drag)
  - fill in config lines
  - select all that apply

  Every part has an explanation, shows the correct answer when you miss, and gives XP and bits.
- **Explain it differently:** after answering any battle question, a button shows a plain-language analogy (40 topics) and the key point of the closest matching lesson, with a link to it.

### Focus
- **Just 5 minutes:** a one-tap quick session from the Camp: five questions, due ones first, then new ones.
- **Today's routine:** warm up, learn, battle, review, in the same order every day. The next step is highlighted, and finishing all four gives +60 bits.
- **Simple camp** option: the Camp shows only the routine and the next step.
- **Quiet mode** option: no confetti, sounds or movement, and softer colors.
- **Study and break timer:** focus rounds are followed by a break (3, 5 or 10 minutes), then a gentle "one more round?"

### Fun
- **Boss rush:** seven guardians in a row, five questions each, three hearts for the whole run. It unlocks after beating every region boss. Clearing it gives +300 bits, and 2 tickets the first time.
- **24 story chapters**, three for each character, unlocked at friendship levels 2, 4 and 6 (Pip at adventurer levels 3, 6 and 10). They're shown one line at a time, and each gives +40 bits the first time.
- **Seasonal events** with limited hats: Winter Lights Festival (Frost crown), Bloom Week (Blossom wreath), Summer Uptime (Straw sun hat) and Lantern Night (Lantern pumpkin). Earn the hat with 25 correct answers during the event. Event hats never appear in chests or the shop.
- **The realm server:** a free-roam sandbox with a Rocky-style filesystem, logs and services. Five hidden runestones teach `ls -a`, `sudo grep`, `find`, `chmod`, `systemctl` and `journalctl`. Each is worth 30 bits, and finding all five gives a ticket and a badge.
- **4 new badges:** Hands on, Unbroken, Rune reader and Storyteller.

### Practical
- **Save files:** download progress as a `.json` file and load it in either the web version or the desktop app.
- **Windows signing workflow:** `.github/workflows/windows.yml` builds the installer and portable app on GitHub, and signs every `.exe` with Azure Artifact Signing when the secrets are set. Setup steps are in `docs/SIGNING.md`.

### Checked
- The crawler clicked 455 buttons across 33 screens, including every new feature, with no script errors. All 36 labs pass, and all five runestones were verified with real commands.

## 5.3.0 — 2026-12-21

More detail everywhere, without changing the look.

### Added
- **Each character has its own animations.** Every party member idles, waves, cheers, thinks and attacks in its own way:
  - Pip: stiff robot steps; spins when happy.
  - Ore: taps a hoof; overhead pickaxe swing.
  - Marlo: sways like a deck at sea; salutes; peers through the spyglass.
  - Bastion: stands at attention, checks left and right; shield charge.
  - Octavia: floats; waves with both arms; twirls; taps her head with the wrench.
  - Vesper: tips a hat; magnifier to the eye; quick lunge.
  - Rook: fidgets and rubs his hands; sneaky finger wiggle; throws a gadget.
  - Atlas: everything at half speed; sips his coffee; checks the clipboard.
  - Every monster has its own idle and attack (Golem slam, Slime leap, Fork Bomb swell, Imp dive and more).
- **8 new cosmetics** from treasure chests, each with a 3D model and a 2D fallback drawing:
  - Hats: Tasselled fez, Toadstool cap, Pirate bicorne, Knight's helm, Dragon horns (legendary).
  - Face items: Brass goggles, Masquerade mask, Cyber visor.
- **More detailed models**:
  - Belts and buckles, buttons, pockets with tools, rivets, pauldrons, knee patches and cuffs.
  - Octavia's suction cups and tool belt; Vesper's trench coat; Rook's work goggles; Atlas's pens and ID badge.
  - Cheek blush and a second catchlight in every eye.
  - Monsters get glowing cracks and moss, stitches, fangs, glossy highlights, bubbles and puddles.
- **Richer shading**: a 5-step toon ramp, a painted grain and a warm rim light, all done in the shader with no added geometry.
- **More detailed interface**, same design:
  - Engraved corner flourishes on parchment windows, cards and dialogs.
  - Riveted title plaques.
  - Gilt end caps and a slow glint on gauges.
  - A gold sweep on button hover.
  - A gem marker on the active menu entry.
  - A notch on the selected tab.
  - Framed portraits.
  - Themed scrollbars.

### Fixed
- The battle panel keeps its dark background. An ornament rule had turned it into parchment, which made the question text faint.

### Performance
- Small details are hidden automatically when a character is drawn under 76 px, and tiny parts skip the ink outline.
- The painted grain is skipped on computers without a graphics card.
- Measured in software rendering: 61 fps with 13 live characters on screen and no long frames.

## 5.1.1 — 2026-12-21

A visual fix and bug-hunt release.

### Fixed
- **Window frames**: the gold frame artwork had no built-in size, so the browser stretched it across whole panels before slicing it. The corner brackets turned into long gold bars and the dialog box got a thick black border. The frames now have a fixed size, so the corners and double lines stay crisp at every screen scale.
- **Octavia's model**: rebuilt so her arms and all six tentacles come out of her body instead of floating beside it. She now has a proper mantle, attached goggles and a wrench in her hand, and she's framed wider so nothing gets clipped.
- **Open tube ends**: every limb, tentacle, tail and pipe on every model now has rounded end caps, so no black holes show at the joints.
- **Defeated monsters** fall backward and stay in frame instead of tipping out of the window.
- **Fork Bomb's minis** orbit clear of the body instead of clipping through it.
- **Memory Leak and Segfault Slime** are now drawn solid, which fixes the see-through rendering glitches.
- **Outline buttons on parchment** (Challenge, Restart lab, Give me a hint and others) used light text on light paper. They now use dark ink inside parchment panels and stay light on the dark page.
- Muted text and tags in Training Hall stations and pop-ups now use the parchment colors, so they're readable.
- Software-rendered 3D (no GPU) renders a little sharper.

### Checked
- An automated crawler clicked 333 buttons across 21 screens and drills with no script errors; all 36 labs still pass their checks.

## 5.1.0 — 2026-12-20

### Added
- **Training Hall**, a new screen with five drills, each hosted by a party member:
  - Spellcraft: 40 command-building puzzles with decoy tiles; flag order doesn't matter.
  - Order of Rites: 16 sequences to put in order.
  - Permission Forge: toggle permission bits, read octal values and work out umasks.
  - Rune Match: memory pairs with six decks.
  - Quick Draw: a 60-second typing challenge with 50 tasks.
- **Battle skills**: right answers earn MP to spend on Scan, Focus and Guard (keys S, F and G).
- **Tinker's Wilds expansion**: 28 new good-to-know lessons (38 total) and 85 new questions (106 total).
- **Quick Checks**: interactive questions at the end of lessons, with instant feedback and no penalty.
- **Rook's riddle of the day** on the Camp screen.
- A new daily bounty (win Training Hall drills) and four new badges: Sparring partner, Drill master, Spellbook, Tactician.

## 5.0.0 — 2026-12-20

### Added
- **3D characters.** The eight party members and seven monsters are now low-poly toon-shaded 3D models, drawn with Three.js (bundled, works offline).
  - Mouths move in time with the typewriter dialog, opening wider on vowels.
  - Idle life: breathing, blinking, glancing around, eyes that follow the pointer, plus per-character motion (tentacles, tails, steam, antenna).
  - Reactions: a wave and hello on hover, and battle states (cheer, think, attack, hurt, defeated).
  - All 15 hats and 3 glasses have 3D versions. The propeller and halo spin.
  - One shared renderer with a per-frame time budget, a lighter mode for software rendering, and the 2D art as a fallback when WebGL is missing.
- **Traditional RPG redesign** of every screen:
  - New design system: walnut, parchment, antique gold, forest green and burgundy, with paper, wood, stone and leather textures.
  - Carved wooden frames with gold corner brackets, gilt-edged parchment panels and engraved title plaques.
  - A command menu window on the right with a gold gauntlet cursor, and a status window with the party leader, level, EXP and purse.
  - Typography: Cinzel titles, Alegreya body text, a pixel font for small labels.
  - 31 hand-placed 16x16 pixel icons replace the old icons and symbols.
  - A parchment world map with ink coastlines, a compass rose, a cartouche and ribbon banners.
  - Painted battle backdrops for every region, a Dragon Quest style command window, and Dragon Quest style dialog boxes.
  - A wooden quest board with wax-sealed notices, a party stage, a tome-style lesson page and a scroll quest log.
  - Redrawn treasure chests in wood and iron.
  - A Night theme in leather and gold, and a phone layout with a bottom menu bar.
- **Arch Linux package** (`.pkg.tar.xz`) and a `PKGBUILD` in `packaging/arch/`.
- A "Book serif" font option (the new default). Easy-to-read Atkinson Hyperlegible and the system font are still available.

### Fixed
- Elements with the `hidden` attribute could still show, such as the Skip button after a chest opened.

## 4.1.0 — 2026-12-17

### Added
- **Enterprise Keep**, a seventh region for Rocky Linux and RHEL-family work. It's a bonus track, so it doesn't change your exam-readiness score.
  - Atlas, a tortoise sysadmin guardian, with a full animated sprite, portrait, bio, stats and dialog lines.
  - Regular battles against a new monster, the Unpatched CVE Gremlin.
  - 14 lessons: the RHEL family, dnf in depth, BaseOS/AppStream/CRB/EPEL, subscriptions, Cockpit, tuned and kdump, SELinux in production, nmcli networking, XFS and Stratis storage, identity management, patch and change management, major upgrades (Leapp, migrate2rocky), Podman, and Ansible at scale.
  - 50 new battle questions.
  - 6 dungeon labs: Rocky repos (CRB and EPEL), the Cockpit web console, an SELinux custom port and folder, Security patch night (boss), tuned and crash capture, and a static IP with nmcli plus a firewalld rich rule.
- The simulated terminal now behaves like a Rocky Linux server:
  - Package management: `dnf` repos, install, history and undo, security updateinfo, and `needs-restarting`. Plus `rpm -q*`.
  - SELinux: `semanage port`/`fcontext`, `restorecon`, `audit2why`, and `ausearch` for AVC denials.
  - Networking: firewalld zones and rich rules, `nmcli`.
  - Tuning: `tuned-adm`, `kdumpctl`.
  - Kernel updates that take effect after a reboot.

### Fixed
- The Treasure vault pop-up no longer shakes while a chest opens. The chest animation was overflowing the dialog, so its scrollbar kept toggling and the dialog kept resizing.
- A few leftover "capsule" wordings now say "chest".

## 4.0.0
- Full RPG redesign: parchment and night themes, pixel headings, an illustrated world map, turn-based quiz battles with monsters, full-body animated party members, typewriter dialog, and treasure chests.

## 3.0.0
- Engagement layer: bits, chest tickets, gacha chests with pity, 81 collectibles, daily bounties, streak shields, fever combos, lucky drops, and crew friendship.
- Bonus "good to know" region.

## 2.x
- Desktop builds (.deb, .rpm, Windows), more lessons and labs, unique characters per region.

## 1.0.0
- First web version: lessons, quizzes, and simulated terminal labs.
