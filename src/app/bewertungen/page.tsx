import type { Metadata } from 'next'
import { Star } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { createAggregateRatingSchema, createBreadcrumbSchema } from '@/lib/schema'
import GoogleReviews from '@/components/GoogleReviews'
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEW_WRITE_URL } from '@/lib/reviews'
import { waHref, TEL_HREF } from '@/lib/kontakt'

const WA_TEXT = 'Hallo! Ich interessiere mich für eine Beratung und gegebenenfalls eine Behandlung. Die Bewertungen haben mich überzeugt.'

export const metadata: Metadata = createPageMetadata({
  pathname: '/bewertungen',
  title: 'Kundenbewertungen - Laser Haarentfernung Frankfurt',
  description: 'Lesen Sie echte Kundenbewertungen zur Laser Haarentfernung bei Demon (And) Angel in Frankfurt. 5-Sterne Bewertungen von zufriedenen Kunden.',
  keywords: ['bewertungen laser haarentfernung', 'erfahrungen haarentfernung frankfurt', 'kundenmeinungen laser', 'rezensionen demon angel'],
  openGraph: {
    title: 'Kundenbewertungen | Demon (And) Angel Frankfurt',
    description: 'Echte Kundenbewertungen zur dauerhaften Laser Haarentfernung.',
  },
})

const averageRating = GOOGLE_RATING
const totalReviews = GOOGLE_REVIEW_COUNT
const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Startseite', path: '/' },
  { name: 'Bewertungen', path: '/bewertungen' },
])
const aggregateRatingSchema = createAggregateRatingSchema({
  path: '/bewertungen',
  description: 'Echte Kundenbewertungen zur Laser Haarentfernung bei Demon (And) Angel in Frankfurt.',
  ratingValue: averageRating,
  reviewCount: totalReviews,
})

export default function BewertungenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }}
      />
      <MarketingHero
        eyebrow="Vertrauen durch echte Stimmen"
        title="Kundenbewertungen aus Frankfurt"
        description="Lesen Sie, wie Kundinnen und Kunden unsere Beratung, Diskretion, Ergebnisse und Studioatmosphaere erlebt haben."
        highlights={[`${averageRating.toFixed(1)} Sterne`, `${totalReviews} Google Bewertungen`, 'Echte Erfahrungsberichte']}
        primaryAction={{ label: 'Termin per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Preise ansehen', href: '/preise' }]}
        align="center"
      />

      {/* Rezensionen aus dem Google-Profil (siehe src/lib/reviews.ts) */}
      <section className="py-16">
        <GoogleReviews
          withSection={false}
          heading=""
        />
      </section>

      {/* Write Review CTA */}
      <section className="py-16 bg-white/5">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="cta-heading">
            Zufrieden mit unserer Behandlung?
          </h2>
          <p className="mb-8 text-white/70">
            Wir freuen uns über Ihre Bewertung auf Google! Ihre Meinung hilft anderen Kunden bei ihrer Entscheidung.
          </p>
          <a
            href={GOOGLE_REVIEW_WRITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Star className="h-5 w-5" />
            Bewertung schreiben
          </a>
        </div>
      </section>

      <PageCTA
        title="Werden Sie unser naechster zufriedener Kunde"
        description="Vereinbaren Sie jetzt Ihre kostenlose Erstberatung und pruefen Sie in Ruhe, welche Behandlung fuer Sie sinnvoll ist."
        primaryAction={{ label: 'Termin per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Preise ansehen', href: '/preise' }]}
      />
    </>
  )
}
