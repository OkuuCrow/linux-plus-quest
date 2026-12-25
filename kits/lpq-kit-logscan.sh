#!/usr/bin/env bash
# Linux+ Quest real lab kit: Who is hammering the server?
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-logscan.sh setup   prepares the lab
#   bash lpq-kit-logscan.sh check   checks your work and prints your code
#   bash lpq-kit-logscan.sh clean   removes the lab files
set -u
case "${1:-}" in
  setup)
    mkdir -p ~/lpq-lab/logscan && cd ~/lpq-lab/logscan && for ip in 203.0.113.9 198.51.100.4 203.0.113.9 192.0.2.33 203.0.113.9 198.51.100.4 203.0.113.9; do echo "$ip - - [24/Dec/2026] \"GET / HTTP/1.1\" 200 512"; done > access.log
    echo "Lab ready. Your tasks:"
  echo "  1. cd ~/lpq-lab/logscan"
  echo "  2. Count requests per address in access.log, busiest first."
  echo "  3. Save the top address line to top.txt (it should mention 203.0.113.9)."
    echo "When you are done, run: bash $0 check" ;;
  check)
    if grep -q '203.0.113.9' ~/lpq-lab/logscan/top.txt; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-LOGSCAN-1GN2CM"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/logscan
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
