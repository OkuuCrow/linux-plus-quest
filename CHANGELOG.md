# Changelog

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
