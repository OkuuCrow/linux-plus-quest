<div align="center">

# Linux+ Quest

**Study for CompTIA Linux+ (XK0-006) as a calm, game-like adventure.**
Short lessons, quiz battles, hands-on labs, a real Linux VM and a full practice exam, designed for people with ADHD and autism.

[![Version](https://img.shields.io/badge/version-8.1.0-c9a44c)](https://github.com/OkuuCrow/linux-plus-quest/releases/latest)
[![Tests](https://github.com/OkuuCrow/linux-plus-quest/actions/workflows/test.yml/badge.svg)](https://github.com/OkuuCrow/linux-plus-quest/actions/workflows/test.yml)
[![Website](https://img.shields.io/badge/play-in%20your%20browser-2f6b4f)](https://okuucrow.github.io/linux-plus-quest/)
[![Platforms](https://img.shields.io/badge/platforms-Linux%20%7C%20Windows%20%7C%20Android%20%7C%20iOS%20%7C%20Web-35543a)](#install)
[![License](https://img.shields.io/badge/license-MIT-6b4f2f)](LICENSE)

### [▶ Play now: okuucrow.github.io/linux-plus-quest](https://okuucrow.github.io/linux-plus-quest/)

[Download](https://github.com/OkuuCrow/linux-plus-quest/releases/latest) · [Install on your phone](#phones-and-tablets) · [What's new in 8.1](#new-in-81) · [Changelog](CHANGELOG.md)

![Camp: Pip's dialog window, a wooden quest board with pinned notices, and the adventurer ledger](docs/screenshots/01-camp.png)

</div>

---

## Contents

- [Why this exists](#why-this-exists)
- [Play it](#play-it)
- [What's inside](#whats-inside)
- [New in 8.1](#new-in-81)
- [New in 8.0](#new-in-80)
- [Features](#features)
- [Screenshots](#screenshots)
- [Install](#install)
- [Your progress](#your-progress)
- [Controls and comfort options](#controls-and-comfort-options)
- [For teachers](#for-teachers)
- [Build from source](#build-from-source)
- [Privacy](#privacy)
- [Version history](#version-history)
- [Disclaimer, license and credits](#disclaimer-license-and-credits)

---

## Why this exists

Most certification study tools are walls of text and timed quizzes. Linux+ Quest teaches the same material in a way that is easier to start and easier to keep going with, especially if you have ADHD or are autistic:

- **Small, predictable steps.** Lessons take a few minutes. Today's routine is the same four steps in the same order every day, with the next one highlighted.
- **Low pressure.** Nothing is lost when you miss a day. Wrong answers come back later for review instead of costing you anything.
- **Your pace, your senses.** Calm motion, quiet mode, no sounds by default, adjustable text, spacing and fonts (including OpenDyslexic), high contrast, and a "one thing on screen" mode.
- **Learning by doing.** Labs in a simulated terminal, a real Linux kernel to play with, and practice versions of the exam's hands-on tasks.
- **Exam realism when you're ready.** A full Exam day simulator with extra-time options, three fixed forms and a clear breakdown of what to study next.

## Play it

| Where | How |
|---|---|
| **In your browser** | Open **[okuucrow.github.io/linux-plus-quest](https://okuucrow.github.io/linux-plus-quest/)**. Nothing to install, and it works offline after the first visit. |
| **iPhone or iPad** | Open the website in Safari, tap **Share**, then **Add to Home Screen**. |
| **Android** | Install the APK, or open the website in Chrome and choose **Install app**. |
| **Linux or Windows desktop** | Download a package from [Releases](https://github.com/OkuuCrow/linux-plus-quest/releases/latest). The desktop app is fully offline. |

## What's inside

| | |
|---|---|
| **159 lessons** | Short reads with key facts, "spells to know" and Quick Checks. **Every lesson has a deep dive**: how it works, a worked terminal example, a comparison table, exam traps, a real-world story and flip-card checks |
| **690 battle questions** | 474 in the five exam domains, including 79 output-reading drills. Every exam and Wilds question explains every wrong option |
| **Exam day simulator** | 90 items (3 hands-on tasks + 87 questions), three fixed forms, extra-time options, autosave |
| **40 hands-on tasks** | Practice performance-based questions: put in order, drag and drop, fill in, select all, fix the file, build the rule, match symptom to cause, all with partial credit |
| **72 dungeon labs** | Hands-on tasks in a simulated terminal, each with a clickable 3D server room. Six can be played on Rocky or Debian, four span several machines |
| **Real Linux (beta)** | A real Linux kernel and shell that boots inside the app, with 14 graded labs and a Bash scripting workbench (15 challenges) |
| **8 Log detective cases** | Read the logs, order the events, point at the proof, name the cause and the fix |
| **12 helpdesk tickets** | Real-world requests solved in the terminal, scored with stars |
| **8 real Linux kits** | Scripts that run labs on your own VM or container ([`kits/`](kits/)) |
| **RHCSA track** | All ten RHEL 10 objective groups: 15 lessons with deep dives, 84 questions, matched labs and a timed two-machine practice exam |
| **8 Training Hall drills** | Spellcraft, Order of Rites, Permission Forge, Rune Match, Quick Draw, Flag decoder, Command builder and Read the Signs, plus a riddle of the day |
| **Spaced review** | Missed questions and deep-dive cards come back right before you would forget them |
| **Cheat sheets** | One printable page per domain |
| **Study tools** | Final week mode, energy check-in, welcome back plan, study-with-me room, command explainer, calendar export, Anki export, community question packs |
| **Classroom** | Class codes, progress files, assignments with due dates and a teacher dashboard, with no server |
| **Six window styles** | 16-bit, 8-bit, Pastel, Stone, Terminal and Parchment, with pixel fonts, a menu cursor, arrow-key menus and retro sounds |
| **English and Spanish** | Menus, buttons and settings in Spanish; lessons and questions stay in English, the exam's language |
| **7 regions and bosses** | A world map with a guardian and a ten-question boss for each region, plus a boss rush |
| **24 story chapters, 93 collectibles, 29 badges, 11 ranks** | Friendship stories, hats, titles, terminal themes, lore cards and a pet penguin |

### The seven regions

| # | Region | Guardian | Exam weight | Lessons | Questions | Labs |
|:-:|---|---|:-:|:-:|:-:|:-:|
| 1 | **Kernel Peaks**: System Management | Ore, mountain goat miner | 23% | 24 | 113 | 14 |
| 2 | **Service Harbor**: Services and User Management | Marlo, harbor master otter | 20% | 17 | 96 | 11 |
| 3 | **Fortress Gate**: Security | Bastion, hedgehog gate guard | 18% | 15 | 87 | 10 |
| 4 | **Automation Works**: Automation, Orchestration, Scripting | Octavia, octopus engineer | 17% | 17 | 88 | 6 |
| 5 | **Fix-It Canyon**: Troubleshooting | Vesper, fox detective | 22% | 14 | 90 | 13 |
| 6 | **Tinker's Wilds**: good to know, beyond the exam | Rook, raccoon tinkerer | bonus | 58 | 166 | 2 |
| 7 | **Enterprise Keep**: Rocky Linux and RHEL | Atlas, tortoise sysadmin | bonus | 14 | 50 | 6 |

Pip the robot is your guide at Camp. The **Exam objectives** screen in the Library maps everything to the 29 official XK0-006 objectives.

---

## New in 8.1

8.1 rebuilds the look of the whole app after role-playing games of the 1980s, 1990s and early 2000s. The design notes are in [docs/RETRO_UI.md](docs/RETRO_UI.md), and the details are in the [release notes](RELEASE_NOTES_8.1.0.md).

| | |
|:---:|:---:|
| ![The title screen: LINUX+ QUEST in a pixel font with Continue and Options in a blue window](docs/screenshots/90-title.png) | ![A battle in the 16-bit style: blue windows, the foe and party status windows under the battlefield](docs/screenshots/05-battle.png) |
| **A title screen** with Continue and Options. | **16-bit** (the new default): blue windows, a pointing hand, status windows in battle. |
| ![A battle in the 8-bit style: black windows with thick white borders](docs/screenshots/91-8-bit.png) | ![Camp in the Pastel style with patterned berry-coloured windows](docs/screenshots/92-pastel.png) |
| **8-bit**: black windows, white borders, a triangle cursor. | **Pastel**: patterned windows in five flavours. |
| ![A lesson in the Stone style: carved stone panels with gold edges](docs/screenshots/93-stone.png) | ![A dungeon in the Terminal style: green phosphor text on black](docs/screenshots/94-terminal.png) |
| **Stone**: carved stone and gold, like PC role-playing games. | **Terminal**: green, amber or white phosphor with scanlines. |
| ![Options: the window style picker with red, green and blue sliders for the window colour](docs/screenshots/95-window-style.png) | ![Camp in the Parchment style from 8.0](docs/screenshots/96-parchment.png) |
| **Options, Window style**, with window colour sliders. | **Parchment**, the 8.0 look, is still there. |

- **Every box is a window**, with hard pixel edges and whole-pixel text shadows.
- **Pixel fonts**: Press Start 2P for titles and menus, DotGothic16 for text, VT323 in Terminal. Code stays in a monospace font so `l`, `1` and `I` never look alike, and the reading-font choices (Easy-to-read, OpenDyslexic, system font) still work.
- **A menu cursor**: a hand, a triangle, an arrow or a caret next to the choice. The **arrow keys** move it, **Enter** picks, **Esc** goes back.
- **Retro sounds** for the cursor, confirm and back, a fanfare when you level up or win, and a flash when a battle starts (with Sounds on).
- **Battles** get classic status windows for the foe and your party, and a posterised battlefield.
- **The 3D party** is drawn at low resolution, like late-90s 3D.
- **Text speed** (Slow, Normal, Fast, Instant), **CRT lines**, and a **title screen** you can turn off.
- 8.0 saves move to the 16-bit style once. Pick Parchment in Options to go back.

## New in 8.0

8.0 adds sixteen new tools. Full details are in the [release notes](RELEASE_NOTES_8.0.0.md) and the [changelog](CHANGELOG.md).

| | |
|:---:|:---:|
| ![A graded Real Linux lab: the fstab task list beside the real terminal](docs/screenshots/70-graded-real-linux.png) | ![The scripting workbench with a Bash editor and its tests](docs/screenshots/71-workbench.png) |
| **Graded Real Linux labs.** Tasks checked inside the real kernel. | **Scripting workbench.** Write Bash, run the tests in the VM. |
| ![A Log detective case with tabbed logs and events to put in order](docs/screenshots/72-log-detective.png) | ![A network lab: ssh into web01, look at the listening ports, then curl from the client](docs/screenshots/74-network-lab.png) |
| **Log detective.** Order the events and point at the proof. | **Network labs** across a client, a router, a DNS server and a web server. |
| ![The RHCSA practice exam with the task list and the node2 terminal](docs/screenshots/82-rhcsa-exam.png) | ![The command explainer breaking down a find command with -exec](docs/screenshots/75-command-explainer.png) |
| **RHCSA practice exam** on two machines, against the clock. | **Command explainer** for any command line. |
| ![The Debian vs RHEL comparison table](docs/screenshots/73-debian-vs-rhel.png) | ![The Library in Spanish](docs/screenshots/80-spanish.png) |
| **Debian vs RHEL.** Six labs play on either family. | **Spanish interface.** |

**Hands-on**
- **Graded Real Linux labs:** 14 scenarios (a runaway process, a full disk, a broken fstab, a suspicious setuid file and more) set up and checked inside the real VM.
- **Scripting workbench:** 15 Bash challenges with tests that run your script in the VM.
- **Debian vs RHEL mode:** apt, dpkg, ufw and AppArmor in the simulator, six labs playable on Rocky or Debian, and a side-by-side comparison page.
- **Log detective:** 8 cases built from realistic logs.
- **Multi-host network labs:** ssh between machines and fix routing, DNS and firewall problems.

**Study tools**
- **Final week mode:** a short daily list from your weakest objectives in the seven days before your exam date, with an Exam day form three days out.
- **Command explainer:** paste any command line and see what each part does.
- **Energy check-in:** pick low, medium or high and get a session that fits.
- **Study with me:** a quiet room where the party studies beside you, with your focus timer.
- **Welcome back plan:** after four days away, a 15-minute way back in.
- **Calendar export:** your study plan as an .ics file for any calendar app.

**Sharing and classrooms**
- **Classroom assignments:** teachers send lessons, labs, objective practice, Real Linux labs, cases and exam forms with a due date; students see them ticked off from their own progress.
- **Community question packs:** a [`packs/`](packs/) folder in this repo that ships inside the app. Anyone can add one with a pull request.
- **Anki export:** the question bank, your missed questions, your packs or the spellbook as an Anki deck.
- **Spanish:** the interface in Spanish (Options, Language).

**RHCSA**
- **The full RHCSA track:** Red Hat's ten EX200 objective groups for RHEL 10, with 7 new lessons and deep dives, 59 new questions and matched labs.
- **Timed RHCSA practice exam:** 15 tasks on two machines (a Rocky Linux server in the simulator and Real Linux), checked from the saved settings the way the real exam checks after a reboot, scored out of 300.

---

## Features

### Learn
- **Lessons** read aloud by each region's guardian, with key facts, commands to know and a Quick Check at the end.
- **Deep dives** in every lesson. Open only the parts you want, and they stay as you left them.
- **"Why not the others?"** explains each wrong option after a battle answer. It opens by itself when you miss.
- **Explain it differently** gives a plain-language analogy for any question.
- **Exam objectives** screen: all 29 objectives with their lessons, question counts, your accuracy, and Study and Practice buttons.
- **Spellbook:** every command in the game, searchable, with examples and links.
- **Command explainer:** paste a command line and see each part explained.
- **Cheat sheets** for every domain, plus Good to know, Enterprise and RHCSA.

### Practice
- **Turn-based battles** with battle skills (Scan, Focus, Guard), combos and adaptive difficulty.
- **Training Hall** drills that each take a minute or two.
- **Weak-spot review** and **deep-dive cards** with spaced repetition.
- **Just 5 minutes**, **Just one card** and the **energy check-in** for low-energy days.
- **Study with me** room and a **welcome back plan** after time away.
- **Community question packs** and **Anki export**.
- **Hands-on tasks** that copy the exam's performance-based questions, usable with a keyboard and a screen reader as well as drag and drop.

### Prepare for the exam
- **Exam day simulator** with three fixed forms, extra-time options, flags, cross-out, review and autosave.
- **Quick mock exam:** 90 questions in 90 minutes.
- **Am I ready?** An estimated score and the three objectives most likely to cost you points.
- **Study plan:** set your exam date and rest days, and get a day-by-day plan that adjusts if you miss a day.
- **Final week mode** and **calendar export** of your plan.
- **Mistake journal** and **weekly report card**.

### Get your hands dirty
- **72 dungeon labs** in a simulated terminal, with tab completion and history. Each one shows its server as a small 3D room that changes as you work.
- **Break it, then fix it** labs: you cause the failure, read the logs, and repair it.
- **Real Linux (beta):** a real kernel, BusyBox and Bash, with no network and no way to touch your computer. 14 graded labs and the scripting workbench run in it.
- **Log detective cases** and **multi-host network labs**.
- **Debian vs RHEL:** play six labs on either family.
- **Jobs:** a five-day "first week on the job" story, a helpdesk queue, real Linux kits and the RHCSA track with its timed practice exam.
- **The realm server:** a free-roam sandbox with five hidden runestones.

### The game
- **A party of 3D characters** who talk, blink, follow your pointer and each move their own way.
- **A traditional RPG interface:** walnut and parchment, carved frames, a command window, painted battle backdrops and a parchment world map. There are Parchment and Night themes.
- **Treasure chests** with hats, glasses, titles, terminal themes and lore cards. There is no real money and nothing to buy.
- **Story chapters**, seasonal events, a boss rush, a hall of achievements and Pebble the penguin.

---

## Screenshots

| Your party on stage | World map |
|:---:|:---:|
| ![The seven guardians standing on a red carpet stage with name plates](docs/screenshots/02-party-stage.png) | ![The parchment world map with seven regions and a compass rose](docs/screenshots/03-world-map.png) |
| ![A lesson page on file permissions with Marlo the otter talking in a dialog window](docs/screenshots/04-lesson.png) | ![Pip and Bastion fight the Brute Force Imp in front of a castle wall](docs/screenshots/05-battle.png) |
| **Short lessons** read aloud by the guardian. | **Turn-based battles.** |
| ![The LVM lesson's deep dive: How it works and a worked example of growing /var](docs/screenshots/33-deep-dive.png) | ![A battle after a wrong answer, with "Why not the others?" explaining each wrong option](docs/screenshots/35-why-not.png) |
| **Deep dives** in every lesson. | **Every wrong option explained.** |
| ![A break-it lab: the 3D server room shows a failed sshd light and two file crates above the terminal](docs/screenshots/25-lab-room.png) | ![Dropdowns that assemble a semanage port command](docs/screenshots/56-build-the-rule.png) |
| **Labs with a live 3D server room.** | **Build the rule** hands-on tasks. |
| ![An estimated score with bars by domain and the objectives to study next](docs/screenshots/53-exam-day-result.png) | ![The study plan: an estimated score with weak objectives, the exam date form and the next two weeks](docs/screenshots/27-study-plan.png) |
| **Exam results** with what to study next. | **Study plan and readiness.** |
| ![The Training Hall with drill stations](docs/screenshots/14-training-hall.png) | ![The world map and Enterprise Keep in the Night theme](docs/screenshots/11-night.png) |
| **Training Hall drills.** | **Night theme.** |

| On a phone | | |
|:---:|:---:|:---:|
| ![Exam day navigator on a phone](docs/screenshots/m-52-exam-day-navigator.png) | ![A drill on a phone](docs/screenshots/m-54-read-the-signs.png) | ![Camp on a phone](docs/screenshots/13-mobile-camp.png) |

More screens: [the Exam day hands-on task](docs/screenshots/51-exam-day-task.png), [deep-dive cards](docs/screenshots/57-deep-cards.png), [a cheat sheet](docs/screenshots/58-cheat-sheet.png), [a 7.0 lab](docs/screenshots/60-new-labs.png), [comfort settings](docs/screenshots/62-comfort-settings.png), [the install page](docs/screenshots/63-install.png), [the Exam objectives screen](docs/screenshots/36-syllabus.png), [the spellbook](docs/screenshots/29-spellbook.png), [a helpdesk ticket](docs/screenshots/26-helpdesk-ticket.png), [the hall of achievements](docs/screenshots/28-museum.png), [treasure](docs/screenshots/07-treasure.png), [the party screen](docs/screenshots/08-party.png), [3D models](docs/screenshots/10-models.png), [cosmetics](docs/screenshots/11-cosmetics.png).

---

## Install

### Website (any device)
**[okuucrow.github.io/linux-plus-quest](https://okuucrow.github.io/linux-plus-quest/)** runs in any modern browser, can be installed as an app from Chrome or Edge, and works offline after the first visit.

### Desktop
Download from **[Releases](https://github.com/OkuuCrow/linux-plus-quest/releases/latest)**.

| System | File | How |
|---|---|---|
| Debian, Ubuntu, Mint, Pop!_OS | `linux-plus-quest_8.1.0_amd64.deb` | `sudo apt install ./linux-plus-quest_8.1.0_amd64.deb` |
| Fedora, RHEL, Rocky, Alma | `linux-plus-quest-8.1.0.x86_64.rpm` | `sudo dnf install ./linux-plus-quest-8.1.0.x86_64.rpm` |
| openSUSE | `linux-plus-quest-8.1.0.x86_64.rpm` | `sudo zypper install ./linux-plus-quest-8.1.0.x86_64.rpm` |
| Arch, EndeavourOS, Manjaro | `linux-plus-quest-8.1.0-x86_64.pkg.tar.xz` | `sudo pacman -U ./linux-plus-quest-8.1.0-x86_64.pkg.tar.xz` |
| Any Linux | `Linux-Plus-Quest-8.1.0-x86_64.AppImage` | `chmod +x Linux-Plus-Quest-8.1.0-x86_64.AppImage && ./Linux-Plus-Quest-8.1.0-x86_64.AppImage` |
| Windows 10/11 (installer) | `Linux-Plus-Quest-Setup-8.1.0.exe` | Run it. It installs for your account only and doesn't need admin rights. |
| Windows (portable) | `Linux-Plus-Quest-8.1.0-Windows-portable.zip` | Unzip it and run `Linux+ Quest.exe`. |
| Any browser, offline file | `linux-plus-quest-web-8.1.0.html` | Open the file in a browser. (Real Linux needs the website or a desktop or Android app.) |

> **Windows note:** the builds aren't code-signed yet, so SmartScreen may say "Windows protected your PC". Click **More info**, then **Run anyway**. A ready-made signing workflow is described in [docs/SIGNING.md](docs/SIGNING.md).

**Arch Linux:** the package installs to `/opt/Linux+ Quest`, with a menu launcher and a `linux-plus-quest` command. Remove it with `sudo pacman -R linux-plus-quest`. To build it yourself, use [`packaging/arch/PKGBUILD`](packaging/arch/PKGBUILD) with `makepkg -si` (needs `base-devel`, `nodejs` and `npm`).

**Flatpak and AUR:** a [Flatpak manifest](packaging/flatpak/) (app ID `io.github.okuucrow.LinuxPlusQuest`) and an [AUR `linux-plus-quest-bin` PKGBUILD](packaging/aur/PKGBUILD) are included. See [docs/PACKAGING.md](docs/PACKAGING.md).

### Phones and tablets

**iPhone and iPad**
1. Open [okuucrow.github.io/linux-plus-quest](https://okuucrow.github.io/linux-plus-quest/) in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open it from the new icon. It runs full screen and works offline.

**Android**
- **The app:** download the APK from [Releases](https://github.com/OkuuCrow/linux-plus-quest/releases/latest), or take the newest build from the [Android workflow](https://github.com/OkuuCrow/linux-plus-quest/actions/workflows/android.yml) (open the latest run, then look under Artifacts). Open the file and allow your browser to install apps.
- **Or without installing:** open the website in Chrome and choose **Install app** from the menu.

More detail, including building the APK yourself, is in [docs/MOBILE.md](docs/MOBILE.md).

---

## Your progress

- Progress is saved on your device: in the browser for the website, and in the app for desktop and Android. There are no accounts.
- **Move between devices** with **Options → Download save file** and **Load save file**, or copy a **Save crystal** code.
- On iPhone and iPad, Safari and the Home Screen app keep **separate** storage, and iOS can clear website data you haven't used for a few weeks. Download a save file now and then. On iOS it opens the Share sheet, so you can save it to Files.
- Old saves always load. New settings start at their defaults.

### CertForge export
**Options → Export for CertForge** writes your XK0-006 progress in CertForge's progress-file format. You can **add it to an existing CertForge save**, which keeps all of your existing data unchanged and adds Linux+ Quest as its own device. Or you can make a **standalone** file. It includes your objectives, right and wrong answers per objective, and mock exams.

---

## Controls and comfort options

| Key | Action |
|---|---|
| `1` – `4` | Pick an answer |
| `S` / `F` / `G` | Battle skills: Scan, Focus, Guard |
| `Enter` | Next question, or run a command |
| `Space` | Flip a spell card; show a deep-dive card's answer |
| `1` `2` `3` (deep-dive cards) | Again, Good, Easy |
| `F`, `←`, `→` (Exam day) | Flag, previous item, next item |
| `Up` / `Down` | Command history in the terminal |
| `Tab` | Complete a command or path in the terminal |
| `Esc` | Close a pop-up, or go back a screen (retro styles) |
| Arrow keys | Move the menu cursor between choices (retro styles) |

The **Focus** button under the menu starts a study timer with breaks.

**Comfort options (Options):**
- **Reading:** text size; font (Book serif, Easy-to-read Atkinson Hyperlegible, OpenDyslexic, or your system font); line spacing; letter spacing.
- **Seeing:** colors (Match my device, Parchment, Night); high contrast; motion (Full or Calm).
- **Less on screen:** One thing on screen, quiet mode (no confetti, sounds or movement), and Simple camp (only today's routine and the next step).
- **Studying:** focus timer lengths; the "How sure were you?" rating; Read the Signs evidence step; drills in battles; daily deep-dive cards (5, 15 or 30); Exam day time (standard, 1.5x, 2x or untimed).
- **Sound and voice:** sounds are off by default, and Read aloud uses your device's voices.

---

## For teachers

**Library → Classroom** runs a class with no server and no accounts:
1. Make a class code (like `LPQ1-ABCD-EFGHJ`) and give it to your students.
2. Students join with the code and press **Make my progress file**. They send you the small file however your class shares files.
3. Load the files into your dashboard. It shows lessons, questions, accuracy by domain, best exam score, labs and each student's weakest domain. Export it as CSV.
4. **Assignments:** pick lessons, dungeon labs, objective practice (with a number of answers and a target score), Real Linux labs, scripts, log cases or an Exam day form, add a due date, and send the assignment file. Students load it, the app ticks items off from their own progress, and their next progress file shows you who finished and whether it was on time.

Progress files contain only totals. They don't include answers or journals, and they're not tamper-proof: an "(edited)" mark only means the file changed after the app made it.

---

## Build from source

You need **Node.js 22+**, plus **Python 3** for the Real Linux image.

```bash
git clone https://github.com/OkuuCrow/linux-plus-quest.git
cd linux-plus-quest

npm ci                  # test and build tools
npm run vm              # optional: fetch v86, xterm.js and the Alpine guest and build the Real Linux files
node scripts/build.js   # builds dist/web/index.html and desktop/app/index.html
npm test                # the full test suite (npm run test:fast skips the Electron tests)
npm run pages           # the installable website for GitHub Pages, in dist/pages/

cd desktop && npm install
npm start               # run the desktop app
npm run dist:linux      # .deb, .rpm, Arch and AppImage into desktop/dist/
npm run dist:win        # unpacked Windows build; then: makensis installer/windows/installer.nsi
```

- **Android:** the Capacitor project is in [`mobile/`](mobile/). Run `cd mobile && npm ci && npm run build:android`; this needs JDK 21 and the Android SDK. See [docs/MOBILE.md](docs/MOBILE.md).
- **Every package format** is covered in [docs/PACKAGING.md](docs/PACKAGING.md), including the release checklist.

### Tests

`npm test` runs these checks, and GitHub Actions runs them on every push:

| Check | What it does |
|---|---|
| syntax | builds the app and checks it parses, with no duplicate function names |
| validate-data | lessons, deep dives, questions, wrong-option notes, drills, hands-on tasks and exam forms |
| labs | every step of all 72 labs (the six dual-family labs on both Rocky and Debian): not already passing, fails with a wrong answer, passes with the model answer |
| tickets | helpdesk tickets, the RHCSA track and the campaign |
| pbq | plays all 40 hands-on tasks with and without the right answer |
| examday | a full Exam day sitting, closed and resumed halfway, then scored |
| features | drills, evidence, confidence, Just one card, deep-dive cards, cheat sheets, Classroom and assignments, the 8.0 study tools, community packs, Anki export and every Options button |
| packs | every community question pack in packs/ |
| i18n | the Spanish interface on every screen, content kept in English, and switching back |
| retro | all six window styles on every screen, the title screen, arrow keys, window colour, text speed and moving an 8.0 save |
| rhcsa | the RHCSA track data, all 22 node2 exam tasks on the simulator, and a full exam attempt |
| native | the Android bridge: back button and saving through the Share sheet |
| smoke | opens every screen with an empty save and with a 6.3.0 save |
| crawl | Electron clicks every button on every screen and fails on any error |
| vmlabs | boots Real Linux in Node and plays all 14 graded labs, the 15 workbench challenges and the 11 node1 exam tasks |
| realvm | boots Real Linux in the desktop app, runs commands, a graded lab, a workbench run and an RHCSA exam with node1 |
| pwa | the website's service worker, offline cache and manifest |

### Project layout

```
src/                  app source, joined in a fixed order (scripts/order.js) into one HTML file
  1x_*.js             lessons, regions and questions; 19*_*.js are the deep dives, drills, tasks and exam forms
  2x_engine_*.js      the terminal simulator: virtual filesystem, shell and commands
  3x_labs_*.js        labs: each step has hints, a model answer and an ok(state) check
  45_body.html, 48-49*.js   page shell, 2D art, the world map and characters
  50-57*.js           save data, screens, collectibles and progression
  58*_c3d_*.js        the 3D characters (Three.js)
  64-69*.js           Training Hall, hands-on tasks, review, Library, Jobs and Deep Study
  70-77*.js           7.0: drills, Exam day, new task types, review cards, comfort, Real Linux, Classroom, phones
  71_retro.css, 86_retro.js   8.1: the retro window styles, cursor, keys, sounds and title screen
  78-85*.js           8.0: graded VM labs, workbench, Debian mode, log cases, study tools, assignments, packs, Anki, Spanish, RHCSA exam
  6x_*.css, 70_seven.css   styles
vendor/               Three.js and the OpenDyslexic font
desktop/              Electron app (sandboxed page, strict Content Security Policy), icons and fonts
mobile/               Capacitor project for the Android app
installer/windows/    NSIS installer script
packaging/            Arch PKGBUILD, Flatpak manifest, AUR package
kits/                 real Linux lab kits (setup, check and clean scripts)
packs/                community question packs, built into the app (see packs/README.md)
scripts/              build.js, order.js, build-pages.js, make-forms.js
scripts/vm/           builds the Real Linux files (not kept in git; vm.lock.json records checksums)
scripts/test/         the test suite and an old save as a fixture
.github/workflows/    tests, GitHub Pages, Android and Flatpak builds
docs/                 packaging, mobile and signing guides, and screenshots
```

### Adding a lab

Labs live in `src/3x_labs_*.js`:

```js
{id:'mylab', t:'Title shown in the list', d:2, m:8,            // region and minutes
 story:'What the guardian says to set the scene.',
 setup(s){ /* change the starting system state */ },
 steps:[
   {t:'Objective text', h1:'A nudge', h2:'The answer, if they ask', ans:'the model command',
    ok:s=>/* true when the system state shows the step is done */},
 ],
 learned:'One sentence to remember.'}
```

Run `node scripts/test/labs.js`. Set `V=mylab` to print the full transcript. If a step needs a command the simulator doesn't have yet, add it in `src/2x_engine_*.js`.

---

## Privacy

- No accounts and no analytics, and nothing about you is sent anywhere.
- The desktop and Android apps load only their own bundled files. The desktop app uses a strict Content Security Policy.
- The website loads its fonts from Google Fonts.
- Real Linux runs entirely on your device, with no network inside the VM.
- Classroom progress and assignment files are made only when you press the button, and go only where you send them.

---

## Version history

| Version | Highlights |
|---|---|
| **8.1** | Retro RPG look: six window styles, pixel fonts, menu cursor and arrow keys, retro sounds, title screen, text speed |
| 8.0 | Graded Real Linux labs, scripting workbench, Debian vs RHEL, log detective, network labs, study tools, assignments, community packs, Anki export, Spanish, full RHCSA track and practice exam |
| 7.0 | Exam day simulator, Read the Signs, 40 hands-on tasks, Real Linux, 12 labs, deep dives for every lesson, comfort settings, Classroom, phones, test suite |
| 6.3 | 20 Tinker's Wilds lessons, "Why not the others?" for every Wilds question |
| 6.2 | 20 exam lessons with deep dives and linked questions |
| 6.1 | Deep Study: deep dives, "Why not the others?", the Exam objectives screen, 14 lessons and 122 questions |
| 6.0 | 3D lab rooms, 14 labs, Jobs, Library, study plan, spellbook, pet, CertForge export |
| 5.7 | Mock exam, weak-spot review, hands-on tasks, today's routine, quiet mode, boss rush, stories, events |
| 5.1 | Training Hall, battle skills, 28 more Tinker's Wilds lessons |
| 5.0 | 3D characters and a traditional RPG interface |

Everything is in the [changelog](CHANGELOG.md).

---

## Disclaimer, license and credits

This is an independent study aid. It is not affiliated with or endorsed by CompTIA, Red Hat, or the Rocky Enterprise Software Foundation. CompTIA and Linux+ are trademarks of CompTIA, Inc. Red Hat, RHCSA and RHEL are trademarks of Red Hat, Inc. Always check the official exam objectives for XK0-006 and EX200.

[MIT](LICENSE) © 2026 Jacob Holby.

**Credits:**
- [Three.js](https://threejs.org/) (MIT).
- Fonts under the SIL Open Font License: Cinzel, Alegreya and Alegreya SC, Atkinson Hyperlegible, Pixelify Sans, JetBrains Mono and OpenDyslexic.
- Real Linux uses [v86](https://github.com/copy/v86) (BSD-2-Clause), [xterm.js](https://xtermjs.org/) (MIT) and the Alpine Linux guest from [external-sandbox-v86](https://github.com/prime-radiant-inc/external-sandbox-v86). Linux, BusyBox, Bash and the Alpine packages keep their own free licences.
- The Android app uses [Capacitor](https://capacitorjs.com/) (MIT).

Full list: [THIRD_PARTY.md](THIRD_PARTY.md).
