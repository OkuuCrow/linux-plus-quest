#!/usr/bin/env bash
# Linux+ Quest real lab kit: Fix a broken deploy script
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-perm.sh setup   prepares the lab
#   bash lpq-kit-perm.sh check   checks your work and prints your code
#   bash lpq-kit-perm.sh clean   removes the lab files
set -u
case "${1:-}" in
  setup)
    mkdir -p ~/lpq-lab/perm && printf '#!/bin/bash\necho Deploy complete\n' > ~/lpq-lab/perm/deploy.sh && chmod 000 ~/lpq-lab/perm/deploy.sh
    echo "Lab ready. Your tasks:"
  echo "  1. cd ~/lpq-lab/perm"
  echo "  2. ./deploy.sh fails. Find out why with ls -l."
  echo "  3. Fix it so the owner can do everything and others can read and run it (755)."
    echo "When you are done, run: bash $0 check" ;;
  check)
    if [ "$(stat -c %a ~/lpq-lab/perm/deploy.sh)" = "755" ] && ~/lpq-lab/perm/deploy.sh | grep -q 'Deploy complete'; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-PERM-1UN2DQ"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/perm
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
