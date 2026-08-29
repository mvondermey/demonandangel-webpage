import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { createBreadcrumbSchema } from '@/lib/schema'
import { PREIS, MIN_PREIS } from '@/lib/prices'

// Diese Seite beantwortet die Kostenfrage ("Was kostet das insgesamt?").
// Die kanonische Preisliste bleibt /preise — hier wird bewusst nicht die
// vollstaendige Liste wiederholt, sondern die Rechnung dahinter erklaert.

const SITZUNGEN_MIN = 4
const SITZUNGEN_MAX = 6

export const metadata: Metadata = createPageMetadata({
  pathname: '/laser-haarentfernung-frankfurt-preise',
  title: `Was kostet Laser Haarentfernung in Frankfurt? Preise ab ${MIN_PREIS} €`,
  description: `Was kostet Laser Haarentfernung in Frankfurt wirklich? Einzelsitzung ab ${MIN_PREIS} €, Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} €. Mit Rechenbeispiel für die komplette Behandlungsserie — keine versteckten Kosten.`,
  keywords: [
    'laser haarentfernung frankfurt preise',
    'laser haarentfernung kosten',
    'haarentfernung kosten frankfurt',
    'ganzkörper laser haarentfernung kosten',
    'haarentfernung laser kosten pro sitzung',
    'dauerhafte haarentfernung kosten',
  ],
})

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Startseite', path: '/' },
  { name: 'Preise', path: '/preise' },
  { name: 'Kosten Laser Haarentfernung Frankfurt', path: '/laser-haarentfernung-frankfurt-preise' },
])

/** 1194 -> "1.194" — deutsche Tausendertrennung. */
const eurZahl = (betrag: number): string => betrag.toLocaleString('de-DE')

type SerienZeile = { zone: string; proSitzung: number }

const serie: SerienZeile[] = [
  { zone: 'Oberlippe', proSitzung: PREIS.oberlippe },
  { zone: 'Achseln', proSitzung: PREIS.achseln },
  { zone: 'Bikini', proSitzung: PREIS.bikini },
  { zone: 'Unterschenkel', proSitzung: PREIS.unterschenkel },
  { zone: 'Ganzkörper (Aktion)', proSitzung: PREIS.ganzkoerper },
]

const preisfaktoren = [
  {
    titel: 'Größe der Zone',
    text: 'Eine Oberlippe ist in wenigen Minuten behandelt, ein kompletter Unterschenkel dauert ein Vielfaches. Der Preis folgt der Behandlungsdauer, nicht einem Pauschaltarif.',
  },
  {
    titel: 'Anzahl der Sitzungen',
    text: `Haare wachsen in Zyklen. Erwischt wird nur, was gerade aktiv wächst — deshalb sind in der Regel ${SITZUNGEN_MIN}–${SITZUNGEN_MAX} Behandlungen im Abstand von 4–8 Wochen nötig. Die Serie ist der eigentliche Kostenfaktor, nicht die einzelne Sitzung.`,
  },
  {
    titel: 'Haar- und Hauttyp',
    text: 'Dunkles, kräftiges Haar spricht schneller an als helles oder feines. Das verschiebt nicht den Sitzungspreis, aber die Anzahl der Sitzungen — und damit Ihre Gesamtkosten.',
  },
  {
    titel: 'Kombination von Zonen',
    text: 'Wer mehrere Zonen zusammen behandeln lässt, zahlt nicht automatisch die Summe der Einzelpreise. Was in Ihrem Fall sinnvoll ist, rechnen wir im Beratungsgespräch offen durch.',
  },
]

