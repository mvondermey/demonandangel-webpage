#!/usr/bin/env python3.11
"""Prueft die Umwandlung einer Places-API-Antwort ohne echten API-Aufruf.

Aufruf: python3.11 tools/google-reviews/test_transform.py
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fetch_google_reviews import build_payload  # noqa: E402

SAMPLE = {
    "id": "ChIJjeSPbBBkFkcRpF1LLwOHGCE",
    "rating": 5,
    "userRatingCount": 24,
    "googleMapsUri": "https://maps.google.com/?cid=2384804450440797604",
    "reviews": [
        {
            "name": "places/X/reviews/aelt",
            "rating": 5,
            "publishTime": "2024-05-02T10:00:00Z",
            "relativePublishTimeDescription": "vor 2 Jahren",
            "text": {"text": "Aeltere Rezension mit Text.", "languageCode": "de"},
            "authorAttribution": {
                "displayName": "Testperson A",
                "uri": "https://www.google.com/maps/contrib/1",
                "photoUri": "https://lh3.googleusercontent.com/a/test1",
            },
            "googleMapsUri": "https://www.google.com/maps/reviews/@1",
        },
        {
            "name": "places/X/reviews/neu",
            "rating": 5,
            "publishTime": "2026-08-20T08:30:00Z",
            "relativePublishTimeDescription": "vor 2 Tagen",
            "text": {"text": "Neueste Rezension - muss oben stehen.", "languageCode": "de"},
            "authorAttribution": {
                "displayName": "Testperson B",
                "uri": "https://www.google.com/maps/contrib/2",
                "photoUri": "",
            },
            "googleMapsUri": "https://www.google.com/maps/reviews/@2",
        },
        {
            "name": "places/X/reviews/ohnetext",
            "rating": 4,
            "publishTime": "2026-08-21T08:30:00Z",
            "relativePublishTimeDescription": "vor 1 Tag",
            "text": {"text": "   ", "languageCode": "de"},
            "authorAttribution": {"displayName": "Nur Sterne", "uri": "", "photoUri": ""},
        },
        {
            "name": "places/X/reviews/ohnewertung",
            "publishTime": "2026-08-22T08:30:00Z",
            "relativePublishTimeDescription": "vor Stunden",
            "text": {"text": "Rezension ohne Sternewertung.", "languageCode": "de"},
            "authorAttribution": {"displayName": "Ohne Rating", "uri": "", "photoUri": ""},
        },
    ],
}


def main() -> int:
    payload = build_payload(SAMPLE, SAMPLE["id"])
    problems = []

    if payload["rating"] != 5.0 or payload["userRatingCount"] != 24:
        problems.append("Bewertung/Anzahl falsch uebernommen")
    if len(payload["reviews"]) != 2:
        problems.append("Rezension ohne Text oder ohne Sternewertung wurde nicht aussortiert")
    elif payload["reviews"][0]["authorName"] != "Testperson B":
        problems.append("Sortierung: neueste Rezension steht nicht oben")
    elif not payload["reviews"][0]["reviewUri"]:
        problems.append("Link zur Rezension auf Google fehlt (Attributionspflicht)")

    # Unplausible Werte muessen abgelehnt werden, damit nie Muell auf die Seite geraet.
    for bad in ({"rating": 0, "userRatingCount": 5}, {"rating": 5, "userRatingCount": -1}):
        try:
            build_payload(dict(SAMPLE, **bad), SAMPLE["id"])
            problems.append("Unplausible Werte wurden akzeptiert: %s" % bad)
        except ValueError:
            pass

    print(json.dumps(payload, ensure_ascii=False, indent=2)[:400])
    if problems:
        for p in problems:
            print("FEHLER: %s" % p, file=sys.stderr)
        return 1
    print("\nOK - Umwandlung, Sortierung, Filter und Plausibilitaetspruefung stimmen.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
