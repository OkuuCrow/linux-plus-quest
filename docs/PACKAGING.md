# Packaging

Every package is built from the same single-file app (`desktop/app/index.html`), produced by `node scripts/build.js`.
Run `npm run vm` first if you want the Real Linux mode included (it adds about 15 MB under `vm/`).

| Format | How it is built | Where | Tested locally for 7.0 |
|---|---|---|---|
| .deb, .rpm, Arch .pkg.tar.xz | `npx electron-builder --linux deb rpm pacman --x64` in `desktop/` | release assets | yes |
| AppImage | same command with `AppImage` (in `build.linux.target`) | release assets | see release notes |
| Windows installer (NSIS) and portable zip | `electron-builder --win dir`, then `makensis` with `installer/installer.nsi` | release assets | yes (built, not run on Windows) |
| Flatpak | `.github/workflows/flatpak.yml` (flatpak-builder in CI) | workflow artifact | no: CI only |
| AUR `linux-plus-quest-bin` | `packaging/aur/PKGBUILD` repackages the release .pkg.tar.xz | AUR | no |
| Web app (claude.ai artifact) | `dist/web/index.html` | artifact | yes |
| Installable web app (PWA) | `npm run pages` makes `dist/pages/`, `.github/workflows/pages.yml` publishes it | GitHub Pages | yes, offline cache tested on localhost |
| Android APK / AAB | `mobile/` (Capacitor), `.github/workflows/android.yml` | workflow artifact | no: needs the Android SDK, CI only |

## Release checklist

1. Bump the version in `desktop/package.json`, `packaging/arch/PKGBUILD`, `packaging/aur/PKGBUILD` and `.SRCINFO`,
   `installer/installer.nsi`, `mobile/package.json`, and in `mobile/android/app/build.gradle` both `versionName`
   and `versionCode` (7.0.0 is 700; it must go up every release or Android refuses the update).
2. Add a `<release>` line to `packaging/flatpak/io.github.okuucrow.LinuxPlusQuest.metainfo.xml`.
3. The service worker cache name comes from the version automatically (`lpq-VERSION` in `dist/pages/sw.js`), so
   installed web apps pick up the new build.
4. `npm run vm && node scripts/build.js && npm test` (all checks must pass).
5. Build the packages, then make the GitHub release by hand and attach them.
6. For the AUR, run `updpkgsums` and `makepkg --printsrcinfo > .SRCINFO` against the published asset.

## Flatpak

`packaging/flatpak/` holds the manifest, launcher, desktop file and AppStream metainfo. The app ID is
`io.github.okuucrow.LinuxPlusQuest`. It uses the Electron BaseApp and `zypak-wrapper` so Chromium's sandbox works.
The manifest grants no network and no home-folder access: saving uses the file chooser portal.
To build by hand on a Linux machine with flatpak-builder:

```sh
(cd desktop && npx electron-builder --linux dir --x64)
flatpak-builder --user --install --force-clean build-dir packaging/flatpak/io.github.okuucrow.LinuxPlusQuest.yml
flatpak run io.github.okuucrow.LinuxPlusQuest
```

Publishing on Flathub needs a separate submission to the flathub/flathub repository and a public source.

## AUR

`packaging/aur/PKGBUILD` downloads the release `.pkg.tar.xz` and installs it. AUR packages must download from a
public URL, so this only works once release assets are public. `packaging/arch/PKGBUILD` (local build) is unchanged.

## GitHub Pages

Enable it once: Settings, Pages, Build and deployment, Source: GitHub Actions. On a private repository, Pages
needs a paid GitHub plan. The site is `https://okuucrow.github.io/linux-plus-quest/`. Only this build registers a
service worker; the claude.ai artifact and the desktop app never do.

## Real Linux files

`npm run vm` (scripts/vm/fetch.js) downloads pinned versions of v86, xterm.js and the Alpine guest from npm,
builds the slimmer image with `scripts/vm/build-image.py`, and writes the files into `dist/web/vm/` and
`desktop/app/vm/`. They are build outputs and stay out of git; `scripts/vm/vm.lock.json` records sizes and
SHA-256 checksums. Licences travel with the files (`vm/NOTICE.txt`, `vm/V86-LICENSE.txt`, `vm/XTERM-LICENSE.txt`).
