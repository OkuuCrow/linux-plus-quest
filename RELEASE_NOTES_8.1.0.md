# Linux+ Quest 8.1.0

**A new look.** The whole app has been rebuilt to look and feel like a role-playing game from the 1980s, 1990s and early 2000s: framed windows, pixel fonts, a menu cursor you move with the arrow keys, square-wave sounds, a title screen, and six window styles to choose from. Nothing about your progress changes. The design notes are in `docs/RETRO_UI.md`.

**If you are coming from 7.0, this release also includes everything from 8.0.0**: graded Real Linux labs, a scripting workbench, Debian vs RHEL mode, log detective cases, network labs, six study tools, classroom assignments, community question packs, Anki export, a Spanish interface and the full RHCSA track with a timed practice exam. Those are listed further down.

## Six window styles

Options, Window style:

| Style | Looks like |
|---|---|
| **16-bit** (default) | Blue gradient windows with a bevelled white border and a pointing hand. Change the window colour with red, green and blue sliders. |
| **8-bit** | Black windows with thick white rounded borders and a triangle cursor. |
| **Pastel** | Patterned windows in five flavours: Plain, Mint, Berry, Lemon and Cocoa. |
| **Stone** | Carved stone with gold edges and serif type, like PC role-playing games of the late 90s. |
| **Terminal** | Green, amber or white phosphor on black, with scanlines. Pictures are tinted to match. |
| **Parchment** | The walnut and parchment look from 8.0. |

## What changed everywhere

- **Every box is a window**: cards, dialogs, tables, the command menu, the status window, pop-ups and messages share one frame, with hard pixel edges and whole-pixel shadows.
- **Pixel fonts**: Press Start 2P for titles and menus, DotGothic16 for text, VT323 for Terminal. Code keeps a monospace font, so `l`, `1` and `I` never look alike. A new **Era font** option follows the window style, and Easy-to-read, OpenDyslexic and the system font still take over when you choose them.
- **A menu cursor** beside the choice under your pointer or keyboard focus. The **arrow keys** move it, **Enter** picks, **Esc** goes back a screen.
- **Retro sounds** (with Sounds on): a blip for the cursor, a chime to confirm, a lower one to go back, a fanfare when you level up or win a battle, and a flash when a battle starts. Quiet mode silences all of them.
- **Battles** show the foe and your party in classic status windows under a posterised battlefield.
- **Low-resolution 3D**: the party and the lab rooms are drawn at a low resolution and scaled up.
- **Text speed**: Slow, Normal, Fast or Instant for the crew's messages.
- **A title screen** with Continue and Options when the app opens. You can turn it off.
- **CRT lines** you can turn on for any style.
- **Phones**: the bottom command bar keeps its icons, with small pixel labels.

## Also in this release: 8.0.0

8.0 added sixteen new tools.

### Graded Real Linux labs
Dungeons, then Real Linux, then Graded labs: 14 scenarios that the app sets up inside the real VM and checks there when you press Check my work. A runaway process, a full disk, a page nobody can read, a new team member, a set-GID team folder, a broken fstab, SSH attackers in a log, a config backup, a script that will not run, a suspicious setuid file, a release symlink, a nightly cron job, a one-line sed edit and a tool folder on PATH. Each has hints and a model answer.

### Scripting workbench
15 Bash challenges, from "hello" to log parsing, getopts flags and safe cleanup. Write the script in the editor and press Run the tests: each test runs your script in the VM and compares its output, errors, exit code and what it left behind.

### Debian vs RHEL
The simulator now speaks the Debian family: apt, apt-get, apt-cache, dpkg, apt-file, ufw and AppArmor, and Red Hat-only commands are "not found" on a Debian machine (and the other way round). Six labs show **Play this lab as: Rocky or Debian**. Library, Debian vs RHEL has the same jobs side by side.

### Log detective
8 cases: an app that keeps restarting, a database that stopped taking orders, an expired certificate, a database nobody can find, a 403 after a move, clock skew, a broken deploy, and a lockout after an attack. Read the logs in tabs, put the events in order, tap the line that proves the cause, then choose the cause and the fix.

### Network labs
4 labs across a client, a router, a DNS server and a web server. ssh from one to another, and fix a router that does not forward, a name that will not resolve, a site that times out and then refuses, and a lost DNS record.

### Study tools
- **Final week mode.** Set your exam date in the study plan. In the last seven days, camp shows the same short list each day from your weakest objectives, an Exam day form three days out, and nothing new in the last two days.
- **Command explainer.** Library, Command explainer: paste a command line and see what each command, option, value, pipe and redirection does.
- **Energy check-in.** Low, medium or high, and camp suggests a session that fits.
- **Study with me.** A quiet room where the party studies beside you, using your focus and break lengths.
- **Welcome back plan.** After four or more days away, a 15-minute way back in. Nothing is lost.
- **Calendar export.** The study plan as an .ics file: one event per study day with its list and a reminder, plus the exam day. Works with Google Calendar, Apple Calendar, Outlook and Thunderbird.

### Classroom assignments
Teachers build an assignment from lessons, dungeon labs, objective practice (a number of answers and a target score), Real Linux labs, scripts, log cases and Exam day forms, add a due date, and send the file. Students load it in Classroom; items tick off from their own progress and the assignment shows on camp when it is due soon. The next progress file tells the teacher's dashboard who finished and whether it was on time.

