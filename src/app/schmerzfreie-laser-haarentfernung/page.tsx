import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Zap, Heart, Star } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  pathname: '/schmerzfreie-laser-haarentfernung',
  title: 'Schmerzfreie Laser Haarentfernung Frankfurt | Ohne Schmerzen',
  description: 'Schonende Laser Haarentfernung in Frankfurt mit 3-Wellenlängen-Technologie und Kühlung. Für alle Körperzonen. Jetzt Termin buchen!',
  keywords: ['schmerzfreie laser haarentfernung frankfurt', 'schmerzlos haare lasern frankfurt', 'laser haarentfernung ohne schmerzen', 'painless laser hair removal frankfurt'],
  openGraph: {
    title: 'Schmerzfreie Laser Haarentfernung Frankfurt | Demon (And) Angel',
    description: 'Schonende dauerhafte Haarentfernung. Moderne 3-Wellenlängen-Technologie mit integrierter Kühlung.',
  },
})

const technologieVorteile = [
  {
    title: '3-Wellenlängen-Technologie',
    beschreibung: 'Drei verschiedene Wellenlängen behandeln alle Hauttypen und Haarfarben optimal',
    icon: Zap,
  },
  {
    title: 'Integrierte Kühlung',
    beschreibung: 'Kühlt die Haut während der Behandlung - kein Schmerz, keine Rötung',
    icon: Heart,
  },
  {
    title: 'Saphir-Kühlkopf',
    beschreibung: 'Professionelle Kühlung wie bei medizinischen Geräten',
    icon: Zap,
  },
  {
    title: 'Schnelle Impulse',
    beschreibung: 'Ultra-kurze Laserimpulse für maximalen Komfort',
    icon: Heart,
  },
]

const schmerzfreiVorteile = [
  'Keine Nadelstiche oder Schmerzen',
  'Keine Betäubung notwendig',
  'Keine Hautreizungen danach',
  'Angenehmes Wärmegefühl maximal',
  'Sofort weiter im Alltag möglich',
  'Für schmerzempfindliche Personen ideal',
]

const vergleiche = [
  {
    methode: 'Unsere Laser-Technologie',
    schmerz: 'Kein Schmerz',
    kuehlung: 'Integrierte Kühlung',
    ergebnis: '95% dauerhaft',
    komfort: '⭐⭐⭐⭐⭐',
  },
  {
    methode: 'IPL-Geräte',
    schmerz: 'Leicht bis mittel',
    kuehlung: 'Keine Kühlung',
    ergebnis: '60% temporär',
    komfort: '⭐⭐',
  },
  {
    methode: 'Alte Laser',
    schmerz: 'Mittel bis stark',
    kuehlung: 'Externe Kühlung',
    ergebnis: '80% dauerhaft',
    komfort: '⭐⭐',
  },
  {
    methode: 'Wachsen/Epilieren',
    schmerz: 'Stark',
    kuehlung: 'Keine Kühlung',
    ergebnis: '2-4 Wochen',
    komfort: '⭐',
  },
]

