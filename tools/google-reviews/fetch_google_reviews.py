#!/usr/bin/env python3.11
"""Holt Bewertung, Bewertungszahl und Rezensionen aus der Google Places API (New)
und schreibt sie nach src/data/google-reviews.json.

Warum so: Die Website ist ein statischer Next-Export - es gibt keinen Server,
der zur Laufzeit bei Google nachfragen koennte. Also holt dieses Skript die
Daten vor dem Build; ein taeglicher Cron-Lauf baut und deployt neu, wenn sich
etwas geaendert hat. Neue Rezensionen stehen damit innerhalb eines Tages
automatisch auf der Seite, und die Bewertungszahl kann nicht mehr veralten.

Grenzen (Google, nicht wir):
  * Die Places API liefert maximal 5 Rezensionen. Mehr gibt es nur ueber die
    Business-Profile-API mit separatem Freischaltungsverfahren.
  * Rezensionsinhalte duerfen nur temporaer zwischengespeichert werden -
    taeglicher Refresh haelt uns klar innerhalb der Google-Bedingungen.
  * Beim Anzeigen ist Autoren-Attribution Pflicht (Name, Avatar, Profillink).
    Die Felder liefert dieses Skript mit.

Aufruf:  python3.11 tools/google-reviews/fetch_google_reviews.py
Key:     ~/.config/demonandangel/google_places.key  (oder $GOOGLE_PLACES_API_KEY)
Exit:    0 = Datei aktualisiert, 10 = unveraendert, >0 sonst = Fehler
"""
import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
TARGET = os.path.join(REPO, "src", "data", "google-reviews.json")
KEY_FILE = os.path.expanduser("~/.config/demonandangel/google_places.key")

# Zwei bekannte Schreibweisen der Place-ID (Maps-Profil bzw. g.page-Kurzlink).
# Beide zeigen auf dieselbe CID 0x651664106c8fe48d:0x211887032f4b5da4.
PLACE_IDS = [
    "ChIJjeSPbBBkFkcRpF1LLwOHGCE",
    "ChIJjeSPbBBkFmURpF1LLwOHGCE",
]

FIELD_MASK = ",".join([
    "id",
    "displayName",
    "rating",
    "userRatingCount",
    "googleMapsUri",
    "reviews",
])

EXIT_UNCHANGED = 10


def read_key() -> str:
    key = os.environ.get("GOOGLE_PLACES_API_KEY", "").strip()
    if key:
        return key
    if os.path.exists(KEY_FILE):
        with open(KEY_FILE, encoding="utf-8") as fh:
            return fh.read().strip()
    raise SystemExit(
        "Kein API-Key gefunden. Erwartet in %s oder $GOOGLE_PLACES_API_KEY." % KEY_FILE)


def fetch(place_id: str, key: str) -> dict:
    url = ("https://places.googleapis.com/v1/places/%s"
           "?languageCode=de&regionCode=DE" % place_id)
    req = urllib.request.Request(url, headers={
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": FIELD_MASK,
    })
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def normalise_review(raw: dict) -> dict:
    author = raw.get("authorAttribution") or {}
    text = (raw.get("text") or {}).get("text") or ""
    if not text:
        text = (raw.get("originalText") or {}).get("text") or ""
    return {
        "id": raw.get("name", ""),
        "rating": raw.get("rating"),
        "text": text.strip(),
        "publishTime": raw.get("publishTime", ""),
        "relativeTime": raw.get("relativePublishTimeDescription", ""),
        "authorName": author.get("displayName", ""),
        "authorPhotoUri": author.get("photoUri", ""),
        "authorUri": author.get("uri", ""),
        "reviewUri": raw.get("googleMapsUri", ""),
    }


def build_payload(data: dict, place_id: str) -> dict:
    rating = data.get("rating")
    count = data.get("userRatingCount")
    if not isinstance(rating, (int, float)) or not 0 < rating <= 5:
        raise ValueError("Unplausible Bewertung von Google: %r" % (rating,))
    if not isinstance(count, int) or count < 0:
        raise ValueError("Unplausible Bewertungszahl von Google: %r" % (count,))

    reviews = [normalise_review(r) for r in data.get("reviews", [])]
    reviews = [r for r in reviews
               if r["text"] and r["authorName"]
               and isinstance(r["rating"], (int, float)) and 0 < r["rating"] <= 5]
    # Neueste zuerst - "neue Rezension erscheint oben" ist so auch sichtbar wahr.
    reviews.sort(key=lambda r: r["publishTime"], reverse=True)

    return {
        "source": "places-api",
        "fetchedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "placeId": place_id,
        "rating": round(float(rating), 1),
        "userRatingCount": count,
        "googleMapsUri": data.get("googleMapsUri", ""),
        "reviews": reviews,
    }


def comparable(payload: dict) -> str:
    """Vergleich ohne fetchedAt - sonst gaebe es jeden Tag einen Fake-Diff."""
    clone = dict(payload)
    clone.pop("fetchedAt", None)
    return json.dumps(clone, sort_keys=True, ensure_ascii=False)


def main() -> int:
    key = read_key()

    last_error = None
    for place_id in PLACE_IDS:
        try:
            payload = build_payload(fetch(place_id, key), place_id)
            break
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", "replace")[:400]
            last_error = "HTTP %s fuer %s: %s" % (exc.code, place_id, body)
        except (urllib.error.URLError, ValueError, KeyError) as exc:
            last_error = "%s fuer %s: %s" % (type(exc).__name__, place_id, exc)
    else:
        print("FEHLER: keine Place-ID lieferte gueltige Daten. %s" % last_error,
              file=sys.stderr)
        return 1

    old = None
    if os.path.exists(TARGET):
        try:
            with open(TARGET, encoding="utf-8") as fh:
                old = json.load(fh)
        except (OSError, ValueError):
            old = None

    print("Google: %s / %s Bewertungen, %d Rezensionen mit Text (Place %s)" % (
        payload["rating"], payload["userRatingCount"], len(payload["reviews"]),
        payload["placeId"]))

    if old is not None and comparable(old) == comparable(payload):
        print("Unveraendert - kein Rebuild noetig.")
        return EXIT_UNCHANGED

    tmp = TARGET + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    os.replace(tmp, TARGET)
    print("Aktualisiert: %s" % TARGET)
    return 0


if __name__ == "__main__":
    sys.exit(main())
