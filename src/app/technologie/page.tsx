import type { Metadata } from 'next'
import { Shield, Clock, Star, Sparkles } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'

const WA_TEXT = WA_TEXTE['/technologie']

export const metadata: Metadata = createPageMetadata({
  pathname: '/technologie',
  title: 'Diodenlaser 4-Wellenlängen-Technologie',
  description: 'Entdecken Sie die Vorteile der dauerhaften Haarentfernung durch den 4-Wellenlängen-Diodenlaser mit KI-Hauterkennung – eine moderne, effiziente und hautschonende Methode.',
  keywords: ['Diodenlaser', '4-Wellenlängen', 'KI-Hauterkennung', 'Alexandrit-Laser', 'Yag-Laser', 'Haarentfernungstechnologie'],
  openGraph: {
    title: 'Diodenlaser 4-Wellenlängen-Technologie | Demon (And) Angel',
    description: 'Moderne 4-Wellenlängen-Diodenlaser Technologie für eine angenehme und dauerhafte Haarentfernung in Frankfurt.',
    images: ['/images/logo-removebg-preview.png'],
  },
})

const technologieVorteile = [
  {
    icon: Shield,
    title: 'Besonders angenehme Behandlung',
    description: 'Moderste Technologie für eine angenehme Behandlung ohne Schmerzen.',
  },
  {
    icon: Shield,
    title: 'Sicher auch bei gebräunter Haut',
    description: 'Sicher auch bei gebräunter Haut durch unsere 4-Wellenlängen-Technologie.',
  },
  {
    icon: Clock,
    title: 'kürzere Behandlungszeit',
    description: 'Effiziente Behandlung durch moderne Laser-Technologie.',
  },
  {
    icon: Clock,
    title: 'kürzere Abstände zwischen einzelnen Behandlungen',
    description: 'Weniger Zeit zwischen einzelnen Behandlungen erforderlich.',
  },
  {
    icon: Star,
    title: 'weniger Behandlungen im Vergleich zu anderen Methoden',
    description: 'Im Vergleich zu anderen Methoden weniger Sitzungen nötig.',
  },
  {
    icon: Sparkles,
    title: 'helle, graue, rote und feine Haare können behandelt werden',
    description: 'Alle Haarfarben und -typen können erfolgreich behandelt werden.',
  },
]

