import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, MapPin, MessageCircle } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { createBreadcrumbSchema } from '@/lib/schema'
import { PREIS, MIN_PREIS, eur } from '@/lib/prices'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'

// Landingpage für Suchen aus Offenbach (Vorlage W-06.12., CEO „mache all“ 06.12.):
// Keyword „haarentfernung offenbach“ hatte Quality Score 3 (Anzeigenrelevanz + Landingpage
// unter Schnitt), weil keine Seite Offenbach nennt. Wir haben KEIN Studio in Offenbach –
// die Seite sagt das offen und beschreibt den Weg ins Frankfurter Europaviertel.
// Preise ausschließlich aus prices.ts. Kein Wettbewerber wird genannt.
// Anfahrt: S1/S2 Offenbach–Frankfurt Hbf laut offenbach.de (Linienfahrpläne, gelesen 06.12.2026);
// Angaben ab Hauptbahnhof/Messe wie auf der Frankfurt-Seite. Bewusst keine Fahrzeit ab Offenbach.

const WA_TEXT = WA_TEXTE['/laser-haarentfernung-offenbach']

export const metadata: Metadata = createPageMetadata({
  pathname: '/laser-haarentfernung-offenbach',
  title: `Laser Haarentfernung Offenbach – ab ${MIN_PREIS} € im Studio Frankfurt`,
  description: `Dauerhafte Haarentfernung für Offenbach: Studio im Frankfurter Europaviertel, mit der S-Bahn erreichbar. Achseln ${PREIS.achseln} €, Intimzone ${PREIS.intimzone} €, Ganzkörper ${PREIS.ganzkoerper} €. Schmerzfrei, ohne Abo.`,
  keywords: ['laser haarentfernung offenbach', 'haarentfernung offenbach', 'dauerhafte haarentfernung offenbach', 'haare lasern offenbach'],
  openGraph: {
    title: 'Laser Haarentfernung für Offenbach | Demon (And) Angel Frankfurt',
    description: 'Dauerhafte Haarentfernung zum Festpreis pro Sitzung – Studio im Frankfurter Europaviertel, von Offenbach mit der S-Bahn erreichbar.',
  },
})

const preise = [
  { zone: 'Oberlippe', preis: eur(PREIS.oberlippe) },
  { zone: 'Achseln', preis: eur(PREIS.achseln) },
  { zone: 'Intimzone', preis: eur(PREIS.intimzone) },
  { zone: 'Achseln + Intimzone', preis: eur(PREIS.kombiAchselnIntim) },
  { zone: 'Beine komplett', preis: eur(PREIS.beineKomplett) },
  { zone: 'Männer: Rücken, Brust & Bauch', preis: eur(PREIS.kombiMaenner) },
  { zone: 'Ganzkörper (Aktion)', preis: eur(PREIS.ganzkoerper) },
]

const gruende = [
  'Festpreis pro Sitzung – ohne Abo, ohne Paketzwang',
  'Schmerzfrei dank Kühlung bis −36 °C',
  'Vier Wellenlängen für alle Hauttypen, auch dunkle und gebräunte Haut',
  'Beratung mit Probeschuss in der ersten Behandlung inklusive',
  'Täglich von 9 bis 22 Uhr geöffnet – Termine auch nach Feierabend',
  'Für Frauen und Männer',
]

const faqs = [
  {
    q: 'Haben Sie ein Studio in Offenbach?',
    a: 'Nein. Unser Studio liegt im Frankfurter Europaviertel, Europa-Allee 41–43. Aus Offenbach erreichen Sie uns mit der S-Bahn oder mit dem Auto.',
  },
  {
    q: 'Wie komme ich von Offenbach zu Ihnen?',
    a: 'Mit der S-Bahn (S1 oder S2) von Offenbach zum Frankfurter Hauptbahnhof. Von dort sind es 10 Minuten mit der S-Bahn; die Station Frankfurt Messe liegt 5 Minuten zu Fuß vom Studio. Mit dem Auto parken Sie im Parkhaus Skyline Plaza direkt nebenan.',
  },
  {
    q: 'Was kostet die Laser Haarentfernung?',
    a: `Ab ${MIN_PREIS} € pro Sitzung (Oberlippe). Achseln ${PREIS.achseln} €, Intimzone ${PREIS.intimzone} €, Beine komplett ${PREIS.beineKomplett} €, Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} € im Aktionsangebot. Alle Preise pro Behandlung, inklusive Mehrwertsteuer.`,
  },
  {
    q: 'Wie viele Sitzungen brauche ich?',
    a: '4 bis 6 Sitzungen im Abstand von 4 bis 8 Wochen. Die genaue Zahl hängt von Haar- und Hauttyp ab und wird in der Beratung besprochen.',
  },
  {
    q: 'Lohnt sich der Weg für eine kleine Zone?',
    a: 'Eine Oberlippe oder die Achseln sind in 10 bis 15 Minuten behandelt. Der Termin passt auf den Weg zur Arbeit, zum Einkaufen im Skyline Plaza oder auf den Abend – wir haben bis 22 Uhr geöffnet.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Startseite', path: '/' },
  { name: 'Laser Haarentfernung Offenbach', path: '/laser-haarentfernung-offenbach' },
])

