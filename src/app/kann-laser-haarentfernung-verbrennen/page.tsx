import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Shield, AlertTriangle, Snowflake, ScanLine, Sun } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'

export const metadata: Metadata = createPageMetadata({
  pathname: '/kann-laser-haarentfernung-verbrennen',
  title: 'Kann Laser-Haarentfernung die Haut verbrennen?',
  openGraph: { title: 'Kann Laser-Haarentfernung die Haut verbrennen? | Demon (And) Angel' },
  description: 'Verbrennungen entstehen durch frische Bräune, falsche Wellenlänge oder zu viel Energie. So vermeiden wir diese drei Ursachen: KI-Hauterkennung, 4 Wellenlängen, Kühlung bis −36 °C.',
  keywords: ['verbrennung laser haarentfernung', 'laser haarentfernung verbrennung', 'laser verbrennung haut', 'laser haarentfernung risiken', 'laser haarentfernung nebenwirkungen'],
})

const WA_TEXT = WA_TEXTE['/kann-laser-haarentfernung-verbrennen']
const whatsappHref = waHref(WA_TEXT)

const URSACHEN = [
  {
    icon: Sun,
    titel: 'Frische Bräune',
    ursache: 'Gebräunte Haut enthält viel Melanin. Der Laser erwärmt dann nicht nur das Haar, sondern auch die Haut.',
    bei_uns: 'Wir behandeln nicht auf frischer Bräune. Vor jeder Sitzung prüfen wir die Haut und sagen Ihnen ehrlich, wenn wir warten müssen.',
  },
  {
    icon: ScanLine,
    titel: 'Falsche Wellenlänge für den Hauttyp',
    ursache: 'Eine Wellenlänge, die für helle Haut gedacht ist, belastet dunkle Haut stärker.',
    bei_uns: 'Unser Diodenlaser arbeitet mit vier Wellenlängen (755, 808, 940 und 1064 nm). Für dunkle Hauttypen steht die 1064-nm-Wellenlänge bereit.',
  },
  {
    icon: Shield,
    titel: 'Zu viel Energie',
    ursache: 'Ist die Laserenergie zu hoch eingestellt, überhitzt die Haut.',
    bei_uns: 'Die KI-Hauterkennung erkennt Ihren Haut- und Haartyp und passt die Laser-Parameter in Echtzeit an.',
  },
]

const FAQ = [
  {
    q: 'Kann ich mich bei der Laser-Haarentfernung verbrennen?',
    a: 'Verbrennungen sind bei der Laser-Haarentfernung selten und haben fast immer eine von drei Ursachen: frische Bräune, eine Wellenlänge, die nicht zum Hauttyp passt, oder zu hohe Energie. Genau diese drei Punkte prüfen wir vor jeder Sitzung.',
  },
  {
    q: 'Ist eine Rötung nach der Behandlung eine Verbrennung?',
    a: 'Nein. Eine leichte Rötung und kleine Schwellungen um die Haarwurzeln sind eine normale Reaktion der Haut und klingen in der Regel innerhalb weniger Stunden bis etwa zwei Tagen ab. Bläschen, starkes Brennen oder Krusten sind nicht normal – melden Sie sich dann bitte sofort bei uns.',
  },
  {
    q: 'Ich habe dunkle Haut. Ist das Risiko bei mir höher?',
    a: 'Dunkle Haut braucht die richtige Wellenlänge. Mit 1064 nm und der KI-Hauterkennung behandeln wir die Hauttypen Fitzpatrick I–VI. In der Beratung schauen wir uns Ihre Haut vorher an.',
  },
  {
    q: 'Was muss ich vor dem Termin beachten?',
    a: 'Mindestens 4 Wochen vorher kein Sonnenbad, kein Solarium und kein Selbstbräuner. Rasieren Sie die Zone 1–2 Tage vor dem Termin. Lichtempfindlich machende Medikamente (z. B. bestimmte Antibiotika) nennen Sie uns bitte in der Beratung.',
  },
  {
    q: 'Was mache ich nach der Behandlung?',
    a: 'Zwei Wochen lang die behandelten Stellen vor Sonne schützen (LSF 50+), kein Solarium, keine Peelings. 24 Stunden kein Sport, keine Sauna und keine heißen Bäder.',
  },
]

