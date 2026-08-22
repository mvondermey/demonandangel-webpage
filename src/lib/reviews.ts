/**
 * Zentrale Wahrheit fuer alle Google-Bewertungs-Angaben auf der Website.
 *
 * Die Daten kommen aus src/data/google-reviews.json. Diese Datei wird von
 * tools/google-reviews/fetch_google_reviews.py aus der Google Places API
 * befuellt (taeglicher Cron auf der Build-Maschine, danach Rebuild + Deploy).
 * Dadurch erscheinen neue Rezensionen automatisch und die Bewertungszahl kann
 * nicht mehr veralten.
 *
 * Solange source === 'manual' steht, stammen Bewertung und Anzahl aus einer
 * Handpruefung auf Google Maps (Datum: fetchedAt) und die Rezensionsliste ist
 * leer. Nie wieder Zahlen an anderer Stelle hart codieren - eine zu hohe
 * Bewertungszahl ist eine irrefuehrende geschaeftliche Handlung (UWG).
 *
 * Google-Profil: Place-ID ChIJjeSPbBBkFkcRpF1LLwOHGCE
 */
import data from '@/data/google-reviews.json'

export type GoogleReview = {
  id: string
  rating: number
  text: string
  publishTime: string
  relativeTime: string
  authorName: string
  authorPhotoUri: string
  authorUri: string
  reviewUri: string
}

/** Durchschnittsbewertung laut Google-Profil. */
export const GOOGLE_RATING = data.rating

/** Anzahl der Google-Rezensionen. */
export const GOOGLE_REVIEW_COUNT = data.userRatingCount

/**
 * Rezensionen mit Text, neueste zuerst.
 * Google liefert ueber die Places API maximal fuenf Stueck - das ist eine
 * Grenze der API, keine Einstellung. Mehr gaebe es nur ueber die
 * Business-Profile-API (separates Freischaltungsverfahren).
 */
export const GOOGLE_REVIEWS = (data.reviews ?? []) as unknown as GoogleReview[]

/** true, sobald die Daten aus der Places API stammen (statt aus Handpruefung). */
export const GOOGLE_REVIEWS_ARE_LIVE = data.source === 'places-api'

/** Zeitpunkt der letzten Aktualisierung (ISO, UTC). */
export const GOOGLE_REVIEWS_FETCHED_AT = data.fetchedAt

/** Oeffentliches Maps-Profil (alle Rezensionen lesen). */
export const GOOGLE_MAPS_PLACE_URL =
  data.googleMapsUri ||
  'https://www.google.com/maps/place/?q=place_id:ChIJjeSPbBBkFkcRpF1LLwOHGCE'

/** Direktlink zum Schreiben einer Rezension (Kurzlink aus dem Business-Profil). */
export const GOOGLE_REVIEW_WRITE_URL = 'https://g.page/r/CaRdSy8DhxghEBM/review'

/** "23 Bewertungen" - fuer Fliesstext und Badges. */
export const googleReviewCountLabel = `${GOOGLE_REVIEW_COUNT} Bewertungen`
