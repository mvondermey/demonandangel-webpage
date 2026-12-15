/**
 * Zentrale Wahrheit für alle Google-Bewertungs-Angaben auf der Website.
 *
 * Die Daten kommen aus src/data/google-reviews.json. Quelle ist die
 * Google-Business-Profile-API (gbp.py auf der trading-box, `status` und
 * `reviews`); der PO-Lauf trägt Zähler und neue Karten von Hand nach,
 * fetchedAt = Zeitpunkt des API-Abrufs. Karten nur für Rezensionen mit Text,
 * neueste zuerst. Den früheren Places-API-Fetcher (max. 5 Karten) gibt es
 * seit 03.11.2026 nicht mehr.
 *
 * Nie wieder Zahlen an anderer Stelle hart codieren - eine zu hohe
 * Bewertungszahl ist eine irreführende geschäftliche Handlung (UWG).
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

/** Schnitt in deutscher Schreibweise, z. B. "4,9" - für Fliesstext und Badges. */
export const googleRatingLabel = GOOGLE_RATING.toFixed(1).replace(".", ",")

/** Anzahl der Google-Rezensionen. */
export const GOOGLE_REVIEW_COUNT = data.userRatingCount

/** Rezensionen mit Text, neueste zuerst (Karten auf /bewertungen/ und per `authors` auf den Landingpages). */
export const GOOGLE_REVIEWS = (data.reviews ?? []) as unknown as GoogleReview[]

/** Zeitpunkt des letzten API-Abrufs (ISO, UTC). */
export const GOOGLE_REVIEWS_FETCHED_AT = data.fetchedAt

/** Öffentliches Maps-Profil (alle Rezensionen lesen). */
export const GOOGLE_MAPS_PLACE_URL =
  data.googleMapsUri ||
  'https://www.google.com/maps/place/?q=place_id:ChIJjeSPbBBkFkcRpF1LLwOHGCE'

/** Direktlink zum Schreiben einer Rezension (Kurzlink aus dem Business-Profil). */
export const GOOGLE_REVIEW_WRITE_URL = 'https://g.page/r/CaRdSy8DhxghEBM/review'

/** "23 Bewertungen" - für Fliesstext und Badges. */
export const googleReviewCountLabel = `${GOOGLE_REVIEW_COUNT} Bewertungen`