export default function TechnologiePage() {
  return (
    <>
      <MarketingHero
        eyebrow="So arbeitet unsere Technik"
        title="Diodenlaser 4-Wellenlängen-Technologie"
        description="Unsere Technologie kombiniert 755nm, 808nm, 940nm und 1064nm, um unterschiedliche Haar- und Hauttypen gezielt, schonend und effizient zu behandeln. Die KI-Hauterkennung passt die Laser-Parameter in Echtzeit an Ihren Haut- und Haartyp an."
        highlights={['755 + 808 + 940 + 1064nm', 'KI-Hauterkennung', 'Kühlung bis −36 °C']}
        primaryAction={{ label: 'Beratung per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[
          { label: 'Alexandrit oder Diodenlaser?', href: '/alexandrit-oder-diodenlaser' },
          { label: 'Preise ansehen', href: '/preise' },
        ]}
        align="center"
      />

      {/* Technologie Erklärung */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-white/70 mb-8">
              Unsere innovative Technologie (Haarentfernungstechnologie) kombiniert vier wirksame Laser-Wellenlängen, die alle Bereiche der Haarwurzel in den verschiedenen Tiefen der Haut ansprechen.
            </p>
            <p className="text-xl text-white/70 mb-8">
              Unser Gerät, der Alix BlueIce Smart KI, arbeitet mit einer KI-Hauterkennung (KI Smart Scanner 2.0): Sie erkennt Ihren Haut- und Haartyp und passt die Laser-Parameter in Echtzeit an. Dazu kommt eine Kontaktkühlung bis −36 °C – Ultraschallgel ist dabei nicht mehr nötig. Das Gerät ist für die Hauttypen Fitzpatrick I–VI geeignet.
            </p>
            <figure className="mb-8 mx-auto max-w-sm">
              <picture>
                <source srcSet="/images/alix-blueice-studio.webp" type="image/webp" />
                <img
                  src="/images/alix-blueice-studio.jpg"
                  alt="Der Alix BlueIce Smart KI Diodenlaser in unserem Studio in der Europa-Allee, Frankfurt"
                  width={720}
                  height={1280}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl"
                />
              </picture>
              <figcaption className="mt-3 text-center text-sm text-white/50">
                Unser Alix BlueIce Smart KI – seit September 2026 im Studio.
              </figcaption>
            </figure>
            <p className="text-xl text-white/70 mb-8">
              Mit der Kombination aus Alexandrit, Dioden- und Yag-Laser können nun selbst hellere oder dünnere Haare, die bisher nur schwer oder gar nicht zu entfernen waren, erfolgreich behandelt werden.
            </p>
            <p className="text-xl text-white/70 mb-8">
              Unser 4-Wellenlängen-Diodenlaser bietet Ihnen eine schnelle und schmerzfreie Behandlung – hautschonend durch Kühlung bis −36 °C und mit besserem Hautschutz als herkömmliche Systeme. Die Wellenlängen von 755nm, 808nm, 940nm und 1064nm sind jeweils speziell auf verschiedene Haartypen und Hautfarben abgestimmt.
            </p>
            <p className="text-xl text-white/70 mb-8">
              Die Alexandrit-Wellenlänge eignet sich besonders für helles und dünnes Haar, die Diodenlaser-Wellenlänge 808nm ist eine klassische Lösung für mittlere Haarstärken, 940nm ergänzt sie als zusätzliche Stufe zwischen 808nm und 1064nm, und die Yag-Wellenlänge bietet eine fokussierte Lösung für dunklere Hauttypen.
            </p>
            <p className="text-xl text-white/70">
              Verabschieden Sie sich von lästigen Haaren an Armen, Beinen oder im Intimbereich und genießen Sie seidig glatte Haut nach nur 4 bis 6 Anwendungen. Mit dem 4-Wellenlängen-Diodenlaser erreichen Sie ein ganzheitliches und dauerhaftes Ergebnis der Haarentfernung. Entdecken Sie die Vorteile unserer innovativen Technologie und lassen Sie sich von uns begeistern.
            </p>
          </div>
        </div>
      </section>

      {/* Wellenlängen Detail */}
      <section className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-heading">Die vier Wellenlängen im Detail</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6">
              <div className="card text-center">
                <div className="text-4xl font-bold text-demon-700 mb-2">755nm</div>
                <h3 className="text-xl font-semibold text-white mb-2">Alexandrit</h3>
                <p className="text-white/60">Ideal für helles und dünnes Haar</p>
              </div>
              <div className="card text-center">
                <div className="text-4xl font-bold text-purple-700 mb-2">808nm</div>
                <h3 className="text-xl font-semibold text-white mb-2">Diodenlaser</h3>
                <p className="text-white/60">Klassische Lösung für mittlere Haarstärken</p>
              </div>
              <div className="card text-center">
                <div className="text-4xl font-bold text-fuchsia-700 mb-2">940nm</div>
                <h3 className="text-xl font-semibold text-white mb-2">Diodenlaser</h3>
                <p className="text-white/60">Zusätzliche Stufe zwischen 808nm und 1064nm</p>
              </div>
              <div className="card text-center">
                <div className="text-4xl font-bold text-angel-700 mb-2">1064nm</div>
                <h3 className="text-xl font-semibold text-white mb-2">Yag-Laser</h3>
                <p className="text-white/60">Perfekt für dunklere Hauttypen</p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/images/laser-epilation.jpg" 
                alt="4-Wellenlängen-Diodenlaser Technologie"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vorteile der Methode */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-heading">Vorteile der 4-Wellenlängen-Diodenlaser-Methode</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologieVorteile.map((vorteil) => (
              <div key={vorteil.title} className="card group hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-demon-500 to-angel-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <vorteil.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{vorteil.title}</h3>
                <p className="text-white/60">{vorteil.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Haarwachstumsphasen - Warum 4 Behandlungen */}
      <section className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-heading">Warum sind 4 bis 6 Behandlungen nötig?</h2>
            <p className="text-white/60 max-w-3xl mx-auto">
              Der Haarwuchs durchläuft drei Phasen. Der Laser kann nur Haare in der aktiven Wachstumsphase behandeln.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="card text-center">
              <div className="text-4xl font-bold text-green-400 mb-4">1</div>
              <h3 className="text-xl font-semibold text-white mb-2">Anagenphase</h3>
              <p className="text-white/60">Aktive Wachstumsphase - hier wirkt der Laser am effektivsten (20-30% der Haare)</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-4">2</div>
              <h3 className="text-xl font-semibold text-white mb-2">Katagenphase</h3>
              <p className="text-white/60">Übergangsphase - das Haar löst sich von der Wurzel</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-red-400 mb-4">3</div>
              <h3 className="text-xl font-semibold text-white mb-2">Telogenphase</h3>
              <p className="text-white/60">Ruhephase - das Haar fällt aus, neues Haar wächst nach</p>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-white/70 max-w-2xl mx-auto">
              Da sich nicht alle Haare gleichzeitig in der Wachstumsphase befinden, sind mehrere Sitzungen im Abstand von 4-8 Wochen notwendig, um alle Haarwurzeln dauerhaft zu deaktivieren.
            </p>
          </div>
        </div>
      </section>

      <PageCTA
        title="Technologie verstehen und passend beraten lassen"
        description="Wenn Sie wissen möchten, welche Wellenlängen und Einstellungen für Ihren Haut- und Haartyp sinnvoll sind, beraten wir Sie persönlich in Frankfurt."
        primaryAction={{ label: 'Beratung per WhatsApp', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[{ label: 'Kontakt aufnehmen', href: '/kontakt' }]}
      />
    </>
  )
}
