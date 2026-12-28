# Linux+ Quest 7.0.0

The roadmap release. Linux+ Quest now has a realistic **Exam day simulator**, **output-reading drills**, **40 hands-on tasks** with partial credit, **12 new labs**, a **real Linux VM** inside the app, a **deep dive for every lesson**, new **comfort settings**, a serverless **Classroom** mode, and ways to use it on **phones**.

## Highlights

### Exam day simulator
- 3 hands-on tasks first, then 87 multiple-choice questions, like the real XK0-006.
- Navigator grid, **flag for review**, **cross out** options, and a review screen before you submit.
- **Standard time, time and a half, double time or untimed.**
- **Forms A, B and C**: three fixed exams with no shared questions, so you can compare scores. Or a mixed exam, shuffled fresh.
- Results: estimated score on the 100 to 900 scale (720 passes), by domain, the weakest objectives with a Practice button, and every missed question explained.
- Autosave and resume. Close the app halfway and carry on later; the clock pauses while it is closed.

### Read the Signs
79 drills that show real-looking command output and ask one question. Afterwards you can point at the lines that prove the answer. They appear in their own Training Hall station and, unless you turn it off, in region battles.

### 40 hands-on tasks
25 new ones, with three new kinds: **Fix the file** (rewrite broken lines in fstab, unit files, sshd_config, cron files and scripts), **Build the rule** (assemble a command from parts), and **Match symptom to cause**. Partly right answers now get partial credit.

### Real Linux (beta)
Dungeons, then Real Linux: a real Linux kernel (Alpine Linux with BusyBox and Bash) boots inside the app in about 15 seconds, with a real terminal. There is no network in the VM and it cannot touch your computer. It is in the desktop app and the Android app. The single-file web version and the claude.ai version do not include the VM files, so they offer the simulator instead.

### 12 new labs (62 in total)
sysctl, SELinux booleans, nice and renice, a new XFS data disk, offboarding, a sudo drop-in, chrony, gpasswd, logrotate, umask, at, and grubby.

### Deep study
- Deep dives for the last 60 lessons: every lesson in the game has one now.
- **Deep-dive cards**: the "Check yourself" cards of finished lessons come back on a schedule (Again, Good, Easy), with a daily limit.
- **Cheat sheets**: one printable page per domain.

### Comfort
Line spacing, letter spacing, **OpenDyslexic**, **high contrast**, **One thing on screen**, a **How sure were you?** rating after answers, and **Just one card** for low-energy days.

### Classroom
A teacher makes a class code. Students join it and send a small progress file. The teacher loads the files into a dashboard and exports a CSV. There is no server, and nothing is sent unless someone sends a file.

### Phones
- **iPhone and iPad**: the GitHub Pages version can be added to the Home Screen from Safari and works offline after the first visit.
- **Android**: an APK, built with Capacitor, with the back button and saving through the Share sheet.

## Downloads

| System | File |
|---|---|
| Debian, Ubuntu | `linux-plus-quest_7.0.0_amd64.deb` |
| Fedora, RHEL, Rocky, openSUSE | `linux-plus-quest-7.0.0.x86_64.rpm` |
| Arch | `linux-plus-quest-7.0.0-x86_64.pkg.tar.xz` |
| Windows installer | `Linux-Plus-Quest-Setup-7.0.0.exe` |
| Windows portable | `Linux-Plus-Quest-7.0.0-Windows-portable.zip` |
| Any browser (single file) | `linux-plus-quest-web-7.0.0.html` |
| Any Linux (AppImage) | `Linux-Plus-Quest-7.0.0-x86_64.AppImage` |
| Android | from the Android workflow (see below) |
| Flatpak | from the Flatpak workflow (see below) |

The Windows builds are still not code-signed (see docs/SIGNING.md).

## Your progress

Old saves load as they are. New settings start at their defaults, and nothing you had is changed.

## What was built and tested where

Built and tested in the build environment:
- All the content checks, every lab step, all 40 hands-on tasks played through, a full Exam day sitting (including closing and reopening mid-exam), the 7.0 features, the Android bridge with a stand-in for Capacitor, and a jsdom start-up with a 6.3.0 save.
- The Electron crawler clicking every button on the main screens, at desktop size and at phone size.
- Real Linux booting inside the desktop app and running commands.
- The GitHub Pages build: service worker registered and the app shell cached for offline use (on localhost).
- The .deb, .rpm, Arch, AppImage, Windows (installer and portable) and web builds. Real Linux was also booted from the packaged app (inside app.asar), not just from the source folder.

Set up but only built by GitHub Actions (the build environment cannot download the Android SDK, Gradle or Flatpak runtimes):
- **Android APK and AAB**: `.github/workflows/android.yml`. Debug APK on every push to main; a signed release on `v*` tags once you add the signing secrets (docs/MOBILE.md).
- **Flatpak**: `.github/workflows/flatpak.yml` on tags or by hand.
- **GitHub Pages**: `.github/workflows/pages.yml`. Turn Pages on in the repository settings first; Pages on a private repository needs a paid GitHub plan.
- **AUR**: `packaging/aur/PKGBUILD` needs publicly downloadable release assets.

Not tested on a real device: the iOS Home Screen app, the Android app, and Windows itself.

## Third-party software
OpenDyslexic (SIL OFL), v86 (BSD-2-Clause), xterm.js (MIT), Capacitor (MIT), and the Alpine Linux guest (Linux, BusyBox, Bash and Alpine packages under their own free licences). Details in THIRD_PARTY.md and vm/NOTICE.txt.
