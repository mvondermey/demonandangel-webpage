import type { Metadata } from 'next'
import { CheckCircle, MessageCircle } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import GoogleReviews from '@/components/GoogleReviews'
import { createPageMetadata } from '@/lib/seo'
import { PREIS } from '@/lib/prices'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'

const WA_TEXT = WA_TEXTE['/laser-haarentfernung-maenner']

export const metadata: Metadata = createPageMetadata({
  pathname: '/laser-haarentfernung-maenner',
  title: `Laser Haarentfernung Männer Frankfurt ab ${PREIS.brust}€ | Rücken, Brust ✓`,
  description: `Laser Haarentfernung Männer Frankfurt ⭐ Männer-Kombi Rücken+Brust+Bauch ${PREIS.kombiMaenner}€ ⭐ Rücken ab ${PREIS.untererRuecken}€ ⭐ Brust ${PREIS.brust}€ ⭐ Ganzkörper ${PREIS.ganzkoerper}€. Schmerzfrei, diskret. ☎ 015238228127`,
  keywords: ['laser haarentfernung männer frankfurt', 'rücken lasern männer frankfurt', 'brust haarentfernung laser männer', 'bart laser frankfurt', 'intimbereich männer laser'],
  openGraph: {
    title: 'Laser Haarentfernung für Männer Frankfurt | Demon (And) Angel',
    description: 'Spezialisierte dauerhafte Haarentfernung für Männer. Rücken, Brust, Bart, Intimbereich - moderne 4-Wellenlängen-Technologie.',
  },
})


const vorteile = [
  'Kein Rasieren mehr - dauerhaft glatt',
  'Keine eingewachsenen Haare mehr',
  'Bessere Hygiene und Frische',
  'Athletischerer Körperbau',
  'Keine Hautirritationen mehr',
  'Zeitersparnis im Alltag',
]

