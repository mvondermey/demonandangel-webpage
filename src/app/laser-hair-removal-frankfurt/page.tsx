import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Shield, Star, Clock, MapPin } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { createBreadcrumbSchema } from '@/lib/schema'
import { waHref, TEL_HREF, TELEFON_ANZEIGE, WA_TEXTE, WA_VERTRAUEN_EN } from '@/lib/kontakt'
import { PREIS, MIN_PREIS } from '@/lib/prices'
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/reviews'

/**
 * Englische Testseite (Backlog 27.08.2026).
 *
 * Warum es sie gibt: Drei der 23 Suchbegriffe, über die Nutzer unser
 * Google-Profil finden, sind englisch ("hair removal frankfurt", "hair removal
 * close to me", "laser hair removal") — und die Search-Kampagne läuft mit
 * Sprache EN;DE. Bis heute landeten diese Nutzer auf rein deutschen Seiten.
 * Das ist bewusst EINE Seite und keine Übersetzung der Website: die
 * Datenbasis ist dünn (je < 15 Aufrufe in 6 Monaten). Erfolg messbar über
 * dieselbe Begriffsliste im GBP-Leistungsbericht und über den eigenen
 * WhatsApp-Vorbefüllsatz der Seite.
 *
 * Alle Zahlen kommen aus den zentralen Quellen (prices.ts, reviews.ts,
 * kontakt.ts) — hier steht nichts hart kodiert, was woanders gepflegt wird.
 * Header und Footer bleiben deutsch; das ist für einen Test in Ordnung und
 * steht so im Backlog.
 */

const PATH = '/laser-hair-removal-frankfurt'
const WA_TEXT = WA_TEXTE[PATH]
const whatsappHref = waHref(WA_TEXT)
const BERATUNG_NUR = 25 // Nur-Beratung in Euro, wie auf /preise

export const metadata: Metadata = createPageMetadata({
  pathname: PATH,
  title: `Laser Hair Removal Frankfurt | From ${MIN_PREIS} € | English-speaking studio`,
  description: `Permanent laser hair removal in Frankfurt's Europaviertel. 4-wavelength diode laser for all skin types, NiSV-certified, open daily 9 am – 10 pm. Single zones from ${MIN_PREIS} €, full body ${PREIS.ganzkoerper} €. Book via WhatsApp – we reply in English.`,
  keywords: ['laser hair removal frankfurt', 'hair removal frankfurt', 'permanent hair removal frankfurt', 'laser hair removal near me', 'laser hair removal frankfurt english', 'diode laser frankfurt'],
  locale: 'en_GB',
  languages: { de: '/dauerhafte-haarentfernung-frankfurt', en: PATH },
  openGraph: {
    title: 'Laser Hair Removal Frankfurt | Demon (And) Angel',
    description: `All skin types, NiSV-certified, open daily until 10 pm. From ${MIN_PREIS} € per zone. We reply in English.`,
  },
})

const priceHighlights = [
  { zone: 'Upper lip', price: PREIS.oberlippe },
  { zone: 'Chin or jawline', price: PREIS.kinnOderKiefer },
  { zone: 'Underarms', price: PREIS.achseln },
  { zone: 'Bikini line', price: PREIS.bikini },
  { zone: 'Intimate area', price: PREIS.intimzone },
  { zone: 'Lower legs', price: PREIS.unterschenkel },
  { zone: 'Back (upper or lower)', price: PREIS.obererRuecken },
  { zone: 'Full face (special offer)', price: PREIS.gesichtKomplett },
]

const faqs = [
  {
    q: 'Do you speak English?',
    a: 'Yes. Consultation, treatment and every WhatsApp message work in English. Just write to us in English and we reply in English.',
  },
  {
    q: 'How many sessions will I need?',
    a: 'Most body areas need 4 to 6 sessions, spaced 4 to 8 weeks apart. Hair grows in cycles and the laser only reaches hair in its growth phase, which is why one session is never enough. We give you an honest estimate for your zone before you book.',
  },
  {
    q: 'Does it work on dark skin or light hair?',
    a: 'Our diode laser emits four wavelengths – 755, 808, 940 and 1064 nm – and we choose the one that fits your skin type and hair. Dark skin is treated with 1064 nm. Very light, grey or red hair contains little pigment; there we test a small patch first and tell you honestly what to expect.',
  },
  {
    q: 'Does it hurt?',
    a: 'Most clients describe a warm snap, not pain. The handpiece cools the skin during treatment. Sensitive zones such as the upper lip or bikini line feel more than legs or arms.',
  },
  {
    q: 'Can I come with a fresh tan?',
    a: 'No. Freshly tanned skin raises the risk of burns and pigment marks. Please avoid sunbathing, tanning beds and self-tanner for at least 2 weeks before and after each session. If your skin is still visibly tanned, we wait until the tan has faded. Not sure? Send us a photo on WhatsApp and we will tell you.',
  },
  {
    q: 'Is the consultation free?',
    a: `Yes – the consultation is included in your first treatment. If you only want a consultation without treatment, we charge ${BERATUNG_NUR} € and credit it in full against your first session.`,
  },
  {
    q: 'How do I book?',
    a: 'Send us a WhatsApp message – that is our booking channel. Before your first session we go through a short safety briefing with you (required by German NiSV law), then we agree on a time. We are open every day from 9 am to 10 pm.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'en',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Laser Hair Removal Frankfurt (English)', path: PATH },
])

