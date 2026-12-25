#!/usr/bin/env bash
# Linux+ Quest real lab kit: Schedule a job
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-cron.sh setup   prepares the lab
#   bash lpq-kit-cron.sh check   checks your work and prints your code
#   bash lpq-kit-cron.sh clean   removes the lab files
set -u
case "${1:-}" in
  setup)
    mkdir -p ~/lpq-lab/cron && printf '#!/bin/bash\ndate >> ~/lpq-lab/cron/ran.txt\n' > ~/lpq-lab/cron/job.sh && chmod +x ~/lpq-lab/cron/job.sh
    echo "Lab ready. Your tasks:"
  echo "  1. Add a cron job for your user that runs ~/lpq-lab/cron/job.sh (use the full path) every day at 02:30."
  echo "  2. Remove it afterwards with crontab -e if you like; the check only looks while it is there."
    echo "When you are done, run: bash $0 check" ;;
  check)
    if crontab -l 2>/dev/null | grep -Eq '^30[[:space:]]+2[[:space:]]+\*[[:space:]]+\*[[:space:]]+\*[[:space:]]+.*lpq-lab/cron/job\.sh'; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-CRON-1UMSO4"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/cron
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
