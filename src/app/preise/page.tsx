import type { Metadata } from 'next'
import { CheckCircle, Gift, ArrowRight } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import ZoneConfigurator from '@/components/ZoneConfigurator'
import { createPageMetadata } from '@/lib/seo'
import { createBreadcrumbSchema, createOfferCatalogSchema } from '@/lib/schema'
import { PREIS, MIN_PREIS, kategorien } from '@/lib/prices'
import { waHref, TEL_HREF, WA_TEXTE, WA_KERN } from '@/lib/kontakt'

const WA_TEXT = WA_TEXTE['/preise']

// SumUp-Gutscheinseite (eingerichtet 20.10.2026, Beträge 59/99/199 € + frei ab 25 €; Vorlage G-20.10.).
// Beträge bewusst fest (= SumUp-Voreinstellungen, dort von Hand gepflegt), nicht aus PREIS: Wertgutscheine
// behalten ihren Betrag, auch wenn sich ein (Aktions-)Preis ändert. Zweit-Review 20.10.
const GUTSCHEIN_URL = 'https://giftcards.sumup.com/order/MCT6DLEC'
const GUTSCHEIN_BEISPIELE = [
  { betrag: 59, zone: 'Achseln' },
  { betrag: 99, zone: 'Gesicht komplett (Aktion)' },
  { betrag: 199, zone: 'Ganzkörper (Aktion)' },
]

export const metadata: Metadata = createPageMetadata({
  pathname: '/preise',
  title: `Laser Haarentfernung Frankfurt Preise ab ${MIN_PREIS}€ | Ganzkörper ${PREIS.ganzkoerper}€`,
  description: `Laser Haarentfernung Preise Frankfurt ⭐ Oberlippe ${PREIS.oberlippe}€ ⭐ Achseln ${PREIS.achseln}€ ⭐ Bikini ${PREIS.bikini}€ ⭐ Ganzkörper nur ${PREIS.ganzkoerper}€ (statt ${PREIS.ganzkoerperAlt}€). Faire Preise, keine versteckten Kosten!`,
  keywords: ['laser haarentfernung frankfurt preise', 'laser haarentfernung preise', 'haarentfernung kosten', 'dauerhafte haarentfernung preise frankfurt', 'diodenlaser kosten', 'intimbereich lasern preis'],
  openGraph: {
    title: 'Preise für Laser Haarentfernung | Demon (And) Angel Frankfurt',
    description: 'Transparente Preise für professionelle dauerhafte Haarentfernung. Alle Körperzonen, faire Konditionen.',
  },
})

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Startseite', path: '/' },
  { name: 'Preise', path: '/preise' },
])
const offerCatalogSchema = createOfferCatalogSchema({
  path: '/preise',
  name: 'Preise Laser Haarentfernung Frankfurt',
  description: 'Transparente Preise für professionelle Laser Haarentfernung in Frankfurt am Main.',
  items: [
    {
      name: 'Ganzkörper Behandlung',
      description: 'Ganzkörper Aktionsangebot pro Behandlung.',
      price: String(PREIS.ganzkoerper),
    },
    {
      name: 'Oberlippe',
      description: 'Laser Haarentfernung Oberlippe pro Behandlung.',
      price: String(PREIS.oberlippe),
    },
    {
      name: 'Achseln',
      description: 'Laser Haarentfernung Achseln pro Behandlung.',
      price: String(PREIS.achseln),
    },
    {
      name: 'Unterschenkel',
      description: 'Laser Haarentfernung Unterschenkel pro Behandlung.',
      price: String(PREIS.unterschenkel),
    },
    {
      name: 'Bikini',
      description: 'Laser Haarentfernung Bikini pro Behandlung.',
      price: String(PREIS.bikini),
    },
  ],
})

