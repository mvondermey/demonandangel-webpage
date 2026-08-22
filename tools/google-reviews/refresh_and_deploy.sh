#!/usr/bin/env bash
# Taeglicher Refresh der Google-Rezensionen.
#
# Ablauf: Daten von Google holen -> nur bei Aenderung neu bauen und deployen.
# Damit erscheinen neue Rezensionen automatisch auf der Website, ohne dass
# jemand etwas anfassen muss.
#
# Cron (auf der Build-Maschine), taeglich 06:40:
#   40 6 * * * bash /home/mvondermey/demonandangel-webpage/tools/google-reviews/refresh_and_deploy.sh >> /home/mvondermey/logs/google-reviews.log 2>&1
#
# ACHTUNG: Dieses Skript deployt live. Erst einrichten, wenn der Mechanismus
# freigegeben ist. Zum Testen ohne Deployment: DRY_RUN=1 davorsetzen.
set -u -o pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
FETCH="$REPO/tools/google-reviews/fetch_google_reviews.py"
DEPLOY="$REPO/deploy.sh"
STAMP="$(date '+%Y-%m-%d %H:%M:%S')"

echo "[$STAMP] Google-Rezensionen abrufen ..."
python3.11 "$FETCH"
status=$?

case "$status" in
  0)
    echo "[$STAMP] Neue Daten - Build und Deployment starten."
    if [ "${DRY_RUN:-0}" = "1" ]; then
      echo "[$STAMP] DRY_RUN=1: Deployment uebersprungen."
      exit 0
    fi
    bash "$DEPLOY"
    ;;
  10)
    echo "[$STAMP] Keine Aenderung - nichts zu tun."
    exit 0
    ;;
  *)
    echo "[$STAMP] FEHLER beim Abruf (Exit $status) - Website bleibt unveraendert." >&2
    exit "$status"
    ;;
esac
