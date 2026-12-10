import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Clock, Euro, MessageCircle, Shield, Sparkles, Star, Zap, ArrowRight } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import GoogleReviews from '@/components/GoogleReviews'
import { createPageMetadata } from '@/lib/seo'
import { createBreadcrumbSchema } from '@/lib/schema'
import { PREIS, MIN_PREIS, eur } from '@/lib/prices'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/reviews'

// Landingpage für das Suchwort „laser haarentfernung frankfurt" (Vorlage Ä-02.11., CEO-Ja 02.11.):
// Ziel-URL der Kampagne `Search - Laser Haarentfernung` und organische Seite für denselben Begriff.
// Erster Bildschirm = unsere belegten Vorteile gegenüber den Frankfurter Wettbewerbern
// (Quelle: playbook/demonandangel/WETTBEWERB.md, Websites der Anbieter, Stand 29.10.2026).
// Kein Wettbewerber wird namentlich genannt. Preise kommen ausschließlich aus prices.ts.

const WA_TEXT = WA_TEXTE['/laser-haarentfernung-frankfurt']
// Bewertungszahl nie hart codieren (reviews.ts) – eine Quelle für alle Seiten
const STERNE = `${GOOGLE_RATING.toFixed(1).replace('.', ',')} Sterne bei Google`
const whatsappHref = waHref(WA_TEXT)

// Vergleichswerte anderer Frankfurter Anbieter (Websites, gelesen 06.–29.10. und 24./25.11.2026; Quellen:
// playbook/demonandangel/WETTBEWERB.md + WETTBEWERB_ANALYSE_29_10.md, Zweit-Review 25.11.).
// Ganzkörper: 149 € = SG Laserzentrum Paket 1 (ohne Rumpf; Paket 2 Kopf bis Fuß 199 €), 884 € = Era Esthetic Herren.
// Männer: 178 € = SG Laserzentrum Rücken 89 + Brust&Bauch 89; 547 € = Lunéa Einzelzonen 189 + 219 + 139.
// Pakete anderer Anbieter mit diesen Zonen liegen dazwischen (SG 179, Luminé 200, Haarfreiheit 279, Lunéa 309, Era 399).
// Ohne zeitlich befristete Rabatte.
// Zweit-Review 02.11.: Spannen nur mit Fußtext (Ganzkörper-Definition, Rabatte ausgeklammert).
// Wer hier ändert, muss das Datum im Fußtext mitziehen.
const VERGLEICH_STAND = '29.10.2026, Preise ergänzt 25.11.2026'
const vergleich = [
  {
    punkt: 'Ganzkörper pro Behandlung',
    wir: `${eur(PREIS.ganzkoerper)} (Aktion, statt ${eur(PREIS.ganzkoerperAlt)})`,
    andere: '149 € bis 884 €, je nach Umfang',
  },
  {
    punkt: 'Männer: Rücken, Brust & Bauch',
    wir: `${eur(PREIS.kombiMaenner)} Festpreis für alle vier Zonen in einem Termin`,
    andere: 'Zonen einzeln oder als Paket: 178 € bis 547 €',
  },
  {
    punkt: 'Öffnungszeiten',
    wir: 'Täglich 9–22 Uhr, auch sonntags',
    andere: 'Die meisten geprüften Anbieter: sonntags geschlossen',
  },
  {
    punkt: 'Bezahlung',
    wir: 'Pro Sitzung, ohne Paket, ohne Abo',
    andere: 'Häufig Pakete, Abos oder Vorauszahlung',
  },
]

const vorteile = [
  {
    icon: Euro,
    titel: `Festpreise ab ${MIN_PREIS} €`,
    text: `Jede Zone hat einen festen Preis pro Sitzung. Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} €. Kein Paketzwang, kein Abo.`,
  },
  {
    icon: Clock,
    titel: 'Täglich 9–22 Uhr',
    text: 'Auch nach Feierabend, am Samstag und am Sonntag. Sie richten sich nicht nach uns – wir uns nach Ihnen.',
  },
  {
    icon: Zap,
    titel: '4 Wellenlängen, alle Hauttypen',
    text: '755, 808, 940 und 1064 nm in einem Gerät. Damit behandeln wir helle und dunkle Haut.',
  },
  {
    icon: Sparkles,
    titel: 'Schmerzfrei dank Kühlung',
    text: 'Kontaktkühlung bis −36 °C. Sie spüren Wärme, keinen Schmerz. Beim Probeschuss in der Beratung merken Sie es selbst.',
  },
  {
    icon: Shield,
    // CEO 02.11.: „ja immer dieselbe Fachkraft“ – Gegenstück zu „23 Mitarbeiter“ der Laserzentren
    titel: 'Immer dieselbe Fachkraft',
    text: 'Sie werden bei jedem Termin von derselben NiSV-zertifizierten Fachkraft behandelt – kein wechselndes Personal, kein Erklären von vorn. Aufklärung vor der ersten Sitzung inklusive.',
  },
  {
    icon: Star,
    titel: STERNE,
    text: 'Jede Bewertung ist echt und öffentlich nachlesbar. Wir nehmen uns Zeit – auch für Ihre Fragen vor dem ersten Termin.',
  },
]

