import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { PREIS, MIN_PREIS } from '@/lib/prices'

export const metadata: Metadata = createPageMetadata({
  pathname: '/laser-haarentfernung-frankfurt-preise',
  title: 'Laser Haarentfernung Frankfurt Preise | Demon (And) Angel',
  description: 'Transparente Preise für Laser Haarentfernung in Frankfurt. Alle Körperzonen für Frauen & Männer. Keine versteckten Kosten. Jetzt informieren!',
  keywords: ['laser haarentfernung frankfurt preise', 'haarentfernung kosten frankfurt', 'laser preise frankfurt', 'dauerhafte haarentfernung kosten'],
})

export default function PreiseSeite() {
  return (
    <>
      <MarketingHero
        eyebrow="Preisueberblick fuer Frankfurt"
        title="Laser Haarentfernung Frankfurt Preise"
        description="Hier erhalten Sie eine schnelle Orientierung zu typischen Preisbereichen fuer kleine, mittlere und grosse Zonen sowie zu den Faktoren hinter fairen Behandlungen."
        highlights={[`Kleine Zonen ab ${MIN_PREIS} EUR`, 'Keine versteckten Kosten', 'Kostenlose Erstberatung']}
        primaryAction={{ label: 'Zur vollstaendigen Preisliste', href: '/preise' }}
        secondaryAction={{ label: 'Kontakt aufnehmen', href: '/kontakt' }}
      />

      {/* Preis-Übersicht */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Was kostet Laser Haarentfernung in Frankfurt?</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Unsere Preise richten sich nach der Körperzone und der Größe des zu behandelnden Bereichs.
            </p>
          </div>
          
          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="space-y-6 text-white/80">
              <p className="text-lg">
                <strong className="text-white">Kleine Zonen</strong> (z.B. Oberlippe, Kinn, Achseln):
                <span className="text-purple-400 font-bold ml-2">ab {PREIS.oberlippe}€ pro Sitzung</span>
              </p>
              <p className="text-lg">
                <strong className="text-white">Mittlere Zonen</strong> (z.B. Bikini, Unterarme):
                <span className="text-purple-400 font-bold ml-2">ab {PREIS.bikini}€ pro Sitzung</span>
              </p>
              <p className="text-lg">
                <strong className="text-white">Große Zonen</strong> (z.B. Beine, Rücken):
                <span className="text-purple-400 font-bold ml-2">ab {PREIS.untererRuecken}€ pro Sitzung</span>
              </p>
              <div className="pt-6 border-t border-white/10">
                <p className="text-white/60">
                  <CheckCircle className="h-5 w-5 text-green-400 inline mr-2" />
                  Alle Preise verstehen sich pro Behandlung
                </p>
                <p className="text-white/60 mt-2">
                  <CheckCircle className="h-5 w-5 text-green-400 inline mr-2" />
                  Für optimale Ergebnisse empfehlen wir 4-6 Behandlungen
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detaillierte Preisübersicht */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Preise nach Körperzonen</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Detaillierte Übersicht unserer Laser Haarentfernung Preise in Frankfurt
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">Für Frauen</h3>
              <div className="space-y-3 text-white/80">
                <div className="flex justify-between">
                  <span>Oberlippe</span>
                  <span className="text-purple-400 font-bold">{PREIS.oberlippe}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Kinn</span>
                  <span className="text-purple-400 font-bold">{PREIS.kinnOderKiefer}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Achseln</span>
                  <span className="text-purple-400 font-bold">{PREIS.achseln}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Bikini</span>
                  <span className="text-purple-400 font-bold">{PREIS.bikini}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Beine (Ober-/Unterschenkel)</span>
                  <span className="text-purple-400 font-bold">je {PREIS.unterschenkel}€</span>
                </div>
              </div>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">Für Männer</h3>
              <div className="space-y-3 text-white/80">
                <div className="flex justify-between">
                  <span>Hals</span>
                  <span className="text-purple-400 font-bold">{PREIS.hals}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Schultern</span>
                  <span className="text-purple-400 font-bold">{PREIS.schultern}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Brust</span>
                  <span className="text-purple-400 font-bold">{PREIS.brust}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Rücken (oben/unten)</span>
                  <span className="text-purple-400 font-bold">je {PREIS.obererRuecken}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Bauch</span>
                  <span className="text-purple-400 font-bold">{PREIS.bauch}€</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Warum unsere Preise fair sind */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Warum unsere Preise fair sind</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Modernste 3-Wellenlängen-Technologie',
              'NiSV-zertifiziertes Fachpersonal',
              'Keine versteckten Zusatzkosten',
              'Transparente Beratung vor Ort',
              'Flexible Paketpreise verfügbar',
              'Zentrale Lage in Frankfurt',
            ].map((punkt, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/80">{punkt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zusatzleistungen */}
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
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Kostenlose Erstberatung</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Hauttyp-Analyse</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Individueller Behandlungsplan</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Nach der Behandlung</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Kühle Aftercare-Produkte</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Follow-up Beratung</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Garantie auf Ergebnis</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        title="Persoenliche Beratung zu Preisen und Behandlung"
        description="Jede Haut und jede Zone ist unterschiedlich. Vereinbaren Sie einen kostenlosen Beratungstermin und erhalten Sie eine ehrliche Empfehlung fuer Ihren Aufwand."
        primaryAction={{ label: 'Jetzt Beratung buchen', href: 'tel:+4915238228127', kind: 'phone' }}
        secondaryAction={{ label: 'Vollstaendige Preisliste', href: '/preise' }}
      />
    </>
  )
}
