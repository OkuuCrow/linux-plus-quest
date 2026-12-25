#!/usr/bin/env bash
# Linux+ Quest real lab kit: Back up and restore a project
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-archive.sh setup   prepares the lab
#   bash lpq-kit-archive.sh check   checks your work and prints your code
#   bash lpq-kit-archive.sh clean   removes the lab files
set -u
case "${1:-}" in
  setup)
    mkdir -p ~/lpq-lab/archive/site/css && cd ~/lpq-lab/archive && echo '<h1>Team site</h1>' > site/index.html && echo 'body{margin:0}' > site/css/main.css
    echo "Lab ready. Your tasks:"
  echo "  1. cd ~/lpq-lab/archive"
  echo "  2. Create site.tgz from the site folder (gzip)."
  echo "  3. Extract it into a new folder called restore."
    echo "When you are done, run: bash $0 check" ;;
  check)
    if [ -f ~/lpq-lab/archive/site.tgz ] && tar tzf ~/lpq-lab/archive/site.tgz >/dev/null 2>&1 && [ -f ~/lpq-lab/archive/restore/site/css/main.css ]; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-ARCHIVE-WN9WCK"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/archive
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