const zonen = [
  ['Oberlippe', PREIS.oberlippe],
  ['Achseln', PREIS.achseln],
  ['Bikini', PREIS.bikini],
  ['Intimzone', PREIS.intimzone],
  ['Unterschenkel', PREIS.unterschenkel],
  ['Beine komplett', PREIS.beineKomplett],
  ['Rücken, Brust & Bauch (Männer-Kombi)', PREIS.kombiMaenner],
  ['Ganzkörper (Aktion)', PREIS.ganzkoerper],
] as const

const ablauf = [
  {
    schritt: '1',
    titel: 'Nachricht per WhatsApp',
    text: 'Sie schreiben uns Ihre Zone und Ihren Wunschtermin. Sie bekommen den Preis und einen Terminvorschlag – ohne Vorkasse.',
  },
  {
    schritt: '2',
    titel: 'Beratung mit Probeschuss',
    text: 'Hautanalyse, Aufklärung und ein Probeschuss an Ihrer Wunschzone. Bei Behandlung inklusive; ein reiner Beratungstermin kostet 25 € und wird auf die erste Behandlung voll angerechnet.',
  },
  {
    schritt: '3',
    titel: 'Behandlungsserie',
    text: '4–6 Sitzungen im Abstand von 4–8 Wochen. Danach: dauerhaft glatte Haut.',
  },
]

const faqs = [
  {
    q: 'Was kostet Laser Haarentfernung in Frankfurt bei Ihnen?',
    a: `Ab ${MIN_PREIS} € pro Sitzung (Oberlippe). Achseln ${PREIS.achseln} €, Bikini ${PREIS.bikini} €, Beine komplett ${PREIS.beineKomplett} €, Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} € im Aktionsangebot. Alle Preise pro Behandlung, inklusive Mehrwertsteuer, ohne Paketzwang.`,
  },
  {
    q: 'Ist die Laser Haarentfernung schmerzfrei?',
    a: 'Ja. Unser 4-Wellenlängen-Laser arbeitet mit Kontaktkühlung bis −36 °C. Sie spüren Wärme, keinen Schmerz. In der Erstberatung machen wir einen Probeschuss an Ihrer Wunschzone, damit Sie es selbst erleben.',
  },
  {
    q: 'Wie viele Sitzungen brauche ich?',
    a: '4 bis 6 Sitzungen im Abstand von 4 bis 8 Wochen. Haare wachsen in Zyklen, der Laser erreicht nur die Haare in der aktiven Wachstumsphase. Die genaue Zahl hängt von Haar- und Hauttyp ab und wird in der Beratung besprochen.',
  },
  {
    q: 'Funktioniert der Laser auch bei dunkler oder gebräunter Haut?',
    a: 'Dunkle Haut: ja. Mit vier Wellenlängen (755, 808, 940 und 1064 nm) behandeln wir alle Hauttypen von I bis VI. Frisch gebräunte Haut: nein. Mindestens 2 Wochen vorher kein Sonnenbad und kein Solarium. Ist die Haut dann noch sichtbar gebräunt, warten wir, bis die Bräune verblasst ist.',
  },
  {
    q: 'Wann bekomme ich einen Termin?',
    a: 'Wir haben täglich von 9 bis 22 Uhr geöffnet, auch am Wochenende. Schreiben Sie uns per WhatsApp Ihre Wunschzeit – Sie bekommen einen Terminvorschlag, ohne dass Sie vorher etwas buchen oder bezahlen müssen.',
  },
  {
    q: 'Wo finde ich Sie in Frankfurt?',
    a: 'Europa-Allee 41–43 im Europaviertel. S-Bahn Frankfurt Messe 5 Minuten zu Fuß, U-Bahn Festhalle/Messe 3 Minuten, vom Hauptbahnhof 10 Minuten mit der S-Bahn. Parken im Parkhaus Skyline Plaza.',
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
  { name: 'Laser Haarentfernung Frankfurt', path: '/laser-haarentfernung-frankfurt' },
])