export default function VerbrennungSeite() {
  return (
    <>
      <MarketingHero
        eyebrow="Die häufigste Sorge vor dem ersten Termin"
        title="Kann Laser-Haarentfernung die Haut verbrennen?"
        description="Die ehrliche Antwort: Ja, wenn die Haut frisch gebräunt ist, die Wellenlänge nicht zum Hauttyp passt oder die Energie zu hoch ist. Hier sehen Sie, wie wir jede dieser drei Ursachen vermeiden – und woran Sie eine normale Hautreaktion erkennen."
        highlights={['Drei Ursachen – drei Schutzmaßnahmen', 'KI-Hauterkennung + 4 Wellenlängen', 'Kontaktkühlung bis −36 °C']}
        primaryAction={{ label: 'Haut kostenlos einschätzen lassen', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
      />

      {/* Kurzantwort */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="card bg-gradient-to-br from-demon-600/10 to-angel-600/10">
            <h2 className="text-2xl font-bold text-white mb-4">Die Kurzantwort</h2>
            <p className="text-white/80 text-lg">
              Eine Verbrennung entsteht, wenn die Haut zu viel Laserenergie aufnimmt. Das passiert nicht zufällig,
              sondern hat <strong className="text-white">drei klare Ursachen</strong>. Wer sie kennt und vor jeder
              Sitzung prüft, hält das Risiko gering – bei uns schmerzfrei und ohne Betäubung.
            </p>
          </div>
        </div>
      </section>

      {/* Drei Ursachen */}
      <section className="py-16 bg-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Die drei Ursachen – und was wir dagegen tun</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {URSACHEN.map((u) => (
              <div key={u.titel} className="card">
                <u.icon className="h-10 w-10 text-orange-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{u.titel}</h3>
                <p className="text-white/70 mb-4">
                  <AlertTriangle className="h-4 w-4 text-orange-400 inline mr-2" />
                  {u.ursache}
                </p>
                <p className="text-white/80 pt-4 border-t border-white/10">
                  <CheckCircle className="h-4 w-4 text-green-400 inline mr-2" />
                  <strong className="text-white">Bei uns:</strong> {u.bei_uns}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kühlung */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="card flex items-start gap-4">
            <Snowflake className="h-10 w-10 text-angel-400 flex-shrink-0" />
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">Kühlung bis −36 °C</h2>
              <p className="text-white/80">
                Die Kontaktkühlung senkt die Hauttemperatur unmittelbar vor und nach jedem Impuls. Die Energie
                erreicht die Haarwurzel, die Hautoberfläche bleibt kühl. Deshalb brauchen Sie bei uns keine Betäubung.
                Mehr dazu auf unserer Seite zur <Link href="/technologie" className="text-purple-400 hover:text-purple-300 underline">Technologie</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Normal oder nicht */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Normale Hautreaktion oder Warnsignal?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">✅ Normal nach der Behandlung</h3>
              <ul className="space-y-2 text-white/70">
                <li>• Leichte Rötung</li>
                <li>• Kleine Schwellungen um die Haarwurzeln</li>
                <li>• Wärmegefühl wie nach einem Sonnentag</li>
                <li>• Klingt in der Regel nach wenigen Stunden bis etwa zwei Tagen ab</li>
              </ul>
            </div>
            <div className="card bg-gradient-to-br from-orange-600/10 to-red-600/10 border-orange-500/20">
              <h3 className="text-xl font-bold text-white mb-4">⚠️ Nicht normal – bitte sofort melden</h3>
              <ul className="space-y-2 text-white/70">
                <li>• Bläschen</li>
                <li>• Starkes, anhaltendes Brennen</li>
                <li>• Krusten oder nässende Stellen</li>
                <li>• Dunkle oder helle Flecken</li>
              </ul>
              <p className="text-white/80 mt-4 text-sm">
                Schreiben Sie uns per WhatsApp mit einem Foto – wir antworten persönlich.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bräune-Verweis */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="card bg-gradient-to-br from-orange-600/10 to-red-600/10 border-orange-500/20">
            <h2 className="text-2xl font-bold text-white mb-3">Gerade aus dem Urlaub zurück?</h2>
            <p className="text-white/80">
              Frische Bräune ist die häufigste Ursache für Hautreizungen beim Lasern. Welche Wartezeiten gelten,
              lesen Sie auf unserer Seite{' '}
              <Link href="/laser-haarentfernung-bei-gebraeunter-haut" className="text-purple-400 hover:text-purple-300 underline">
                Laser-Haarentfernung bei gebräunter Haut
              </Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-heading">Häufige Fragen</h2>
          </div>

          <div className="space-y-4">
            {FAQ.map((faq) => (
              <div key={faq.q} className="card">
                <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-white/70">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Unsicher, ob Ihre Haut geeignet ist? Fragen Sie uns vorher."
        description="Schreiben Sie uns Ihren Hauttyp, die gewünschte Zone und ob Sie zuletzt in der Sonne waren. Sie bekommen eine ehrliche Einschätzung und, wenn es passt, gleich einen Terminvorschlag."
        primaryAction={{ label: 'Haut per WhatsApp einschätzen lassen', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
      />
    </>
  )
}
