#!/usr/bin/env bash
# Linux+ Quest real lab kit: Find and fix world-writable files
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-find.sh setup   prepares the lab
#   bash lpq-kit-find.sh check   checks your work and prints your code
#   bash lpq-kit-find.sh clean   removes the lab files
set -u
case "${1:-}" in
  setup)
    mkdir -p ~/lpq-lab/find/a/b && cd ~/lpq-lab/find && touch ok.txt a/open.conf a/b/also-open.conf && chmod 666 a/open.conf a/b/also-open.conf && chmod 644 ok.txt
    echo "Lab ready. Your tasks:"
  echo "  1. cd ~/lpq-lab/find"
  echo "  2. Find every world-writable file under this folder."
  echo "  3. Remove write permission for others from all of them, ideally with one find -exec command."
    echo "When you are done, run: bash $0 check" ;;
  check)
    if [ -z "$(find ~/lpq-lab/find -type f -perm -0002)" ] && [ -f ~/lpq-lab/find/a/open.conf ]; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-FIND-1UMURP"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/find
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
