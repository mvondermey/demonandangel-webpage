/**
 * Zentrale Wahrheit fuer alle Google-Bewertungs-Angaben auf der Website.
 *
 * Regel (PO 22.08.2026): Bewertungszahl und Sterne NIRGENDWO sonst hart codieren.
 * Wer die Zahl aktualisiert, aendert nur diese Datei und pflegt
 * GOOGLE_REVIEWS_VERIFIED_AT mit. Grund: eine zu hohe Bewertungszahl auf der
 * Website ist eine irrefuehrende geschaeftliche Handlung (UWG) und abmahnfaehig.
 *
 * Quelle: Google-Maps-Profil "Demon (and) Angel",
 * Place-ID ChIJjeSPbBBkFkcRpF1LLwOHGCE.
 */

/** Durchschnittsbewertung laut Google-Profil. */
export const GOOGLE_RATING = 5.0

/** Anzahl der Google-Rezensionen. Live geprueft am GOOGLE_REVIEWS_VERIFIED_AT. */
export const GOOGLE_REVIEW_COUNT = 23

/** Datum der letzten Live-Pruefung auf Google Maps (ISO). */
export const GOOGLE_REVIEWS_VERIFIED_AT = '2026-08-22'

/** Oeffentliches Maps-Profil (alle Rezensionen lesen). */
export const GOOGLE_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/?q=place_id:ChIJjeSPbBBkFkcRpF1LLwOHGCE'

/** Direktlink zum Schreiben einer Rezension (Kurzlink aus dem Business-Profil). */
export const GOOGLE_REVIEW_WRITE_URL = 'https://g.page/r/CaRdSy8DhxghEBM/review'

/** "23 Bewertungen" - fuer Fliesstext und Badges. */
export const googleReviewCountLabel = `${GOOGLE_REVIEW_COUNT} Bewertungen`