const faqs = [
  {
    q: 'Was kostet Laser Haarentfernung in Frankfurt pro Sitzung?',
    a: `Bei uns beginnen die Einzelsitzungen bei ${MIN_PREIS} € (Oberlippe). Achseln kosten ${PREIS.achseln} €, Bikini ${PREIS.bikini} €, ein Unterschenkel ${PREIS.unterschenkel} €. Der Ganzkörper liegt aktuell im Aktionsangebot bei ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} € pro Behandlung. Alle Preise verstehen sich inklusive Mehrwertsteuer.`,
  },
  {
    q: 'Was kostet die komplette Behandlung, also alle Sitzungen zusammen?',
    a: `Rechnen Sie mit ${SITZUNGEN_MIN} bis ${SITZUNGEN_MAX} Sitzungen. Für die Achseln sind das ${eurZahl(PREIS.achseln * SITZUNGEN_MIN)} € bis ${eurZahl(PREIS.achseln * SITZUNGEN_MAX)} €, für den Ganzkörper zum Aktionspreis ${eurZahl(PREIS.ganzkoerper * SITZUNGEN_MIN)} € bis ${eurZahl(PREIS.ganzkoerper * SITZUNGEN_MAX)} €. Wir nennen diese Zahl bewusst offen: Laser-Haarentfernung ist eine Serie, und wer nur den Sitzungspreis vergleicht, vergleicht die falsche Zahl.`,
  },
  {
    q: 'Kostet die Erstberatung etwas?',
    a: 'Die Beratung vor Ihrer ersten Behandlung ist kostenlos und im Behandlungspreis enthalten. Ein reiner Beratungstermin ohne anschließende Behandlung kostet 25 € — dieser Betrag wird bei der ersten Behandlung vollständig angerechnet.',
  },
  {
    q: 'Gibt es versteckte Zusatzkosten?',
    a: 'Nein. Hauttyp-Analyse, Behandlungsplan und die Pflege direkt nach der Sitzung sind im Preis enthalten. Es gibt keine Aufnahmegebühr, keine Mitgliedschaft und keine Vertragsbindung.',
  },
  {
    q: 'Wie kann ich bezahlen?',
    a: 'Barzahlung, EC-Karte und alle gängigen Kreditkarten. Sie zahlen pro Behandlung — Sie müssen keine Serie im Voraus kaufen.',
  },
  {
    q: 'Lohnt sich die Investition in eine komplette Serie?',
    a: `Die ehrliche Antwort: Die Laser-Serie ist eine einmalige Investition mit einem absehbaren Ende, danach fallen allenfalls einzelne Auffrischungen an. Ob das in Ihrem Fall aufgeht, sagen wir Ihnen im Beratungsgespräch — auch dann, wenn ${SITZUNGEN_MAX} Sitzungen bei Ihnen voraussichtlich nicht reichen würden.`,
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
}

const whatsappHref =
  'https://wa.me/4915238228127?text=' +
  encodeURIComponent('Hallo, ich habe eine Frage zu den Preisen. Zone: … Wunschtermin: …')

export default function PreiseSeite() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <MarketingHero
        eyebrow="Kosten transparent gerechnet"
        title="Was kostet Laser Haarentfernung in Frankfurt?"
        description={`Die kurze Antwort: Eine Einzelsitzung beginnt bei ${MIN_PREIS} €, der Ganzkörper liegt im Aktionsangebot bei ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} €. Entscheidend ist aber nicht der Sitzungspreis, sondern die komplette Serie — und die rechnen wir Ihnen hier offen vor.`}
        highlights={[
          `Einzelsitzung ab ${MIN_PREIS} €`,
          `Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} €`,
          'Erstberatung inklusive',
        ]}
        primaryAction={{ label: 'Preis für meine Zone erfragen', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Zur vollständigen Preisliste', href: '/preise' }}
      />

      {/* Die kurze Antwort */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Die kurze Antwort</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Drei Zahlen, mehr brauchen Sie für eine erste Einordnung nicht.
            </p>
          </div>

          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">ab {MIN_PREIS} €</div>
                <p className="text-white/70">
                  pro Sitzung für kleine Zonen wie Oberlippe oder Kinn
                </p>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">{PREIS.ganzkoerper} €</div>
                <p className="text-white/70">
                  Ganzkörper pro Behandlung im Aktionsangebot
                  <span className="block text-white/40 line-through">
                    sonst {PREIS.ganzkoerperAlt} €
                  </span>
                </p>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">
                  {SITZUNGEN_MIN}–{SITZUNGEN_MAX}
                </div>
                <p className="text-white/70">
                  Sitzungen im Abstand von 4–8 Wochen für ein dauerhaftes Ergebnis
                </p>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 text-white/70">
              <p>
                Alle Preise verstehen sich pro Behandlung und inklusive Mehrwertsteuer. Es gibt
                keine Aufnahmegebühr, keine Mitgliedschaft und keine Vertragsbindung — Sie zahlen
                Sitzung für Sitzung.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Was die komplette Serie kostet */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Was eine komplette Serie kostet</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Der Sitzungspreis allein sagt wenig. Entscheidend ist, was am Ende der Serie steht —
              hier steht diese Zahl.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="bg-white/5">
                  <th className="text-left py-4 px-6 text-white/80 font-semibold">Zone</th>
                  <th className="text-right py-4 px-6 text-white/80 font-semibold">pro Sitzung</th>
                  <th className="text-right py-4 px-6 text-white/80 font-semibold">
                    {SITZUNGEN_MIN} Sitzungen
                  </th>
                  <th className="text-right py-4 px-6 text-white/80 font-semibold">
                    {SITZUNGEN_MAX} Sitzungen
                  </th>
                </tr>
              </thead>
              <tbody>
                {serie.map((zeile, index) => (
                  <tr key={zeile.zone} className={index % 2 === 0 ? 'bg-white/[0.02]' : ''}>
                    <td className="py-4 px-6 text-white">{zeile.zone}</td>
                    <td className="py-4 px-6 text-right text-purple-400 font-bold">
                      {zeile.proSitzung} €
                    </td>
                    <td className="py-4 px-6 text-right text-white/80">
                      {eurZahl(zeile.proSitzung * SITZUNGEN_MIN)} €
                    </td>
                    <td className="py-4 px-6 text-right text-white/80">
                      {eurZahl(zeile.proSitzung * SITZUNGEN_MAX)} €
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-white/60 mt-6">
            Rechenbeispiel auf Basis unserer Einzelpreise. Wie viele Sitzungen Sie tatsächlich
            brauchen, hängt von Haar- und Hauttyp ab — deshalb steht hier eine Spanne und keine
            Festsumme. Eine ehrliche Einschätzung für Ihren Fall bekommen Sie in der kostenlosen
            Erstberatung, bevor Sie sich entscheiden.
          </p>
        </div>
      </section>

      {/* Preise nach Körperzonen */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Die häufigsten Zonen im Überblick</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Ein Auszug. Die vollständige Liste aller Zonen finden Sie auf der{' '}
              <Link href="/preise" className="text-purple-400 underline underline-offset-4">
                Preisseite
              </Link>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">Häufig gefragt von Frauen</h3>
              <div className="space-y-3 text-white/80">
                {([
                  ['Oberlippe', PREIS.oberlippe],
                  ['Kinn', PREIS.kinnOderKiefer],
                  ['Achseln', PREIS.achseln],
                  ['Bikini', PREIS.bikini],
                  ['Beine (Ober-/Unterschenkel)', PREIS.unterschenkel],
                ] as const).map(([zone, preis]) => (
                  <div key={zone} className="flex justify-between">
                    <span>{zone}</span>
                    <span className="text-purple-400 font-bold">{preis} €</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">Häufig gefragt von Männern</h3>
              <div className="space-y-3 text-white/80">
                {([
                  ['Hals', PREIS.hals],
                  ['Schultern', PREIS.schultern],
                  ['Brust', PREIS.brust],
                  ['Rücken (oben/unten)', PREIS.obererRuecken],
                  ['Bauch', PREIS.bauch],
                ] as const).map(([zone, preis]) => (
                  <div key={zone} className="flex justify-between">
                    <span>{zone}</span>
                    <span className="text-purple-400 font-bold">{preis} €</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wovon der Preis abhängt */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Wovon der Preis abhängt</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Warum zwei Menschen mit derselben Zone unterschiedlich viel bezahlen können.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {preisfaktoren.map((faktor) => (
              <div key={faktor.titel} className="card">
                <h3 className="text-lg font-bold text-white mb-2">{faktor.titel}</h3>
                <p className="text-white/70">{faktor.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Im Preis enthalten */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Im Preis enthalten</h2>
          </div>

          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="grid md:grid-cols-2 gap-6 text-white/80">
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Vor der Behandlung</h3>
                <ul className="space-y-2">
                  {[
                    'Kostenlose Erstberatung',
                    'Hauttyp-Analyse',
                    'Individueller Behandlungsplan',
                  ].map((punkt) => (
                    <li key={punkt} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{punkt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Nach der Behandlung</h3>
                <ul className="space-y-2">
                  {[
                    'Kühlende Pflege direkt im Anschluss',
                    'Verhaltenshinweise für die Tage danach',
                    'Nachbesprechung vor dem nächsten Termin',
                  ].map((punkt) => (
                    <li key={punkt} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{punkt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 text-white/60">
              <p>
                Behandelt wird ausschließlich von NiSV-zertifiziertem Fachpersonal, mit
                3-Wellenlängen-Diodenlaser. Vor Ihrer ersten Behandlung erhalten Sie die
                gesetzlich vorgeschriebene Aufklärung.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Häufige Fragen zu den Kosten</h2>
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
        title="Sagen Sie uns Ihre Zone — wir nennen Ihnen den Preis"
        description="Eine Nachricht genügt. Sie bekommen den Preis für Ihre Zone, eine realistische Einschätzung zur Sitzungszahl und einen Terminvorschlag — ohne dass Sie vorher etwas buchen müssen."
        primaryAction={{ label: 'Preis per WhatsApp erfragen', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Vollständige Preisliste', href: '/preise' }}
      />
    </>
  )
}
