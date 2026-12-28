#!/bin/sh
# zypak lets Electron's sandbox work inside Flatpak (provided by the Electron BaseApp)
exec zypak-wrapper /app/main/linux-plus-quest "$@"