export default function PreisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogSchema) }}
      />
      <MarketingHero
        eyebrow="Transparente Preise ohne versteckte Kosten"
        title="Preise für Laser Haarentfernung in Frankfurt"
        description="Alle Preise verstehen sich pro Behandlung. Sie sehen direkt, welche Zonen möglich sind und mit welchen Investitionen Sie realistisch rechnen können."
        highlights={[`Oberlippe ab ${PREIS.oberlippe} €`, `Ganzkörper ${PREIS.ganzkoerper} €`, 'Erstberatung inklusive']}
        primaryAction={{ label: 'Preis per WhatsApp anfragen', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Kontakt', href: '/kontakt' }]}
        align="center"
      />

      <ZoneConfigurator />

      {/* Preise nach Kategorien */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Preisliste</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Alle Preise pro Behandlung. Aktionsangebote zeitlich begrenzt.
            </p>
          </div>
          
          <div className="space-y-12">
            {kategorien.map((kategorie) => (
              <div key={kategorie.name}>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{kategorie.name}</h3>
                  <p className="text-white/60">{kategorie.beschreibung}</p>
                </div>
                <div className="overflow-hidden rounded-xl border border-white/10">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-white/5">
                        <th className="text-left py-4 px-6 text-white/80 font-semibold">Zone</th>
                        <th className="text-right py-4 px-6 text-white/80 font-semibold">Preis</th>
                      </tr>
                    </thead>
                    <tbody>
                      {kategorie.zonen.map((item, index) => (
                        <tr key={item.zone} className={index % 2 === 0 ? 'bg-white/[0.02]' : ''}>
                          <td className="py-4 px-6 text-white">
                            {item.zone}
                            {/* Ä-21.11.: Anfrage je Zone (Antwort auf „Buchen“ je Zone beim Ärzte-Zentrum); Zone + Preis im Text, damit Anja sofort weiß, worum es geht */}
                            {/* Zweit-Review 22.11.: Einzeiler-Kategorien (Kombis) tragen ihren Namen mit, z. B. „Männer-Kombi“ = Zählmarke Anfragen-Check */}
                            <a
                              href={waHref(`${WA_KERN}: ${kategorie.zonen.length === 1 && !item.zone.startsWith(kategorie.name) ? `${kategorie.name}: ${item.zone}` : item.zone} (${item.preis}). Wann hätten Sie einen Termin frei?`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Termin anfragen: ${item.zone} per WhatsApp (neues Fenster)`}
                              className="inline-block min-h-6 py-1 text-sm text-white/50 hover:text-white underline underline-offset-2 mt-1"
                            >
                              Termin anfragen
                            </a>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {'altPreis' in item && item.altPreis && (
                                <span className="text-lg text-white/40 line-through">{item.altPreis}</span>
                              )}
                              <span className="text-xl font-bold gradient-text">{item.preis}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gutscheine (Vorlage G-20.10.) */}
      <section id="gutscheine" className="py-16 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-demon-600">
            <Gift className="h-4 w-4" aria-hidden="true" /> Geschenkidee
          </p>
          <h2 className="section-heading mb-4">Gutscheine: Schenken Sie dauerhaft glatte Haut</h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8">
            Online kaufen — der Gutschein kommt per E-Mail mit Einlösecode und lässt sich einfach weiterleiten.
            Einlösbar für jede Behandlung bei uns.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 mb-6">
            {GUTSCHEIN_BEISPIELE.map((b) => (
              <div key={b.zone} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <div className="text-3xl font-bold gradient-text">{b.betrag} €</div>
                <div className="mt-1 text-white/60">z. B. {b.zone}</div>
              </div>
            ))}
          </div>
          <p className="text-white/60 mb-8">oder Wunschbetrag ab 25 €</p>
          <a
            href={GUTSCHEIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center justify-center gap-2"
          >
            Gutschein kaufen <ArrowRight className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only"> (öffnet neues Fenster)</span>
          </a>
          <p className="mt-4 text-sm text-white/40">Sichere Zahlung über SumUp</p>
        </div>
      </section>

      {/* Hinweise */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="section-heading text-center mb-8">Wichtige Hinweise</h2>
          <div className="space-y-4">
            {[
              'Alle Preise verstehen sich pro Behandlung inklusive Mehrwertsteuer.',
              'Für ein dauerhaftes Ergebnis sind 4-6 Behandlungen erforderlich.',
              'Der Abstand zwischen den Behandlungen beträgt 4-8 Wochen.',
              'Das Beratungsgespräch ist in der ersten Behandlung inklusive – mit Probeschuss an Ihrer Wunschzone.',
              'Reiner Beratungstermin ohne Behandlung (mit Probeschuss): 25 € — wird bei der ersten Behandlung vollständig angerechnet.',
              'Wir akzeptieren Barzahlung, EC-Karte, alle gängigen Kreditkarten und unsere Gutscheine.',
              'Individuelle Angebote für größere Behandlungszonen auf Anfrage.',
              // Keine Pakete / keine Serienrabatte (CEO-Entscheid 23.09.2026: „Wir buchen aus Flexibilität keine mehreren
              // Sitzungen. Wir haben auch keine Pakete im Angebot“ + „unsere Preise sind schon so günstig, dass wir uns
              // keine Rabatte leisten können, insbesondere Ganzkörper“). Ersetzt die Paketversprechen auf Startseite,
              // Dauerhaft-, Frauen- und Männer-Seite (Vorlage P-23.09.).
              'Wir arbeiten ohne Serienpakete und ohne Vorkasse für Behandlungen: Sie buchen Termin für Termin und zahlen nach jeder Behandlung — keine Serie im Voraus, keine Laufzeit. Serienrabatte gibt es bei uns nicht, weil die genannten Preise bereits Aktionspreise sind.',
              // Bestpreis-Zusage (CEO 14.09.2026, Variante (i) "bedingt"; 18.09. ohne "vorher zeigen"): Wortlaut steht auch in
              // Google Ads Description 3 und in Anjas Erstantwort (WHATSAPP_VORLAGEN.md Abschnitt 9).
              'Bestpreis-Zusage: Haben Sie für dieselbe Zone ein aktuelles, schriftliches Angebot eines Frankfurter Studios mit vergleichbarem medizinischem Laser (Alexandrit, Diode oder ND:YAG) günstiger vorliegen? Wir unterbieten es.',
              'Gilt für reguläre, öffentlich gelistete Einzelsitzungs-Preise bei vergleichbarer NiSV-konformer Diodenlaser-Behandlung in Frankfurt am Main (ausgenommen zeitlich begrenzte Gutschein-/Coupon-Aktionen oder Paket-Vorauszahlungen).',
              // Empfehlungsbonus (CEO 26.10.2026, Variante 3 „Zone statt Geld“, ersetzt Vorlage E-18.10. mit 25 € für beide):
              // nur die Werberin, kein Bargeld/Guthaben, kein Rabatt für die Neukundin; Bedingungen ausgeschrieben (Zweit-Review 26.10.:
              // Zugaben im Netz brauchen klare Bedingungen). Nur auf /preise, nicht auf Seiten mit medizinischen Begriffen (HWG-Restrisiko).
              'Empfehlungsbonus: Empfehlen Sie uns weiter! Nennt eine neue Kundin bei ihrer Anfrage Ihren Namen, lasern wir nach ihrer ersten Behandlung bei Ihrem nächsten Termin eine kleine Zone gratis dazu (z. B. Oberlippe oder Kinn) — für jede neue Kundin, die Sie zu uns bringen. Keine Barauszahlung.',
            ].map((hinweis, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/70">{hinweis}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Bereit für Ihre erste Behandlung?"
        description="Schreiben Sie uns per WhatsApp und erfahren Sie, welche Zonen für Sie sinnvoll sind und wie viele Sitzungen realistisch benötigt werden."
        primaryAction={{ label: 'Termin per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Kontakt aufnehmen', href: '/kontakt' }]}
      />
    </>
  )
}
