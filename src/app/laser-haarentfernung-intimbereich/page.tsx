import type { Metadata } from 'next'
import { CheckCircle, MessageCircle } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { PREIS } from '@/lib/prices'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'

const WA_TEXT = WA_TEXTE['/laser-haarentfernung-intimbereich']

export const metadata: Metadata = createPageMetadata({
  pathname: '/laser-haarentfernung-intimbereich',
  title: `Laser Haarentfernung Intimbereich Frankfurt ab ${PREIS.poFalte}€ | Diskret ✓`,
  description: `Laser Haarentfernung Intimbereich Frankfurt ⭐ Bikini ${PREIS.bikini}€ ⭐ Intimzone ${PREIS.intimzone}€ ⭐ Po-Falte ${PREIS.poFalte}€. Besonders diskret und schonend. ☎ 015238228127`,
  keywords: ['laser haarentfernung intimbereich frankfurt', 'bikinizone lasern frankfurt', 'intimbereich laser frankfurt', 'intim lasern frankfurt'],
  openGraph: {
    title: 'Laser Haarentfernung Intimbereich Frankfurt | Demon (And) Angel',
    description: 'Diskrete dauerhafte Haarentfernung im Intimbereich. Bikinizone & Intimbereich - moderne 4-Wellenlängen-Technologie.',
  },
})


const vorteile = [
  'Diskrete Behandlung in privater Atmosphäre',
  'Behandlerin oder Behandler – passend zu Ihnen',
  'Schmerzfrei mit fortschrittlicher Kühltechnologie',
  'Keine eingewachsenen Haare mehr',
  'Keine Hautirritationen mehr',
  'Bis zu 95% permanente Haarreduktion',
  'Hygienisch und besonders hautschonend',
  'Behandlung auch bei empfindlicher Haut möglich',
  'Schnelle Behandlung (15-30 Minuten)',
  'Langfristig kostensparend',
]

const medizinInfo = [
  {
    title: 'Sicherheit & Hygiene',
    content: 'Unsere Geräte sind medizinisch zertifiziert und werden nach jeder Behandlung sterilisiert. Einwegmaterialien garantieren höchste Hygienestandards.'
  },
  {
    title: 'Hautverträglichkeit',
    content: 'Die 4-Wellenlängen-Technologie ist besonders schonend zur empfindlichen Haut im Intimbereich und minimiert das Risiko von Hautirritationen.'
  },
  {
    title: 'Langzeitergebnisse',
    content: 'Klinische Studien zeigen eine dauerhafte Haarreduktion von 80-95% nach durchschnittlich 4-6 Behandlungen im Intimbereich.'
  },
]

const nachsorgeTipps = [
  'Vermeiden Sie Sauna und heiße Bäder für 48 Stunden',
  'Tragen Sie lockere Baumwollunterwäsche',
  'Verwenden Sie keine parfümierten Produkte für 24 Stunden',
  'Kein Sport oder Schwitzen für 24 Stunden',
  'Leichte Kühlung bei Bedarf (kalter Waschlappen)',
  'Vermeiden Sie direkte Sonneneinstrahlung für 1 Woche',
]

