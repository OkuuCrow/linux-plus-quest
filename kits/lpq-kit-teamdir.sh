#!/usr/bin/env bash
# Linux+ Quest real lab kit: A shared team folder (VM only, needs sudo)
# Run this in a virtual machine or a throwaway container, not on a computer you care about.
#   bash lpq-kit-teamdir.sh setup   prepares the lab
#   bash lpq-kit-teamdir.sh check   checks your work and prints your code
#   bash lpq-kit-teamdir.sh clean   removes the lab files (this kit also changed system settings: see the note below)
set -u
case "${1:-}" in
  setup)
    echo 'This kit changes groups and creates /srv/lpq-team. Use a throwaway VM.'
    echo "Lab ready. Your tasks:"
  echo "  1. sudo groupadd lpqdevs"
  echo "  2. Add your user to lpqdevs with usermod -aG."
  echo "  3. Create /srv/lpq-team owned by group lpqdevs with mode 2770."
    echo "When you are done, run: bash $0 check" ;;
  check)
    if getent group lpqdevs | grep -q "$USER" && [ "$(stat -c %a:%G /srv/lpq-team)" = "2770:lpqdevs" ]; then
      echo "PASSED. Enter this code in Linux+ Quest: LPQ-TEAMDIR-3TM4VC"
    else
      echo "Not yet. Re-read the tasks and keep going."; exit 1
    fi ;;
  clean)
    rm -rf ~/lpq-lab/teamdir
    echo "This kit also changed system settings. Undo them by hand if you want to keep this machine:"
    echo "  sudo rm -rf /srv/lpq-team; sudo groupdel lpqdevs"
    echo "Cleaned up." ;;
  *) echo "Usage: bash $0 setup | check | clean" ;;
esac
