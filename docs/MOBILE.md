# Phones and tablets

## iPhone and iPad: Add to Home Screen

The GitHub Pages build (`npm run pages`, published by `.github/workflows/pages.yml`) is an installable web app.
Open the site in Safari, tap Share, then Add to Home Screen. It runs full screen and works offline after the
first visit (a service worker caches the app; the Real Linux files are cached the first time you use them).

Things to know, also shown in the app under Library, Install on your phone:

- Safari and the Home Screen app keep separate storage. Move progress with Options, Download save file (this opens
  the Share sheet on iOS; save to Files), then Load save file in the other one.
- iOS can clear storage for web apps that are not used for a few weeks. Download a save file now and then.
- An App Store app is out of scope (it needs a paid Apple developer account and review).

## Android app (Capacitor)

`mobile/` is a Capacitor 7 project. App ID: `io.github.okuucrow.linuxplusquest`.

```sh
npm run vm && node scripts/build.js      # web build (and Real Linux files)
cd mobile && npm ci
npm run build:android                    # copies the web build into www/, syncs, runs ./gradlew assembleDebug
# APK: mobile/android/app/build/outputs/apk/debug/app-debug.apk
```

Building needs JDK 21 and the Android SDK (Android Studio, or the command-line tools with platform 35).
`.github/workflows/android.yml` builds a debug APK on every push to main. On a `v*` tag it also builds a signed
release APK and AAB, but only if these repository secrets exist:

| Secret | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | your keystore file, base64-encoded (`base64 -w0 release.jks`) |
| `ANDROID_KEYSTORE_PASSWORD` | keystore password |
| `ANDROID_KEY_ALIAS` | key alias |
| `ANDROID_KEY_PASSWORD` | key password |

Make a keystore once on your own machine (never commit it, and keep a backup: Android only accepts updates
signed with the same key):

```sh
keytool -genkeypair -v -keystore release.jks -alias linuxplusquest -keyalg RSA -keysize 4096 -validity 10000
```

What the app does differently inside Android (src/77_mobile.js):

- Save files, cheat sheets, progress files and CSV exports are written with the Filesystem plugin and handed to
  the Share sheet, so you can save them to Files, Drive or send them.
- The back button closes dialogs, then steps back through the screens you visited, then minimises the app.
- Progress is saved when the app goes to the background.

The APK is not on Google Play. Install it by opening the file and allowing your browser to install apps.
Remember to bump `versionCode` in `mobile/android/app/build.gradle` for every release.