export default function IntimbereichPage() {
  return (
    <>
      <MarketingHero
        eyebrow="Diskret und persönlich"
        title="Laser Haarentfernung im Intimbereich"
        description="Bikinizone und Intimbereich behandeln wir besonders diskret und schonend in Frankfurt – Behandlerin oder Behandler, so, wie es zu Ihnen passt."
        highlights={['Diskrete Atmosphäre', 'Behandlerin oder Behandler', 'Sanfte Behandlung']}
        primaryAction={{ label: 'Diskret per WhatsApp anfragen', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Preise ansehen', href: '/preise' }]}
      />

      {/* Warum Intimbereich lasern */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Schluss mit dem täglichen Aufwand</h2>
          </div>
          
          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <div className="space-y-6 text-lg text-white/80 leading-relaxed">
              <p>
                <strong className="text-white">Der Intimbereich ist empfindlich.</strong> Temporäre Haarentfernung führt
                zu Stoppeln und Hautirritationen — und muss ständig wiederholt werden.
              </p>
              <p>
                Unsere <strong className="text-white">Laser-Behandlung ist anders:</strong> Sanft, schmerzfrei und dauerhaft. 
                Ob Bikinizone oder Intimbereich – nach 4-6 Behandlungen genießen Sie glatte Haut ohne täglichen Aufwand.
              </p>
              <p>
                <strong className="text-white">Besonders diskret.</strong> Privater Behandlungsraum, keine Wartezeiten, 
                und Sie werden von einer Behandlerin oder einem Behandler behandelt – so, wie es zu Ihnen passt.
              </p>
              <p>
                <strong className="text-white">Keine eingewachsenen Haare mehr.</strong> Keine Rasierpickel. 
                Stattdessen: Ein sauberes, frisches Gefühl – jeden Tag, ohne Aufwand.
              </p>
            </div>
            <div className="mt-8 text-center">
              <a href={waHref(WA_TEXT)} className="btn-primary inline-flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Diskret per WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Medizinische Informationen */}
      <section className="py-16 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Medizinische Sicherheit & Qualität</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Ihre Gesundheit und Sicherheit stehen bei uns an erster Stelle.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {medizinInfo.map((info, index) => (
              <div key={index} className="card">
                <h3 className="text-xl font-semibold text-white mb-4">{info.title}</h3>
                <p className="text-white/70 leading-relaxed">{info.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nachsorge & Pflegehinweise */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Wichtige Nachsorgehinweise</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Für optimale Ergebnisse und schnelle Heilung beachten Sie diese Pflegehinweise.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-6">Erste 24 Stunden</h3>
              <div className="space-y-3">
                {nachsorgeTipps.slice(0, 3).map((tipp, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/80">{tipp}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-6">Erste Woche</h3>
              <div className="space-y-3">
                {nachsorgeTipps.slice(3).map((tipp, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/80">{tipp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vorteile */}
      <section className="py-16 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Vorteile der Intimlaserung</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Die dauerhafte Haarentfernung im Intimbereich bietet zahlreiche Vorteile.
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

      {/* Ablauf */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Diskreter Behandlungsablauf</h2>
            <p className="text-white/60">
              Ihre Privatsphäre hat bei uns höchste Priorität.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Diskrete Beratung', desc: 'Privates Gespräch ohne Wartezeit' },
              { step: '2', title: 'Vorbereitung', desc: 'Rasieren 1-2 Tage vorher' },
              { step: '3', title: 'Behandlung', desc: 'Schmerzfrei mit Kühlung' },
              { step: '4', title: 'Ergebnis', desc: 'Wochenlang haarfrei' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-400">{item.step}</span>
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Häufige Fragen</h2>
          </div>
          
          <div className="space-y-4">
            {[
              {
                q: 'Ist die Behandlung im Intimbereich schmerzhaft?',
                a: 'Nein! Unsere moderne Laser-Technologie mit Kühlung macht die Behandlung nahezu schmerzfrei. Sie fühlen nur ein leichtes Wärmegefühl.'
              },
              {
                q: 'Wer behandelt mich?',
                a: 'Behandlerin oder Behandler – so, wie es zu Ihnen passt. In der Regel ordnen wir das passend zu; haben Sie einen Wunsch, sagen Sie ihn uns einfach bei der Terminanfrage. Wir legen größten Wert auf Ihr Wohlbefinden.'
              },
              {
                q: 'Wie viele Behandlungen brauche ich für den Intimbereich?',
                a: 'Für den Intimbereich empfehlen wir 4-6 Behandlungen im Abstand von 4-8 Wochen für optimale Ergebnisse.'
              },
              {
                q: 'Ist die Behandlung diskret?',
                a: 'Absolut! Privater Behandlungsraum, keine Wartezeiten, diskrete Abrechnung. Ihre Privatsphäre wird bei uns respektiert.'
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
        title="Bereit für dauerhafte Freiheit?"
        description="Vereinbaren Sie jetzt Ihren diskreten Beratungstermin und klären Sie in Ruhe, welche Intimzone für Sie sinnvoll behandelt werden kann."
        primaryAction={{ label: 'Diskret per WhatsApp anfragen', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Alle Preise ansehen', href: '/preise' }]}
      />
    </>
  )
}