### Community question packs
The repo has a `packs/` folder. Every pack in it is checked by `scripts/test/packs.js` and built into the app (Library, Community packs). Four to start: Vim survival, Regex ready, systemd beyond start and stop, and Shell traps (48 questions). `packs/README.md` explains the format for anyone who wants to add one with a pull request.

### Anki export
Library, Export to Anki: every exam question, one domain, the questions you got wrong, the RHCSA questions, your own packs, or the spellbook. The file carries Anki's import headers (deck, note type, tags), so Anki 2.1.55 or newer imports it in one step.

### Spanish
Options, Language, Español. Menus, buttons, headings, settings and messages are in Spanish. Lessons, questions, labs and the crew's dialog stay in English, because the exam is in English.

### The full RHCSA track
Jobs, RHCSA track follows Red Hat's ten EX200 objective groups for RHEL 10. 7 new lessons, each with a deep dive (15 lessons in all): RPM repositories and Flatpak, shell scripts, processes and tuning and logs, scheduling and time and the boot loader, VFAT and ext4 and permission problems, IPv4 and IPv6, SSH keys and default permissions. 59 new questions (84 in all), and labs matched to every group, including Real Linux labs.

### Timed RHCSA practice exam
15 tasks on two machines against a 1, 1.5 or 2.5 hour clock:
- **node2** is a Rocky Linux server in the simulator, for LVM and swap, XFS mounts, services, SELinux ports, contexts and booleans, firewalld, nmcli, host name, sudo rules, password ageing, tuned, chrony, kernel arguments, the default target and repositories.
- **node1** is Real Linux, for scripts, find, grep, tar, links, users and groups, set-GID folders, cron, umask and fstab.

Nothing is checked until you grade or time runs out, and then everything is checked from the saved settings, the way the real exam checks after a reboot. You get a score out of 300 (210 is the pass mark people usually report), a breakdown by objective, and a model answer for every task. Where Real Linux cannot start, the exam runs on node2 alone with 12 tasks.

### Simulator
LVM sizes in M as well as G, vgcreate -s, systemctl get-default, set-default and isolate, swapon -a, swap on logical volumes, chage -d and passwd -e.

### 8.0 in numbers

| | 7.0 | 8.0 |
|---|:-:|:-:|
| Dungeon labs | 62 | 72 |
| Graded Real Linux labs | 0 | 14 |
| Workbench challenges | 0 | 15 |
| Log detective cases | 0 | 8 |
| RHCSA lessons / questions | 8 / 25 | 15 / 84 |
| RHCSA exam tasks | 0 | 33 |
| Community packs | 0 | 4 |
| Interface languages | 1 | 2 |
| Test checks | 12 | 16 |

## Your progress

Saves from 8.0, 7.0 and earlier load as they are; new 8.0 and 8.1 settings start at their defaults. The first time, the app switches to the 16-bit style and the Era font; if you had chosen Easy-to-read, OpenDyslexic or the system font, that choice is kept. Pick Parchment in Options to get the 8.0 look back.

## Downloads

| System | File |
|---|---|
| Debian, Ubuntu, Mint | `linux-plus-quest_8.1.0_amd64.deb` |
| Fedora, RHEL, Rocky, openSUSE | `linux-plus-quest-8.1.0.x86_64.rpm` |
| Arch, Manjaro | `linux-plus-quest-8.1.0-x86_64.pkg.tar.xz` |
| Any Linux (AppImage) | `Linux-Plus-Quest-8.1.0-x86_64.AppImage` |
| Windows (installer) | `Linux-Plus-Quest-Setup-8.1.0.exe` |
| Windows (portable) | `Linux-Plus-Quest-8.1.0-Windows-portable.zip` |
| Any browser (single file) | `linux-plus-quest-web-8.1.0.html` |
| Android | from the Android workflow |
| Website | [okuucrow.github.io/linux-plus-quest](https://okuucrow.github.io/linux-plus-quest/) |

The Windows builds are still not code-signed (see docs/SIGNING.md).

## What was built and tested where

Built and tested in the build environment (all 17 checks of `npm test` pass):
- The new `retro` check: all six window styles on all 45 screens, the title screen, arrow keys, the window colour sliders, text speed, and moving an older save.
- Everything from 8.0: content, the 72 labs (dual-family labs on both Rocky and Debian), the 14 graded Real Linux labs, 15 workbench challenges, 8 log cases, community packs, every lab step, every hands-on task, Exam day, features, the Spanish interface, the RHCSA exam, Real Linux in Node and in the desktop app, the Electron crawler (which clicked 1,191 buttons) and the offline website.
- Screenshots of every screen in the 16-bit style, the main screens in all six styles, and the phone layout were checked by eye.
- The .deb, .rpm, Arch, AppImage, Windows and web packages were built and their contents checked.

Built only by GitHub Actions: the Android APK and the Flatpak. Not tested on a real device: iOS, Android and Windows.

## Third-party software

New in 8.1: Press Start 2P, DotGothic16, VT323 and Silkscreen (all SIL Open Font License 1.1, from fontsource 6.0). Unchanged since 7.0: OpenDyslexic (SIL OFL), v86 (BSD-2-Clause), xterm.js (MIT), Capacitor (MIT) and the Alpine Linux guest. Details are in THIRD_PARTY.md.
