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
    if bash "$DEPLOY"; then
      echo "[$STAMP] Deployment erfolgreich."
      # Datenstand und Export mitcommitten, damit im Repo steht, was live ist
      # und kein unaufgeraeumter Arbeitsstand liegen bleibt.
      git -C "$REPO" add src/data/google-reviews.json
      git -C "$REPO" add -f out
      git -C "$REPO" -c user.name='Demon and Angel Bot' -c user.email='mvondermey@gmail.com' \
        commit -q -m "Google-Rezensionen aktualisiert ($STAMP)" || true
      exit 0
    fi
    # Wichtig: die frischen Daten wieder zuruecknehmen. Sonst gilt der Stand
    # beim naechsten Lauf als "unveraendert" und die Rezension wuerde nie
    # deployt - der Fehler bliebe unbemerkt.
    echo "[$STAMP] FEHLER: Deployment fehlgeschlagen - Datenstand wird zurueckgesetzt, naechster Lauf versucht es erneut." >&2
    git -C "$REPO" checkout -- src/data/google-reviews.json
    exit 1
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
