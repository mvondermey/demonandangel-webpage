#!/bin/bash
# deploy.sh — Demon (and) Angel: Build + Deployment auf Netcup Webhosting
# Aufruf:  bash ~/demonandangel-webpage/deploy.sh          -> volles Deployment (nur nach CEO-Review!)
#          bash ~/demonandangel-webpage/deploy.sh --check  -> Verbindungs- und Rechte-Test ohne Live-Aenderung
set -euo pipefail
REPO="$HOME/demonandangel-webpage"
HOST="hosting234933@hosting234933.a2ebe.netcup.net"
KEY="$HOME/.ssh/netcup_deploy"
RSSH="ssh -o BatchMode=yes -i $KEY $HOST"

# Nur "kein Argument" (voller Deploy) oder "--check" sind erlaubt; alles andere bricht ab,
# damit z. B. "--help" nicht versehentlich live deployt (Vorfall 05.11.2026).
if [ "$#" -gt 1 ] || { [ "$#" -eq 1 ] && [ "$1" != "--check" ]; }; then
  echo "Unbekannter Aufruf: $*" >&2
  echo "Erlaubt: deploy.sh (voller Deploy, nur nach CEO-Review) | deploy.sh --check" >&2
  exit 2
fi

if [ "${1:-}" = "--check" ]; then
  echo "== CHECK: SSH =="
  $RSSH "echo SSH-OK && test -d demonandangel.eu/httpdocs && echo DOCROOT-OK"
  echo "== CHECK: Schreibrechte (Testdatei ausserhalb httpdocs) =="
  $RSSH "mkdir -p demonandangel.eu/.deploy-test && date > demonandangel.eu/.deploy-test/probe && cat demonandangel.eu/.deploy-test/probe && rm -rf demonandangel.eu/.deploy-test && echo WRITE-OK"
  echo "== CHECK: tar-Stream =="
  echo hello | gzip | $RSSH "gunzip && echo STREAM-OK"
  echo "== CHECK bestanden =="
  exit 0
fi

echo "== Build =="
cd "$REPO"
npm run build
test -f out/index.html || { echo "FEHLER: out/index.html fehlt nach Build"; exit 1; }

# Rauchprobe gegen den gerade gebauten Stand — laeuft VOR dem Upload, damit ein
# Befund (falsche Bewertungszahl, fehlende Seite, verlorener WhatsApp-Knopf,
# Preis abweichend von prices.ts) das Deployment stoppt statt live zu gehen.
# Gleiche Pruefung von Hand: npm run smoke
echo "== Rauchprobe =="
node tools/smoke/check_build.js || {
  echo ""
  echo "ABBRUCH: Die Rauchprobe hat Befunde — es wurde NICHTS hochgeladen."
  echo "Befunde oben lesen, beheben, danach deploy.sh neu starten."
  exit 1
}

echo "== Backup auf dem Host (letzte 3 werden behalten) =="
$RSSH "cd demonandangel.eu && tar czf httpdocs-backup-\$(date +%Y%m%d-%H%M%S).tar.gz httpdocs && ls -t httpdocs-backup-*.tar.gz | tail -n +4 | xargs -r rm --"

echo "== Upload (atomarer Verzeichnis-Swap) =="
tar czf - -C out . | $RSSH "rm -rf demonandangel.eu/httpdocs.new && mkdir -p demonandangel.eu/httpdocs.new && tar xzf - -C demonandangel.eu/httpdocs.new && cd demonandangel.eu && mv httpdocs httpdocs.old && mv httpdocs.new httpdocs && rm -rf httpdocs.old"

echo "== Live-Check =="
curl -sf -o /dev/null https://demonandangel.eu/ && echo "LIVE OK" || { echo "LIVE-CHECK FEHLGESCHLAGEN — Backup liegt auf dem Host"; exit 1; }
echo "== Deployment abgeschlossen =="