export default function SchmerzfreiPage() {
  return (
    <>
      <MarketingHero
        eyebrow="Komfort als Behandlungsziel"
        title="Schmerzfreie Laser Haarentfernung"
        description="Unsere moderne 3-Wellenlaengen-Technologie mit integrierter Kuehlung sorgt fuer eine besonders angenehme Behandlung ohne Betaeubung."
        highlights={['Besonders angenehm', 'Integrierte Kuehlung', 'Fuer empfindliche Haut']}
        primaryAction={{ label: 'Schmerzfrei behandeln lassen', href: 'tel:+4915238228127', kind: 'phone' }}
        secondaryAction={{ label: 'Preise ansehen', href: '/preise' }}
      />

      {/* Technologie */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Warum unsere Behandlung schmerzfrei ist</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Unsere moderne Laser-Technologie wurde für maximalen Komfort entwickelt.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologieVorteile.map((item, index) => (
              <div key={index} className="card text-center hover:scale-105 transition-transform">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.beschreibung}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vorteile */}
      <section className="py-16 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Vorteile der schmerzfreien Behandlung</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Genießen Sie alle Vorteile ohne Schmerzen oder Unannehmlichkeiten.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {schmerzfreiVorteile.map((vorteil, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/80">{vorteil}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vergleich */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Schmerz-Vergleich</h2>
            <p className="text-white/60">
              Wie sich unsere Methode von anderen unterscheidet.
            </p>
          </div>
          
          <div className="card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-4 text-white">Methode</th>
                  <th className="text-center p-4 text-white">Schmerzlevel</th>
                  <th className="text-center p-4 text-white">Kühlung</th>
                  <th className="text-center p-4 text-white">Ergebnis</th>
                  <th className="text-center p-4 text-white">Komfort</th>
                </tr>
              </thead>
              <tbody>
                {vergleiche.map((item, index) => (
                  <tr key={index} className={`border-b border-white/5 ${index === 0 ? 'bg-purple-500/10' : ''}`}>
                    <td className={`p-4 font-semibold ${index === 0 ? 'text-purple-400' : 'text-white'}`}>
                      {item.methode}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        item.schmerz === 'Kein Schmerz' 
                          ? 'bg-green-500/20 text-green-400' 
                          : item.schmerz === 'Stark' 
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-orange-500/20 text-orange-400'
                      }`}>
                        {item.schmerz}
                      </span>
                    </td>
                    <td className="p-4 text-center text-white/70">{item.kuehlung}</td>
                    <td className="p-4 text-center text-white/70">{item.ergebnis}</td>
                    <td className="p-4 text-center">{item.komfort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Behandlungsgefuehl - sachliche Beschreibung statt Kundenzitat */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Wie fühlt sich die Behandlung an?</h2>
            <p className="text-white/60">
              Was Sie während der Sitzung tatsächlich spüren.
            </p>
          </div>

          <div className="card bg-gradient-to-br from-purple-600/20 to-demon-600/20">
            <div className="space-y-4 text-white/70">
              <p>
                Der Laserimpuls wird meist als kurze, warme Welle wahrgenommen -
                vergleichbar mit einem sanften Druck auf der Haut. Die integrierte
                Kontaktkühlung senkt die Hauttemperatur unmittelbar vor und nach
                jedem Impuls und nimmt dem Impuls damit die Spitze.
              </p>
              <p>
                Wie empfindlich eine Zone ist, hängt von Hautareal, Haardichte und
                Ihrer persönlichen Schmerzschwelle ab: Achseln und Bikinizone
                reagieren typischerweise deutlicher als Beine oder Arme. Sagen Sie
                uns während der Behandlung jederzeit Bescheid - wir passen die
                Energie an, statt sie durchzuziehen.
              </p>
              <p>
                Eine kleine Zone dauert nur wenige Minuten. Danach können Sie
                direkt weiter durch den Tag; sichtbare Rötungen klingen in der
                Regel innerhalb weniger Stunden ab. Was für Sie realistisch ist,
                klären wir vorab in der Beratung.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Für wen geeignet */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Perfekt für schmerzempfindliche Personen</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Unsere schmerzfreie Methode ist ideal für:
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Erstbehandler',
                beschreibung: 'Noch nie laserieren lassen? Bei uns starten Sie ohne Angst und Schmerzen.',
                icon: Heart,
              },
              {
                title: 'Niedrige Schmerzschwelle',
                beschreibung: 'Empfindliche Haut? Unsere Kühlung macht die Behandlung angenehm.',
                icon: Zap,
              },
              {
                title: 'Große Flächen',
                beschreibung: 'Beine, Rücken oder Brust - auch bei großen Flächen kein Problem.',
                icon: CheckCircle,
              },
            ].map((item, index) => (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/60">{item.beschreibung}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Fragen zur schmerzfreien Behandlung</h2>
          </div>
          
          <div className="space-y-4">
            {[
              {
                q: 'Wie angenehm ist die Behandlung?',
                a: 'Unsere 3-Wellenlängen-Technologie mit integrierter Saphir-Kühlung macht die Behandlung für die meisten Kundinnen und Kunden sehr angenehm. Oft wird nur ein leichtes Wärmegefühl wahrgenommen.'
              },
              {
                q: 'Brauche ich eine Betäubungscreme?',
                a: 'Nein, absolut nicht! Unsere Kühlung ersetzt jede Betäubung. Sie können sofort nach der Behandlung nach Hause gehen.'
              },
              {
                q: 'Funktioniert die schmerzfreie Methode auch bei empfindlicher Haut?',
                a: 'Ja, sie ist perfekt für empfindliche Haut! Die Kühlung schützt die Haut und verhindert jegliche Irritationen.'
              },
              {
                q: 'Kann ich alle Körperzonen schmerzfrei behandeln lassen?',
                a: 'Ja, grundsätzlich können alle Körperzonen von Gesicht bis Intimbereich besonders schonend behandelt werden. Wie angenehm die Behandlung empfunden wird, hängt aber auch von der Körperzone und der individuellen Empfindlichkeit ab.'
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
        title="Bereit fuer eine besonders angenehme Behandlung?"
        description="Vereinbaren Sie jetzt Ihren Termin und erfahren Sie, wie entspannt dauerhafte Haarentfernung mit moderner Kuehlung sein kann."
        primaryAction={{ label: 'Schmerzfrei beraten lassen', href: 'tel:+4915238228127', kind: 'phone' }}
        secondaryAction={{ label: 'Preise ansehen', href: '/preise' }}
      />
    </>
  )
}
