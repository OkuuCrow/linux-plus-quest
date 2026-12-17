<div align="center">

# 🐧 Linux+ Quest

**A cozy RPG for passing the CompTIA Linux+ (XK0-006) exam.**
Learn in short lessons, fight quiz battles, clear terminal dungeons, open treasure chests, and build a party of Linux heroes.

![Version](https://img.shields.io/badge/version-4.1.0-c8962e?style=flat-square)
![Exam](https://img.shields.io/badge/CompTIA-Linux%2B%20XK0--006-3b4a9a?style=flat-square)
![Platforms](https://img.shields.io/badge/platforms-Linux%20%7C%20Windows%20%7C%20Web-2f7d4f?style=flat-square)
![Offline](https://img.shields.io/badge/works-offline-6b4a2a?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-555?style=flat-square)

![The world map with seven regions, each guarded by a character](docs/screenshots/02-world-map.png)

**[⬇ Download the latest release](https://github.com/OkuuCrow/linux-plus-quest/releases/latest)**

</div>

---

## Why this exists

Most certification prep is a wall of text and a timer. Linux+ Quest is built for brains that wander, including **ADHD and autistic learners**:

- **One small thing at a time.** Lessons are a few minutes long. Each one opens with a short plain-English line from a character, then key facts, then the commands to know.
- **Clear next step, always.** The Quest board on the Camp screen offers three things to do, and Pip, the guide robot, stands on the map where your next quest waits.
- **Real hands-on practice.** Labs run in a simulated Linux terminal, so you type real commands and get realistic output without breaking anything.
- **Rewards that keep you coming back.** XP, levels, daily bounties, streaks with shields, combo fever, and treasure chests full of collectibles.
- **No shame mechanics.** Missed a day? Streak shields cover it. Wrong answer? You get the explanation, not a penalty screen.
- **Calm mode.** One switch turns off all motion. Text size, font, and colors are adjustable.

---

## Screenshots

| Camp | Lesson |
|:---:|:---:|
| ![Camp screen with Pip's greeting, a quest board of three pinned quests, and a treasure banner](docs/screenshots/01-camp.png) | ![A lesson on file permissions, introduced by Marlo the otter](docs/screenshots/03-lesson.png) |
| **Your home base.** A quest board, daily bounties, and your adventurer card. | **Short lessons.** Each region's guardian teaches its topics in plain language. |

| Quiz battle | Dungeon lab |
|:---:|:---:|
| ![A turn-based battle: Pip and Bastion face the Brute Force Imp over a firewalld question](docs/screenshots/04-battle.png) | ![An SELinux lab with the quest log on the left and a working terminal on the right](docs/screenshots/05-lab-terminal.png) |
| **Turn-based battles.** Every right answer damages the monster, and your combo builds fever. | **Terminal dungeons.** A quest log of objectives, hints when you need them, and a real-feeling shell. |

| Treasure vault | Party |
|:---:|:---:|
| ![A treasure chest bursting open to reveal a lore card](docs/screenshots/06-treasure.png) | ![The party screen showing Ore the miner with stats, bio and friendship level](docs/screenshots/07-party.png) |
| **Treasure chests.** Hats, glasses, titles, terminal themes, and 48 lore cards to collect. | **Your party.** Eight characters with bios, stats, favorite commands, and friendship levels. |

| Enterprise Keep (new in 4.1) | Night theme |
|:---:|:---:|
| ![The Enterprise Keep region panel with Atlas the tortoise and 14 lessons and 6 labs](docs/screenshots/08-enterprise-keep.png) | ![The world map in the dark navy theme](docs/screenshots/09-dark-map.png) |
| **Rocky Linux and RHEL** skills for real jobs, guarded by Atlas. | **Parchment by day, JRPG navy by night,** or match your device. |

---

## What's inside

| | |
|---|---|
| 📚 **77 lessons** | Short reads with key facts and "spells to know" (commands) |
| ⚔️ **284 battle questions** | Explanations for every answer, with options shuffled each time |
| 🖥️ **36 dungeon labs** | Hands-on tasks in a simulated terminal with about 140 commands |
| 👑 **7 region bosses** | Ten-question boss battles, one per region |
| 📝 **Practice exam** | 60 questions weighted like the real exam, with an optional timer |
| 🃏 **Command cards** | Flashcards that track which commands you know |
| 🎁 **81 collectibles** | 15 hats, 3 face items, 10 titles, 5 terminal themes, 48 lore cards |
| 🏅 **Badges and ranks** | 11 ranks, from Fresh Login to Linux+ Legend |

### The seven regions

| # | Region | Guardian | Exam weight | Lessons | Questions | Labs |
|:-:|---|---|:-:|:-:|:-:|:-:|
| 1 | **Kernel Peaks**: System Management | Ore, mountain goat miner | 23% | 16 | 48 | 9 |
| 2 | **Service Harbor**: Services and User Management | Marlo, harbor master otter | 20% | 11 | 45 | 4 |
| 3 | **Fortress Gate**: Security | Bastion, hedgehog gate guard | 18% | 9 | 41 | 4 |
| 4 | **Automation Works**: Automation, Orchestration, Scripting | Octavia, octopus engineer | 17% | 9 | 43 | 5 |
| 5 | **Fix-It Canyon**: Troubleshooting | Vesper, fox detective | 22% | 8 | 36 | 6 |
| 6 | **Tinker's Wilds**: Bonus, good to know | Rook, raccoon tinkerer | bonus | 10 | 21 | 2 |
| 7 | **Enterprise Keep**: Rocky Linux and RHEL | Atlas, tortoise sysadmin | bonus | 14 | 50 | 6 |

Pip, the guide robot, travels with you everywhere.

### The labs

The terminal is a full simulation written in JavaScript. It has a virtual filesystem with owners, permissions, ACLs, symlinks and hard links, and SELinux contexts. It also supports pipes, redirects, `sudo`, variables, aliases, scripts, and one-line `for` and `if`. Each lab step is checked against the system's real state, not against the exact text you typed, so any valid approach passes.

<details>
<summary><b>Full lab list (36)</b></summary>

**Kernel Peaks:** Look around · Files and folders · Stop a runaway process · Add a new disk · Shortcuts and second names · Back up and restore a website · Build flexible storage with LVM · Load and block kernel modules · Add emergency swap

**Service Harbor:** Permissions · Users and groups · Start a service · Make your own command

**Fortress Gate:** SSH keys and a safer SSH server · Open the firewall for a website · Forbidden! The SELinux mystery · Share one file with one person

**Automation Works:** Schedule a job · Write your first script · Track changes with git · Slice text with awk and cut · Loops and decisions

**Fix-It Canyon:** Find things and use pipes · The service will not start · No internet by name · 👑 Boss mission: bring the shop back online · The disk is full! · Why can Alice not log in?

**Tinker's Wilds:** Hunt through logs with regex · SSH shortcuts with a config file

**Enterprise Keep:** Rocky repos: CRB and EPEL · Set up the Cockpit web console · SELinux: custom port and folder · 👑 Security patch night · Tune a VM and capture crashes · Give a server a static IP

</details>

### New in 4.1: Enterprise Keep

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
| Debian, Ubuntu, Mint, Pop!_OS | `linux-plus-quest_4.1.0_amd64.deb` | `sudo apt install ./linux-plus-quest_4.1.0_amd64.deb` |
| Fedora, RHEL, Rocky, Alma | `linux-plus-quest-4.1.0.x86_64.rpm` | `sudo dnf install ./linux-plus-quest-4.1.0.x86_64.rpm` |
| openSUSE | `linux-plus-quest-4.1.0.x86_64.rpm` | `sudo zypper install ./linux-plus-quest-4.1.0.x86_64.rpm` |
| Windows 10/11 (installer) | `Linux-Plus-Quest-Setup-4.1.0.exe` | Run it. It installs for your account only and doesn't need admin rights. |
| Windows (portable) | `Linux-Plus-Quest-4.1.0-Windows-portable.zip` | Unzip it and run `Linux+ Quest.exe`. |
| Any browser | `linux-plus-quest-web-4.1.0.html` | Open the file in a browser. |

> **Windows note:** the builds aren't code-signed, so SmartScreen may say "Windows protected your PC". Click **More info**, then **Run anyway**.

Your progress is saved on your device. Use **Options → Back up your progress** to copy a backup code that you can restore on another computer.

---

## Controls

| Key | Action |
|---|---|
| `1` – `4` | Pick an answer in a battle |
| `Enter` | Next question or run a command |
| `Space` | Flip a command card |
| `↑` / `↓` | Command history in the terminal |
| `Tab` | Complete a command or path in the terminal |
| `Esc` | Close a pop-up |

The **Focus** button in the top bar starts a quiet study timer. Finishing a session earns 30 XP.

### Comfort options

- **Text size:** Smaller, Normal, Larger, Largest
- **Font:** Easy-to-read font (Atkinson Hyperlegible, designed for low vision) or your system font
- **Colors:** Match my device, Light (parchment), Dark (night)
- **Motion:** Full, or Calm (nothing moves and text appears at once)
- **Sounds:** off by default

---

## Build from source

You need **Node.js 18+**.

```bash
git clone https://github.com/OkuuCrow/linux-plus-quest.git
cd linux-plus-quest

node scripts/build.js        # builds dist/web/index.html and desktop/app/index.html
node scripts/test-labs.js    # runs every lab's model answers through the terminal simulator

cd desktop
npm install
npm start                    # run the desktop app
npm run dist:linux           # .deb and .rpm into desktop/dist/
npm run dist:win             # unpacked Windows build into desktop/dist/win-unpacked/
```

To build the Windows installer, install [NSIS](https://nsis.sourceforge.io/) and run:

```bash
mkdir -p release
makensis installer/windows/installer.nsi   # writes release/Linux-Plus-Quest-Setup-<version>.exe
```

Building the Windows app requires a Windows machine, or Linux with the electron-builder toolchain.

### Project layout

```
src/                 app source, concatenated in a fixed order into one HTML file
  1x_lessons_*.js    lessons (LESSONS) and regions (DOMAINS)
  1x_q_*.js          battle questions (QS); the correct answer is always index 0, shuffled at display time
  2x_engine_*.js     terminal simulator: virtual filesystem, shell parser, commands (C.*)
  27_engine_ent.js   Rocky Linux layer: dnf/rpm, SELinux tools, firewalld zones, nmcli, tuned, kdump
  3x_labs_*.js       labs (LABS); each step has a hint, a model answer and an ok(state) check
  48_sprites.js      full-body character sprites (SVG) and animation states
  48b_art.js         monsters and treasure chests
  48c_map.js         the illustrated world map
  49_chars.js        portraits, dialog and wearable items
  49c_atlas.js       the Enterprise Keep guardian, monster and landmark
  50_state.js        save data, XP, levels, badges, toasts
  5x_views_*.js      screens: Camp, map, lessons, battles, labs, options
  55_items.js        the collectible catalog
  56_meta.js         bits, tickets, chests with pity, dailies, streaks, fever, friendship
  54_events.js       routing, keyboard and click handling, view transitions
  4x_rpg_*.css       themes, UI, screens and animation styles
  45_body.html       page shell and top bar
desktop/             Electron wrapper (sandboxed, no Node in the page), icons and bundled fonts
installer/windows/   NSIS installer script
scripts/             build.js and test-labs.js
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

`node scripts/test-labs.js` must still report `0 failing`. For each step it checks that the step doesn't already pass, runs the model answer, and checks that it passes afterwards. Set `V=mylab` to print the full transcript.

---

## Privacy

- No accounts, no analytics, and nothing is sent anywhere.
- The desktop app loads only its own bundled files, under a strict Content Security Policy.
- The web version loads its fonts from Google Fonts.

## Disclaimer

This is an independent study aid. It is not affiliated with or endorsed by CompTIA, Red Hat, or the Rocky Enterprise Software Foundation. CompTIA and Linux+ are trademarks of CompTIA, Inc. Always check the official exam objectives for XK0-006.

## License

[MIT](LICENSE) © 2026 Jacob Holby. The bundled fonts are under the SIL Open Font License.
