#!/usr/bin/env bash
# Linux+ Quest real lab kit: Your own command
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-pathenv.sh setup   prepares the lab
#   bash lpq-kit-pathenv.sh check   checks your work and prints your code
#   bash lpq-kit-pathenv.sh clean   removes the lab files
set -u
case "${1:-}" in
  setup)
    mkdir -p ~/lpq-lab/pathenv && printf '#!/bin/bash\necho Hello from my own command\n' > ~/lpq-lab/pathenv/hello
    echo "Lab ready. Your tasks:"
  echo "  1. Create ~/lpq-lab/pathenv/bin and move hello into it."
  echo "  2. Make it executable."
  echo "  3. Run it by name after adding that bin folder to PATH in this shell, then run: hello > ~/lpq-lab/pathenv/out.txt"
    echo "When you are done, run: bash $0 check" ;;
  check)
    if [ -x ~/lpq-lab/pathenv/bin/hello ] && grep -q 'Hello from my own command' ~/lpq-lab/pathenv/out.txt; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-PATHENV-1M8BKU"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/pathenv
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
