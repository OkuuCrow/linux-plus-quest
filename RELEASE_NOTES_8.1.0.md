# Linux+ Quest 8.1.0

**A new look.** The whole app has been rebuilt to look and feel like a role-playing game from the 1980s, 1990s and early 2000s: framed windows, pixel fonts, a menu cursor you move with the arrow keys, square-wave sounds, a title screen, and six window styles to choose from. Nothing about your progress changes. The design notes are in `docs/RETRO_UI.md`.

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

## Your progress

Saves from 8.0 and earlier load as they are. The first time, the app switches to the 16-bit style and the Era font; if you had chosen Easy-to-read, OpenDyslexic or the system font, that choice is kept. Pick Parchment in Options to get the 8.0 look back.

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
- Everything from 8.0: content, every lab step, every hands-on task, Exam day, features, the Spanish interface, the RHCSA exam, Real Linux in Node and in the desktop app, the Electron crawler (which clicked 1,191 buttons) and the offline website.
- Screenshots of every screen in the 16-bit style, the main screens in all six styles, and the phone layout were checked by eye.
- The .deb, .rpm, Arch, AppImage, Windows and web packages were built and their contents checked.

Built only by GitHub Actions: the Android APK and the Flatpak. Not tested on a real device: iOS, Android and Windows.

## Third-party software

New: Press Start 2P, DotGothic16, VT323 and Silkscreen (all SIL Open Font License 1.1, from fontsource 6.0). Everything else is unchanged from 8.0. Details are in THIRD_PARTY.md.