export default function MaennerPage() {
  return (
    <>
      <MarketingHero
        eyebrow="Speziell für Männer"
        title="Laser Haarentfernung für Männer"
        description="Rücken, Brust, Bauch, Bart und weitere Zonen behandeln wir diskret, effizient und auf dickes Männerhaar abgestimmt."
        highlights={['Auf Wunsch von Mann zu Mann – vom Inhaber behandelt', 'Spezialisiert auf Männerhaut', `Männer-Kombi: Rücken, Brust & Bauch ${PREIS.kombiMaenner} € statt ${PREIS.brust + PREIS.bauch + PREIS.obererRuecken + PREIS.untererRuecken} €`]}
        primaryAction={{ label: 'Termin per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[
          { label: 'Preise', href: '/preise' },
          { label: 'Frauen', href: '/laser-haarentfernung-frauen' },
          { label: 'Kontakt', href: '/kontakt' },
        ]}
      />

      {/* Warum Männer zu uns kommen */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Warum immer mehr Männer lasern</h2>
          </div>
          
          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="space-y-6 text-lg text-white/80 leading-relaxed">
              <p>
                <strong className="text-white">Männerhaut ist anders.</strong> Dickere Haare, stärkerer Wuchs, empfindlichere Haut nach dem Rasieren. 
                Genau dafür haben wir unsere Behandlung optimiert.
              </p>
              <p>
                Ob <strong className="text-white">Rücken, Brust, Schultern oder Intimbereich</strong> – unsere 4-Wellenlängen-Technologie 
                ist speziell für dickes, dunkles Männerhaar entwickelt. Das Ergebnis: schnellere Ergebnisse, weniger Behandlungen.
              </p>
              <p>
                <strong className="text-white">Keine Rasur mehr. Keine eingewachsenen Haare.</strong> Stattdessen: glatte Haut, 
                die Ihre Muskeln besser zur Geltung bringt – im Fitnessstudio, am Strand oder im Alltag.
              </p>
              <p>
                <strong className="text-white">Sie möchten lieber von einem Mann behandelt werden?</strong> Kein Problem – unser Inhaber behandelt Männer selbst. 
                Sagen Sie es einfach bei der Terminanfrage, wir buchen entsprechend. Wir verstehen, dass Diskretion wichtig ist.
              </p>
            </div>
            <div className="mt-8 text-center">
              <a href={waHref(WA_TEXT)} className="btn-primary inline-flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Beratung per WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vorteile */}
      <section className="py-16 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Vorteile für Männer</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Warum immer mehr Männer zur Laser Haarentfernung wählen.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {vorteile.map((vorteil, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/80">{vorteil}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beliebte Kombinationen */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Beliebte Kombinationen</h2>
            <p className="text-white/60">
              Die Männer-Kombi hat einen Festpreis — alle anderen Zonen rechnen wir einzeln ab.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card bg-gradient-to-br from-demon-600/20 to-angel-600/20">
              <h3 className="text-2xl font-bold text-white mb-4">Männer-Kombi</h3>
              <p className="text-white/70 mb-1">Rücken (oben + unten) + Brust + Bauch in einem Termin</p>
              <p className="text-3xl font-bold text-white mb-1">{PREIS.kombiMaenner} €</p>
              <p className="text-white/50 text-sm mb-4">
                statt einzeln {PREIS.brust + PREIS.bauch + PREIS.obererRuecken + PREIS.untererRuecken} € · pro Sitzung, keine Serie im Voraus
              </p>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>• 4-6 Behandlungen</li>
                <li>• Perfekt für Sportler</li>
                <li>• Athletische Optik</li>
              </ul>
            </div>
            
            <div className="card bg-gradient-to-br from-purple-600/20 to-demon-600/20">
              <h3 className="text-2xl font-bold text-white mb-4">Komplett</h3>
              <p className="text-white/70 mb-4">Rücken + Brust + Bauch + Achseln</p>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>• 4-6 Behandlungen</li>
                <li>• Komplett haarfrei</li>
                <li>• Sie entscheiden Zone für Zone</li>
                <li>• Fragen Sie nach der Ganzkörper-Aktion ({PREIS.ganzkoerper} €)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Vorher Nachher */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Typische Ergebnisse</h2>
            <p className="text-white/60">
              So verändert sich Ihre Haut nach den Behandlungen.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { phase: 'Vor Behandlung', desc: 'Starke Behaarung, Hautirritationen' },
              { phase: 'Nach 3 Behandlungen', desc: 'Deutlich weniger Haare, glattere Haut' },
              { phase: 'Nach 4-6 Behandlungen', desc: 'Dauerhaft glatt' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/20 to-demon-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-purple-400">{index + 1}</span>
                </div>
                <h3 className="font-semibold text-white mb-2">{item.phase}</h3>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Männer-Stimmen - echte Google-Rezensionen männlicher Kunden, siehe src/lib/reviews.ts */}
      <section className="py-16">
        <GoogleReviews
          limit={3}
          heading="Das sagen Männer über uns"
          withSection={false}
          authors={['Paul Wagner', 'Basti', 'Enzo']}
        />
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Fragen von Männern</h2>
          </div>
          
          <div className="space-y-4">
            {[
              {
                q: 'Ist die Laserbehandlung für Männer schmerzhaft?',
                a: 'Nein! Unsere moderne 4-Wellenlängen-Technologie mit Kühlung macht die Behandlung schmerzfrei. Männerhaut ist zudem unempfindlicher als Frauenhaut.'
              },
              {
                q: 'Funktioniert die Laserung auch bei dichten/männlichen Haaren?',
                a: 'Ja! Männliche Haare sind oft dunkler und dicker, was die Laserbehandlung sogar effektiver macht. Die Ergebnisse sind bei Männern besonders stark.'
              },
              {
                q: 'Wie viele Behandlungen brauche ich als Mann?',
                a: 'Für Männer empfehlen wir 4-6 Behandlungen im Abstand von 4-8 Wochen. Die Ergebnisse sind dauerhaft.'
              },
              {
                q: 'Kann ich während des Trainings behandelt werden?',
                a: 'Ja! Sie können direkt nach der Behandlung wieder trainieren. Wir empfehlen nur 24 Stunden auf intensives Schwitzen zu verzichten.'
              },
            ].map((faq, index) => (
              <details key={index} className="card group">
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
        title="Bereit für Ihre erste Behandlung?"
        description="Vereinbaren Sie jetzt Ihren Termin und lassen Sie sich beraten, welche Kombinationen für Rücken, Brust, Bauch oder Intimbereich sinnvoll sind."
        primaryAction={{ label: 'Termin per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Alle Preise ansehen', href: '/preise' }]}
      />
    </>
  )
}
