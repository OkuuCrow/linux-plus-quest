#!/usr/bin/env bash
# Linux+ Quest real lab kit: Turn a script into a service (VM only, needs sudo and systemd)
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-unit.sh setup   prepares the lab
#   bash lpq-kit-unit.sh check   checks your work and prints your code
#   bash lpq-kit-unit.sh clean   removes the lab files (this kit also changed system settings: see the note below)
set -u
case "${1:-}" in
  setup)
    echo 'This kit installs a systemd service called lpq-health. Use a throwaway VM.'
    echo "Lab ready. Your tasks:"
  echo "  1. Write /usr/local/bin/lpq-health.sh (a loop that sleeps) and make it executable."
  echo "  2. Write /etc/systemd/system/lpq-health.service with ExecStart pointing at it and WantedBy=multi-user.target."
  echo "  3. daemon-reload, then enable --now lpq-health."
    echo "When you are done, run: bash $0 check" ;;
  check)
    if systemctl is-active --quiet lpq-health && systemctl is-enabled --quiet lpq-health; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-UNIT-1UN6FQ"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/unit
    echo "This kit also changed system settings. Undo them by hand if you want to keep this machine:"
    echo "  sudo systemctl disable --now lpq-health; sudo rm /etc/systemd/system/lpq-health.service /usr/local/bin/lpq-health.sh; sudo systemctl daemon-reload"
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