export const metadata: Metadata = createPageMetadata({
  pathname: '/laser-haarentfernung-frankfurt',
  title: `Laser Haarentfernung Frankfurt ab ${MIN_PREIS} € | Ganzkörper ${PREIS.ganzkoerper} € ✓`,
  description: `Laser Haarentfernung Frankfurt ⭐ Festpreise ab ${MIN_PREIS} € ⭐ Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} € ⭐ täglich 9–22 Uhr, auch sonntags. Schmerzfrei, NiSV-zertifiziert, 4 Wellenlängen. Europaviertel. ☎ 015238228127`,
  keywords: [
    'laser haarentfernung frankfurt',
    'laserhaarentfernung frankfurt',
    'haare lasern frankfurt',
    'haarentfernung frankfurt',
    'laser haarentfernung europaviertel',
  ],
  openGraph: {
    title: 'Laser Haarentfernung Frankfurt | Demon (And) Angel',
    description: `Festpreise ab ${MIN_PREIS} €, Ganzkörper ${PREIS.ganzkoerper} €, täglich 9–22 Uhr. Schmerzfrei mit 4 Wellenlängen, NiSV-zertifiziert, im Europaviertel.`,
  },
})

export default function LaserHaarentfernungFrankfurtPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <MarketingHero
        eyebrow="Laser-Studio im Europaviertel"
        title="Laser Haarentfernung Frankfurt"
        description={`Schmerzfrei und dauerhaft glatt – mit 4-Wellenlängen-Laser für alle Hauttypen. Festpreise ab ${MIN_PREIS} € pro Zone, Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} €. Täglich von 9 bis 22 Uhr, auch sonntags.`}
        highlights={[
          `Ganzkörper ${PREIS.ganzkoerper} € statt ${PREIS.ganzkoerperAlt} €`,
          'Täglich 9–22 Uhr',
          'NiSV-zertifiziert · 4 Wellenlängen',
          STERNE,
        ]}
        primaryAction={{ label: 'Termin per WhatsApp', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[
          { label: 'Alle Preise', href: '/preise' },
          { label: 'Männer', href: '/laser-haarentfernung-maenner' },
          { label: 'Intimbereich', href: '/laser-haarentfernung-intimbereich' },
        ]}
        align="center"
      />

      {/* Auf einen Blick: alle Eckdaten in einem Absatz, zitierfähig für Suchmaschinen und KI-Übersichten (Vorlage Ä-24.11.). Nur Fakten, die auf der Seite belegt sind; Preise aus prices.ts. */}
      <section className="pt-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="card">
            <h2 className="text-xl font-bold text-white mb-3">Auf einen Blick</h2>
            <p className="text-white/80 leading-relaxed">
              Demon (and) Angel im Frankfurter Europaviertel (Europa-Allee 41–43, nahe Messe und Skyline Plaza) bietet
              dauerhafte Laser-Haarentfernung für Frauen und Männer. Behandelt wird mit einem
              4-Wellenlängen-Laser (755, 808, 940 und 1064 nm) bei allen Hauttypen I bis VI, schmerzfrei dank
              Kontaktkühlung bis −36 °C. Festpreise ab {MIN_PREIS} € pro Zone: Achseln {PREIS.achseln} €, Beine komplett{' '}
              {PREIS.beineKomplett} €, Rücken, Brust und Bauch für Männer {PREIS.kombiMaenner} €, Ganzkörper{' '}
              {PREIS.ganzkoerper} €. 4 bis 6 Sitzungen im Abstand von 4 bis 8 Wochen, bezahlt wird pro Sitzung, ohne Abo
              und ohne Paketzwang. Täglich 9–22 Uhr, {STERNE} ({GOOGLE_REVIEW_COUNT} Bewertungen).
            </p>
          </div>
        </div>
      </section>

      {/* Warum zu uns – die sechs Punkte, mit denen wir uns von Frankfurter Wettbewerbern unterscheiden */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Warum Frankfurt bei uns lasert</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Sechs Gründe für Ihren Termin bei uns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vorteile.map(({ icon: Icon, titel, text }) => (
              <div key={titel} className="card">
                <Icon className="h-9 w-9 text-purple-400 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{titel}</h3>
                <p className="text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frankfurt-Vergleich – ohne Namen, mit Datum */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Laser Haarentfernung in Frankfurt im Vergleich</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Was Sie bei uns bekommen – und was andere Frankfurter Anbieter auf ihren Websites nennen.
            </p>
          </div>

          {/* Handy (< md): Karten statt Tabelle – die dreispaltige Tabelle ist bei 375 px breiter als der Bildschirm (Vorschau 02.11.) */}
          <div className="md:hidden space-y-4">
            {vergleich.map((zeile) => (
              <div key={zeile.punkt} className="card">
                <h3 className="text-base font-bold text-white mb-3">{zeile.punkt}</h3>
                <p className="flex items-start gap-2 text-white mb-2">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>
                    <span className="text-white/50 text-sm block">Demon (and) Angel</span>
                    {zeile.wir}
                  </span>
                </p>
                <p className="text-white/60 pl-7">
                  <span className="text-white/40 text-sm block">Andere Anbieter in Frankfurt</span>
                  {zeile.andere}
                </p>
              </div>
            ))}
          </div>

          <div className="hidden md:block bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 text-white/80">
                  <th className="py-4 px-5 font-semibold">&nbsp;</th>
                  <th className="py-4 px-5 font-semibold">Demon (and) Angel</th>
                  <th className="py-4 px-5 font-semibold">Andere Anbieter in Frankfurt</th>
                </tr>
              </thead>
              <tbody>
                {vergleich.map((zeile, index) => (
                  <tr key={zeile.punkt} className={index % 2 === 0 ? 'bg-white/[0.02]' : ''}>
                    <td className="py-4 px-5 text-white font-medium align-top">{zeile.punkt}</td>
                    <td className="py-4 px-5 align-top">
                      <span className="flex items-start gap-2 text-white">
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{zeile.wir}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 text-white/60 align-top">{zeile.andere}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-white/50">
            Vergleichswerte: öffentliche Preislisten und Öffnungszeiten von Laser-Studios und
            Laserzentren in Frankfurt und Umgebung, Stand {VERGLEICH_STAND}. Spannen nennen den günstigsten und den
            teuersten dort genannten Listenpreis; zeitlich befristete Rabatte und Vorkasse-Rabatte sind nicht
            eingerechnet. Was „Ganzkörper“ umfasst, definiert jeder Anbieter anders; bei Männern sind
            Einzelzonen zusammengerechnet oder Pakete berücksichtigt, die Rücken, Brust und Bauch enthalten. Unsere Preise gelten pro Behandlung, inklusive Mehrwertsteuer.
          </p>
        </div>
      </section>

      {/* Preise – Auszug aus prices.ts */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Preise pro Sitzung</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Ein Auszug. Alle Zonen finden Sie auf der{' '}
              <Link href="/preise" className="text-purple-400 underline underline-offset-4">
                Preisliste
              </Link>
              .
            </p>
          </div>

          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-3 text-white/80">
              {zonen.map(([zone, preis]) => (
                <div key={zone} className="flex justify-between border-b border-white/10 py-2">
                  <span>{zone}</span>
                  <span className="text-purple-400 font-bold">{preis} €</span>
                </div>
              ))}
            </div>
            <p className="pt-6 mt-4 text-white/60">
              Keine Aufnahmegebühr, keine Mitgliedschaft, keine Vertragsbindung. Sie zahlen Sitzung für Sitzung.
            </p>
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">So läuft es bei uns</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {ablauf.map((s) => (
              <div key={s.schritt} className="card text-center">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-400 font-bold">{s.schritt}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{s.titel}</h3>
                <p className="text-white/70 text-sm">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href={whatsappHref} className="btn-primary inline-flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Termin per WhatsApp anfragen
            </a>
          </div>
        </div>
      </section>

      {/* Echte Google-Rezensionen, siehe src/lib/reviews.ts */}
      <section className="py-16">
        <GoogleReviews
          limit={3}
          authors={['thomas hoarau', 'Ella Ella', 'Johanna Gutjahr']}
          heading="Das sagen unsere Kundinnen und Kunden"
          withSection={false}
        />
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Häufige Fragen zur Laser Haarentfernung in Frankfurt</h2>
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

      {/* Weiterführend */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Mehr zur Laser Haarentfernung</h2>
            <ul className="grid md:grid-cols-2 gap-3">
              {[
                ['Dauerhafte Haarentfernung in Frankfurt – so funktioniert es', '/dauerhafte-haarentfernung-frankfurt'],
                ['Was kostet Laser Haarentfernung in Frankfurt?', '/laser-haarentfernung-frankfurt-preise'],
                ['Laser Haarentfernung für Männer', '/laser-haarentfernung-maenner'],
                ['Laser Haarentfernung im Gesicht', '/laser-haarentfernung-gesicht'],
                ['Wie viele Sitzungen sind nötig?', '/wie-viele-sitzungen-laser-haarentfernung'],
                ['Unsere Laser-Technologie', '/technologie'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-purple-400 hover:text-purple-300 flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PageCTA
        title="Ihr Termin in Frankfurt – heute noch anfragen"
        description="Eine WhatsApp-Nachricht genügt: Zone nennen, Wunschzeit nennen, Terminvorschlag bekommen. Beratung mit Probeschuss, täglich bis 22 Uhr."
        primaryAction={{ label: 'Termin per WhatsApp', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Alle Preise ansehen', href: '/preise' }]}
      />
    </>
  )
}