export default function LaserHairRemovalFrankfurtPage() {
  return (
    <div lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <MarketingHero
        eyebrow="English-speaking studio in Frankfurt's Europaviertel"
        title="Laser Hair Removal in Frankfurt"
        description={`Permanent hair removal with a 4-wavelength diode laser – for all skin types, run by a NiSV-certified team. Single zones from ${MIN_PREIS} €, full body ${PREIS.ganzkoerper} € instead of ${PREIS.ganzkoerperAlt} €. Open every day until 10 pm. Write to us in English.`}
        highlights={['We reply in English', 'All skin types – 755 / 808 / 940 / 1064 nm', 'Open daily 9 am – 10 pm', `${GOOGLE_RATING.toFixed(1)} ★ on Google (${GOOGLE_REVIEW_COUNT} reviews)`]}
        primaryAction={{ label: 'Book via WhatsApp', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Call us', href: TEL_HREF, kind: 'phone' }}
        trustLine={WA_VERTRAUEN_EN}
      />

      {/* Why us */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Why English speakers pick us</h2>
            <p className="text-white/60 max-w-3xl mx-auto text-lg">
              Europa-Allee is one of Frankfurt&apos;s most international neighbourhoods. If you would rather sort out sessions, price and skin type in English, this page has everything you need – and so does our WhatsApp.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card">
              <Shield className="h-10 w-10 text-angel-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">NiSV-certified</h3>
              <p className="text-white/70">
                German law (NiSV) requires certified training for laser treatments. We hold it – and we do the mandatory safety briefing with you before your first session.
              </p>
            </div>
            <div className="card">
              <CheckCircle className="h-10 w-10 text-demon-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">One laser, four wavelengths</h3>
              <p className="text-white/70">
                755 nm for light skin and fine hair, 808 nm as the all-rounder, 940 nm as an extra step between 808 and 1064 nm, 1064 nm for dark skin. AI skin detection recognises your skin and hair type and adjusts the laser settings in real time. We pick the wavelength for you – no extra charge.
              </p>
            </div>
            <div className="card">
              <Clock className="h-10 w-10 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Open until 10 pm, every day</h3>
              <p className="text-white/70">
                After work, at the weekend, on public holidays – you pick the time. Small zones take 10–15 minutes, legs or back 30–60 minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Prices per session</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              All prices include VAT. No packages you have to buy upfront – you pay per session.
            </p>
          </div>
          <div className="card mb-6 bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Full body – special offer</h3>
                <p className="text-white/70">Everything in one appointment. Which zones are included is discussed in your consultation.</p>
              </div>
              <div className="text-right">
                <span className="text-white/40 line-through text-xl mr-3">{PREIS.ganzkoerperAlt} €</span>
                <span className="text-4xl font-bold gradient-text">{PREIS.ganzkoerper} €</span>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {priceHighlights.map((p) => (
              <div key={p.zone} className="card flex items-center justify-between py-4">
                <span className="text-white/80">{p.zone}</span>
                <span className="text-xl font-bold text-white">{p.price} €</span>
              </div>
            ))}
          </div>
          <p className="text-center text-white/60 mt-8">
            Full price list with every zone (German):{' '}
            <Link href="/preise" className="page-support-link">
              /preise
            </Link>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">How booking works</h2>
          </div>
          <div className="space-y-4">
            {[
              { n: '1', t: 'Send a WhatsApp message', d: 'Tell us the zone you have in mind and, if you like, your skin type. English is fine.' },
              { n: '2', t: 'Short safety briefing', d: 'Before your first session we go through the NiSV briefing with you – a few questions about your skin, medication and sun exposure. It protects you and it is required by law.' },
              { n: '3', t: 'Your appointment', d: 'Consultation and first treatment in one visit. Shave the zone 1–2 days before (no waxing or epilating) and come without a fresh tan.' },
              { n: '4', t: 'Repeat every 4–8 weeks', d: 'Most zones are done after 4 to 6 sessions. You decide after every session whether to continue – nothing is prepaid.' },
            ].map((s) => (
              <div key={s.n} className="card flex items-start gap-5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-demon-500 to-angel-500 text-lg font-bold text-white">
                  {s.n}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{s.t}</h3>
                  <p className="text-white/70">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews + location */}
      <section className="py-16 bg-white/5">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-6">
          <div className="card">
            <Star className="h-10 w-10 text-yellow-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">
              {GOOGLE_RATING.toFixed(1)} stars from {GOOGLE_REVIEW_COUNT} Google reviews
            </h3>
            <p className="text-white/70 mb-4">
              Every review is public on Google Maps and written by clients who were treated here.
            </p>
            <Link href="/bewertungen" className="page-support-link">
              Read the reviews
            </Link>
          </div>
          <div className="card">
            <MapPin className="h-10 w-10 text-angel-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Europa-Allee 41-43, Frankfurt</h3>
            <p className="text-white/70 mb-2">
              In the Europaviertel, right next to Skyline Plaza (car park there), a short walk from the trade fair. Open daily 9 am – 10 pm.
            </p>
            <p className="text-white/70">
              Phone / WhatsApp: <a href={TEL_HREF} className="text-white font-semibold">{TELEFON_ANZEIGE}</a>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Questions we hear most often</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="card">
                <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-white/70">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Ready when you are – in English."
        description="Send us a short WhatsApp message with the zone you are thinking about. You get an honest answer on sessions, price and whether your skin is ready right now – and a time that suits you, seven days a week."
        primaryAction={{ label: 'Message us on WhatsApp', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Call us', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Deutsche Version', href: '/dauerhafte-haarentfernung-frankfurt' }]}
        trustLine={WA_VERTRAUEN_EN}
      />
    </div>
  )
}
