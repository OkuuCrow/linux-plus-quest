# Third-party software and assets

| Component | Licence | Where | Notes |
|---|---|---|---|
| Three.js r158 | MIT | `vendor/three.min.js`, `vendor/THREE-LICENSE.txt` | inlined into every build |
| Cinzel, Alegreya, Alegreya SC, Atkinson Hyperlegible, Pixelify Sans, JetBrains Mono | SIL OFL 1.1 | `desktop/app/fonts/` (desktop); Google Fonts (web) | |
| OpenDyslexic (fontsource 6.0.0) | SIL OFL 1.1 | `vendor/fonts/`, `desktop/app/fonts/odf-*.woff2`; inlined in the web build | `vendor/fonts/OpenDyslexic-LICENSE.txt` |
| Press Start 2P, DotGothic16, VT323, Silkscreen (fontsource 6.0) | SIL OFL 1.1 | `vendor/fonts/`, `desktop/app/fonts/{p2p,dg,vt,sk}-400.woff2`; inlined in the web build | `vendor/fonts/*-OFL.txt` |
| v86 0.5.530 | BSD-2-Clause | `vm/libv86.js`, `vm/v86.wasm` | `vm/V86-LICENSE.txt` |
| xterm.js 5.5.0 | MIT | `vm/xterm.js`, `vm/xterm.css` | `vm/XTERM-LICENSE.txt` |
| Alpine Linux x86 guest (Linux 6.12, BusyBox, Bash, musl and Alpine packages), from external-sandbox-v86 0.4.0 | the package is Apache-2.0; the guest software keeps its own licences (GPL-2.0, GPL-3.0, LGPL, MIT and others) | `vm/bzimage`, `vm/initrd.img` | `vm/NOTICE.txt` lists them. The upstream package records its exact sources in `images/sources.lock.json`; Alpine source packages are at https://alpinelinux.org |
| SeaBIOS, VGA BIOS | LGPL-3.0 | `vm/seabios.bin`, `vm/vgabios.bin` | from the same guest package |
| Capacitor 7 (core, android, app, filesystem, share) | MIT | `mobile/` | Android app only |
| Electron | MIT | desktop packages | `LICENSE.electron.txt` and `LICENSES.chromium.html` in each package |

The `vm/` files are built by `npm run vm` and are not stored in git. `scripts/vm/vm.lock.json` records their sizes and checksums.
