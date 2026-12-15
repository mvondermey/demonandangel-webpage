'use client'

/**
 * Zeigt die Google-Bewertungen an - ausschliesslich mit Daten aus
 * src/lib/reviews.ts (Quelle: Google-Business-Profile-API via gbp.py, Nachzug von Hand im PO-Lauf).
 *
 * Wichtig: Hier dürfen NIE ausgedachte Kundenstimmen stehen. Bis Ende August
 * 2026 standen an dieser Stelle Platzhalter-Testimonials aus dem Template,
 * ausgewiesen als "Google Bewertungen" - erfundene Verbraucherbewertungen sind
 * nach UWG unzulässig. Wenn keine echten Rezensionen vorliegen, zeigt die
 * Komponente nur die verifizierte Gesamtbewertung und verlinkt auf Google.
 *
 * Google verlangt beim Anzeigen von Rezensionen die Nennung des Autors
 * (Name, Avatar, Profillink) und einen Link zur Rezension auf Google.
 */

import { useState } from 'react'
import { Star, ExternalLink } from 'lucide-react'
import {
  GOOGLE_RATING,
  googleRatingLabel,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEW_WRITE_URL,
  GOOGLE_MAPS_PLACE_URL,
  type GoogleReview,
} from '@/lib/reviews'

function GoogleLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}

function Stars({ count, size = 'h-5 w-5' }: { count: number; size?: string }) {
  return (
    <div className="flex gap-1" aria-label={`${count.toFixed(1).replace('.', ',')} von 5 Sternen`}>
      {[...Array(Math.max(0, Math.round(count)))].map((_, i) => (
        <Star key={i} className={`${size} fill-yellow-400 text-yellow-400`} />
      ))}
    </div>
  )
}

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

// Monat + Jahr aus publishTime statt des statischen relativeTime-Labels,
// das nach dem Build einfriert ("vor einem Tag" stünde sonst wochenlang da).
function reviewMonth(review: GoogleReview) {
  const m = /^(\d{4})-(\d{2})/.exec(review.publishTime)
  if (!m || !MONTHS[Number(m[2]) - 1]) return review.relativeTime
  return `${MONTHS[Number(m[2]) - 1]} ${m[1]}`
}

function Avatar({ review }: { review: GoogleReview }) {
  const [failed, setFailed] = useState(false)
  const initials = review.authorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

  if (review.authorPhotoUri && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={review.authorPhotoUri}
        alt={`Profilbild von ${review.authorName}`}
        width={56}
        height={56}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-14 w-14 rounded-full object-cover"
      />
    )
  }

  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-demon-500 to-angel-500 text-lg font-bold text-white">
      {initials}
    </div>
  )
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <div className="card flex flex-col">
      <div className="mb-4 flex items-start gap-4">
        <Avatar review={review} />
        <div className="flex-1">
          {review.authorUri ? (
            <a
              href={review.authorUri}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-lg font-semibold text-white hover:text-purple-300"
            >
              {review.authorName}
            </a>
          ) : (
            <h4 className="text-lg font-semibold text-white">{review.authorName}</h4>
          )}
          <p className="text-sm text-white/50">{reviewMonth(review)}</p>
        </div>
        <GoogleLogo className="h-6 w-6 opacity-50" />
      </div>

      <div className="mb-4">
        <Stars count={review.rating} />
      </div>

      <p className="flex-1 leading-relaxed text-white/80">{review.text}</p>

      {review.reviewUri && (
        <a
          href={review.reviewUri}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-4 inline-flex items-center gap-1 text-sm text-purple-400 transition-colors hover:text-purple-300"
        >
          Auf Google ansehen
          <ExternalLink className="h-4 w-4" />
        </a>
      )}
    </div>
  )
}

type Props = {
  /** Wie viele Rezensionen maximal angezeigt werden. */
  limit?: number
  /** Überschrift über dem Block. */
  heading?: string
  /** Rahmen-Section mitzeichnen (auf der Bewertungsseite nicht nötig). */
  withSection?: boolean
  /** Zusätzlicher Button "Bewertung schreiben". */
  showWriteCta?: boolean
  /**
   * Nur diese Autoren zeigen, in der angegebenen Reihenfolge (z. B. Männer-
   * Stimmen auf der Männer-Seite). Namen, die es nicht mehr gibt, fallen
   * stillschweigend weg - die Daten kommen weiterhin nur aus dem Google-Profil.
   */
  authors?: string[]
  children?: React.ReactNode
}

export default function GoogleReviews({
  limit,
  heading = 'Was unsere Kunden sagen',
  withSection = true,
  showWriteCta = false,
  authors,
  children,
}: Props) {
  const pool = authors
    ? authors
        .map((name) => GOOGLE_REVIEWS.find((review) => review.authorName === name))
        .filter((review): review is GoogleReview => Boolean(review))
    : GOOGLE_REVIEWS
  const reviews = typeof limit === 'number' ? pool.slice(0, limit) : pool

  const content = (
    <div className="mx-auto max-w-7xl px-6">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-3">
          <GoogleLogo />
          <span className="text-2xl font-bold text-white">{googleRatingLabel}</span>
          <Stars count={GOOGLE_RATING} />
          <span className="text-white/60">({GOOGLE_REVIEW_COUNT} Bewertungen)</span>
        </div>
        {heading && <h2 className="section-heading">{heading}</h2>}
        <p className="mt-3 text-sm text-white/50">
          Bewertungen und Rezensionen stammen direkt aus unserem Google-Profil.
        </p>
      </div>

      {reviews.length > 0 ? (
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id || review.authorName} review={review} />
          ))}
        </div>
      ) : (
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="leading-relaxed text-white/70">
            Alle {GOOGLE_REVIEW_COUNT} Rezensionen lesen Sie direkt auf unserem
            Google-Profil - dort steht, was Kundinnen und Kunden ungefiltert
            über uns schreiben.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href={GOOGLE_MAPS_PLACE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex items-center gap-2"
        >
          Alle Bewertungen auf Google ansehen
          <ExternalLink className="h-5 w-5" />
        </a>
        {showWriteCta && (
          <a
            href={GOOGLE_REVIEW_WRITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Star className="h-5 w-5" />
            Bewertung schreiben
          </a>
        )}
        {children}
      </div>
    </div>
  )

  if (!withSection) {
    return content
  }

  return <section className="bg-white/5 py-16">{content}</section>
}