export default function OffenbachPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <MarketingHero
        eyebrow="Für Offenbach – Studio in Frankfurt"
        title="Laser Haarentfernung für Offenbach"
        description={`Dauerhaft glatte Haut zum Festpreis ab ${MIN_PREIS} € pro Sitzung. Unser Studio liegt im Frankfurter Europaviertel – von Offenbach mit der S-Bahn oder dem Auto erreichbar.`}
        highlights={['Festpreis pro Sitzung, ohne Abo', 'Schmerzfrei dank Kühlung', 'Täglich 9–22 Uhr']}
        primaryAction={{ label: 'Termin per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[
          { label: 'Alle Preise', href: '/preise' },
          { label: 'Frauen', href: '/laser-haarentfernung-frauen' },
          { label: 'Männer', href: '/laser-haarentfernung-maenner' },
        ]}
      />

      {/* Warum der Weg sich lohnt */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Dauerhafte Haarentfernung für Offenbach</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Feste Preise, schmerzfreie Behandlung, Termine bis 22 Uhr – das bekommen Sie bei uns.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {gruende.map((grund) => (
              <div key={grund} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/80">{grund}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preise */}
      <section className="py-16 bg-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="section-heading">Preise pro Sitzung</h2>
            <p className="text-white/60">Sie zahlen pro Behandlung. Kein Vertrag, kein Abo.</p>
          </div>
          <div className="card">
            <ul className="divide-y divide-white/10">
              {preise.map((zeile) => (
                <li key={zeile.zone} className="flex items-center justify-between gap-4 py-3">
                  <span className="text-white/80">{zeile.zone}</span>
                  <span className="font-semibold text-white whitespace-nowrap">{zeile.preis}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a href={waHref(WA_TEXT)} className="btn-primary inline-flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Termin per WhatsApp
              </a>
              <Link href="/preise" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                Alle Zonen und Preise
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Anfahrt */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="section-heading">So kommen Sie von Offenbach zu uns</h2>
          </div>
          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="flex items-start gap-3 mb-6">
              <MapPin className="h-6 w-6 text-purple-400 flex-shrink-0 mt-0.5" />
              <p className="text-white/80">
                <strong className="text-white">Demon (and) Angel</strong>, Europa-Allee 41–43, 60327 Frankfurt am Main –
                im Europaviertel, direkt neben dem Skyline Plaza.
              </p>
            </div>
            <ul className="space-y-3 text-white/80">
              <li>
                <strong className="text-white">S-Bahn:</strong> Mit der S1 oder S2 von Offenbach zum Frankfurter Hauptbahnhof.
                Von dort 10 Minuten mit der S-Bahn; die Station Frankfurt Messe liegt 5 Minuten zu Fuß vom Studio.
              </li>
              <li>
                <strong className="text-white">Auto:</strong> Parken im Parkhaus Skyline Plaza direkt nebenan.
              </li>
              <li>
                <strong className="text-white">Öffnungszeiten:</strong> Täglich von 9 bis 22 Uhr.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Häufige Fragen aus Offenbach</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="card group">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-lg font-medium text-white pr-4">{faq.q}</span>
                </summary>
                <p className="mt-4 text-white/70 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Dauerhaft glatte Haut – der Termin ist eine WhatsApp entfernt"
        description="Schreiben Sie uns Ihre Wunschzone und Wunschzeit. Sie bekommen einen Terminvorschlag, ohne vorher etwas zu buchen oder zu bezahlen."
        primaryAction={{ label: 'Termin per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Alle Preise ansehen', href: '/preise' }]}
      />
    </>
  )
}
