import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, AlertTriangle, Info, Scale, Sparkles } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'
import { MIN_PREIS, eur } from '@/lib/prices'

export const metadata: Metadata = createPageMetadata({
  pathname: '/alexandrit-oder-diodenlaser',
  title: 'Alexandrit oder Diodenlaser? Der ehrliche Vergleich',
  description:
    'Alexandrit (755nm), Diodenlaser (810nm) oder Nd:YAG (1064nm) — welcher Laser passt zu Ihrem Hauttyp und Ihrem Haar? Der Vergleich, die Grenzen jeder Wellenlänge und warum wir uns nicht entscheiden müssen.',
  keywords: [
    'alexandrit laser oder diodenlaser',
    'alexandrit laser frankfurt',
    'alexandrit laser kosten',
    'diodenlaser haarentfernung',
    'diodenlaser frankfurt',
    'nd yag laser haarentfernung',
    '3 wellenlängen laser',
  ],
})

const WA_TEXT = WA_TEXTE['/alexandrit-oder-diodenlaser']
const whatsappHref = waHref(WA_TEXT)

const wellenlaengen = [
  {
    nm: '755nm',
    name: 'Alexandrit',
    farbe: 'text-demon-700',
    staerke: 'Sehr hohe Melanin-Aufnahme — spricht feines und helleres Haar am besten an.',
    grenze: 'Genau diese hohe Aufnahme macht sie auf gebräunter und dunkler Haut riskanter.',
    hauttyp: 'Heller Hauttyp (I–III)',
    haar: 'Fein bis mittel',
  },
  {
    nm: '810nm',
    name: 'Diodenlaser',
    farbe: 'text-purple-700',
    staerke: 'Der Allrounder: gutes Verhältnis aus Wirkung und Eindringtiefe, deshalb der Standard in den meisten Studios.',
    grenze: 'Bei sehr hellem Flaum schwächer als Alexandrit, bei sehr dunkler Haut vorsichtiger zu dosieren als Nd:YAG.',
    hauttyp: 'Hell bis mittel (I–IV)',
    haar: 'Mittel bis kräftig',
  },
  {
    nm: '1064nm',
    name: 'Nd:YAG',
    farbe: 'text-angel-700',
    staerke: 'Dringt am tiefsten ein und wird vom Hautpigment am wenigsten aufgenommen — die sicherste Wellenlänge für dunkle Hauttypen.',
    grenze: 'Braucht mehr Energie, wird deshalb oft als spürbarer beschrieben; feines helles Haar spricht schlechter an.',
    hauttyp: 'Mittel bis dunkel (IV–VI)',
    haar: 'Kräftig, dunkel',
  },
]

const entscheidung = [
  {
    fall: 'Helle Haut, dunkles Haar',
    empfehlung: 'Alexandrit (755nm) führt, Diode ergänzt',
    warum: 'Der klassische Idealfall: viel Kontrast zwischen Haar und Haut, wenig Energie nötig.',
  },
  {
    fall: 'Helle Haut, feines oder helleres Haar',
    empfehlung: 'Alexandrit (755nm)',
    warum: 'Feines Haar enthält wenig Pigment — hier zählt die Wellenlänge mit der höchsten Melanin-Aufnahme.',
  },
  {
    fall: 'Mittlerer Hauttyp, kräftiges Haar',
    empfehlung: 'Diodenlaser (810nm)',
    warum: 'Guter Kompromiss aus Eindringtiefe und Sicherheitsabstand zum Hautpigment.',
  },
  {
    fall: 'Dunkler Hauttyp (V–VI)',
    empfehlung: 'Nd:YAG (1064nm)',
    warum: 'Wird vom Hautpigment am wenigsten aufgenommen — deshalb die Wellenlänge der Wahl, wenn Haut und Haar wenig Kontrast haben.',
  },
  {
    fall: 'Frisch gebräunte Haut',
    empfehlung: 'Zuerst warten — unabhängig vom Gerät',
    warum: 'Frische Bräune erhöht das Risiko bei jeder Wellenlänge. Die Wartezeiten stehen auf unserer Seite zu gebräunter Haut.',
  },
  {
    fall: 'Weißes oder graues Haar',
    empfehlung: 'Ehrlich: erst im Probefeld prüfen',
    warum: 'Ohne Pigment im Haar hat der Laser kein Ziel. Wie viel möglich ist, zeigt nur ein Testfeld an Ihnen — kein Prospekt.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Alexandrit oder Diodenlaser — was ist besser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Keiner von beiden ist grundsätzlich besser. Alexandrit (755nm) nimmt Melanin am stärksten auf und spricht feineres, helleres Haar auf heller Haut am besten an. Der Diodenlaser (810nm) dringt tiefer ein und ist der Allrounder für mittlere Haut- und Haartypen. Entscheidend ist die Kombination aus Ihrem Hauttyp und Ihrer Haarstruktur — nicht der Gerätename.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was ist ein 3-Wellenlängen-Laser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ein 3-Wellenlängen-Laser vereint 755nm (Alexandrit), 810nm (Diode) und 1064nm (Nd:YAG) in einem Handstück. Dadurch lässt sich die Wellenlänge an Hauttyp, Haarstärke und Körperregion anpassen, statt jede Zone mit derselben Einstellung zu behandeln. Wir arbeiten mit dieser Technik.',
      },
    },
    {
      '@type': 'Question',
      name: 'Welcher Laser eignet sich für dunkle Haut?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nd:YAG mit 1064nm. Diese Wellenlänge wird vom Pigment in der Haut am wenigsten aufgenommen und dringt am tiefsten ein — deshalb gilt sie für dunklere Hauttypen (Fitzpatrick IV–VI) als die sicherste Wahl. Vor der ersten Behandlung machen wir ein Probefeld.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ist der Alexandrit-Laser schmerzhafter als ein Diodenlaser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Das Empfinden hängt mehr von Energie, Kühlung und Körperregion ab als von der Wellenlänge. Nd:YAG braucht die höchste Energie und wird deshalb häufig als am spürbarsten beschrieben. Alle unsere Behandlungen laufen mit Kontaktkühlung.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kostet eine Alexandrit-Behandlung bei Ihnen mehr als eine Diodenlaser-Behandlung?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nein. Unsere Preise richten sich nach der behandelten Zone, nicht nach der Wellenlänge. Welche Wellenlänge zum Einsatz kommt, entscheidet die Behandlerin nach Hauttyp und Haarstruktur — ohne Aufpreis.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ist IPL dasselbe wie ein Laser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nein. IPL ist eine gebündelte Blitzlampe mit breitem Lichtspektrum, ein Laser arbeitet mit genau einer Wellenlänge. Die gezielte Wellenlänge lässt sich enger auf Haut- und Haartyp abstimmen. Wir arbeiten ausschließlich mit Laser.',
      },
    },
  ],
}

export default function AlexandritOderDiodenlaserSeite() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <MarketingHero
        eyebrow="Entscheidungshilfe vor der Studiowahl"
        title="Alexandrit oder Diodenlaser?"
        description="755nm, 810nm oder 1064nm — welche Wellenlänge zu Ihnen passt, hängt von Ihrem Hauttyp und Ihrer Haarstruktur ab. Hier steht, was jede Wellenlänge kann, wo sie an ihre Grenze kommt, und warum wir uns nicht für eine entscheiden müssen."
        highlights={['Alle drei Wellenlängen in einem Gerät', 'Auswahl nach Hauttyp, nicht nach Gerätename', 'Probefeld vor der ersten Behandlung']}
        primaryAction={{ label: 'Hauttyp kostenlos einschätzen lassen', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[
          { label: 'Unsere Technologie', href: '/technologie' },
          { label: 'Preise ansehen', href: '/preise' },
        ]}
      />

      {/* Kurzantwort */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="card border-purple-500/20 bg-gradient-to-br from-purple-600/10 to-fuchsia-600/10">
            <div className="mb-6 flex items-start gap-4">
              <Scale className="h-8 w-8 flex-shrink-0 text-purple-700" />
              <div>
                <h2 className="mb-3 text-2xl font-bold text-white">
                  Die kurze Antwort: Die Frage ist falsch gestellt
                </h2>
                <p className="text-lg text-white/80">
                  &bdquo;Alexandrit oder Diode?&ldquo; klingt nach einer Entscheidung zwischen zwei Geräten. Tatsächlich sind es{' '}
                  <strong className="text-white">zwei Wellenlängen desselben Prinzips</strong> — und welche wirkt, entscheidet
                  nicht der Hersteller, sondern <strong className="text-white">Ihr Hauttyp und Ihre Haarstruktur</strong>.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-white/80">
              <p>
                Studios, die nur eine Wellenlänge im Haus haben, müssen jeden Fall damit lösen. Unser Gerät kombiniert{' '}
                <strong className="text-white">755nm, 810nm und 1064nm</strong> — die Wellenlänge wird also an Sie angepasst,
                nicht Sie an das Gerät.
              </p>
              <p className="text-white/70">
                Was das konkret heißt, steht in der Tabelle darunter. Und wenn Sie unsicher sind, welcher Fall Sie sind:
                Die Erstberatung ist kostenlos, dafür müssen Sie nichts buchen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Die drei Wellenlängen */}
      <section className="bg-white/5 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="section-heading">Die drei Wellenlängen im ehrlichen Vergleich</h2>
            <p className="text-white/60">Jede hat eine Stärke — und jede hat eine Grenze. Beides steht hier.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {wellenlaengen.map((w) => (
              <div key={w.nm} className="card">
                <div className={`mb-1 text-4xl font-bold ${w.farbe}`}>{w.nm}</div>
                <h3 className="mb-4 text-xl font-semibold text-white">{w.name}</h3>

                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-white/50">Stärke</p>
                <p className="mb-4 text-white/80">{w.staerke}</p>

                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-white/50">Grenze</p>
                <p className="mb-4 text-white/70">{w.grenze}</p>

                <div className="space-y-2 border-t border-white/10 pt-4 text-sm text-white/70">
                  <p><span className="text-white/50">Hauttyp:</span> {w.hauttyp}</p>
                  <p><span className="text-white/50">Haar:</span> {w.haar}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-white/50">
            Die Hauttyp-Angaben folgen der Fitzpatrick-Skala (I = sehr hell, VI = sehr dunkel). Sie sind eine Orientierung,
            keine Diagnose — verbindlich ist immer die Einschätzung vor Ort.
          </p>
        </div>
      </section>

      {/* Entscheidungstabelle */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <h2 className="section-heading">Welcher Fall sind Sie?</h2>
            <p className="text-white/60">Suchen Sie Ihre Zeile — die Empfehlung steht daneben.</p>
          </div>

          {/* Mobil: gestapelte Karten - 89 % der organischen Klicks kommen vom Handy (Befund 28.08.),
              eine seitlich scrollende Tabelle waere dort die schlechtere Antwort. */}
          <div className="space-y-4 md:hidden">
            {entscheidung.map((e) => (
              <div key={e.fall} className="card">
                <h3 className="mb-2 text-lg font-semibold text-white">{e.fall}</h3>
                <p className="mb-3 font-semibold text-purple-700">{e.empfehlung}</p>
                <p className="text-white/70">{e.warum}</p>
              </div>
            ))}
          </div>

          <div className="card hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="p-4 text-left text-white">Ihre Ausgangslage</th>
                  <th className="p-4 text-left text-white">Wellenlänge</th>
                  <th className="p-4 text-left text-white">Warum</th>
                </tr>
              </thead>
              <tbody>
                {entscheidung.map((e) => (
                  <tr key={e.fall} className="border-b border-white/5">
                    <td className="p-4 font-semibold text-white">{e.fall}</td>
                    <td className="p-4 text-purple-700">{e.empfehlung}</td>
                    <td className="p-4 text-white/70">{e.warum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card mt-8 border-orange-500/20 bg-orange-600/5">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 flex-shrink-0 text-orange-600" />
              <p className="text-white/80">
                <strong className="text-white">Eine Einschränkung, die wir nicht verschweigen:</strong> Jede dieser Zeilen ist
                eine Orientierung, kein Versprechen. Wie Ihr Haar reagiert, zeigt sich am Probefeld und an der ersten Sitzung —
                deshalb steht am Anfang bei uns ein Gespräch und ein Test, keine Paketunterschrift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gerätenamen einordnen */}
      <section className="bg-white/5 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-10 text-center">
            <h2 className="section-heading">Und was ist mit den Gerätenamen?</h2>
          </div>

          <div className="space-y-6 text-white/80">
            <p>
              Wer nach Laser-Haarentfernung sucht, stößt schnell auf Produktnamen: <em>GentleLASE</em>, <em>GentleMax</em>,{' '}
              <em>Soprano</em>, <em>Ice Laser</em>, <em>3-Wellen-Diodenlaser</em>. Dahinter stecken keine geheimen Verfahren,
              sondern <strong className="text-white">dieselben drei Wellenlängen in unterschiedlichen Gehäusen</strong>:
              Alexandrit-Systeme arbeiten mit 755nm, Diodensysteme mit 810nm (teils mit weiteren Dioden kombiniert),
              Nd:YAG-Systeme mit 1064nm.
            </p>

            <div className="card">
              <div className="mb-4 flex items-start gap-4">
                <Info className="h-6 w-6 flex-shrink-0 text-purple-700" />
                <h3 className="text-xl font-semibold text-white">Drei Dinge entscheiden mehr als der Gerätename</h3>
              </div>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-green-600" />
                  <span>
                    <strong className="text-white">Die Einstellung.</strong> Dasselbe Gerät kann bei zu wenig Energie wirkungslos
                    und bei zu viel gefährlich sein. Die Parameter macht der Mensch, nicht die Maschine.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-green-600" />
                  <span>
                    <strong className="text-white">Die Erfahrung mit Ihrem Hauttyp.</strong> Ein Studio, das täglich helle Haut
                    behandelt, hat für Hauttyp V nicht automatisch die richtige Routine.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-green-600" />
                  <span>
                    <strong className="text-white">Das Probefeld.</strong> Eine kleine Testfläche vorab kostet zehn Minuten und
                    beantwortet mehr als jedes Datenblatt.
                  </span>
                </li>
              </ul>
            </div>

            <p className="text-white/70">
              Deshalb ist die nützlichere Frage nicht &bdquo;welches Gerät?&ldquo;, sondern{' '}
              <strong className="text-white">&bdquo;welche Wellenlänge für meine Haut — und wer stellt sie ein?&ldquo;</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Preis-Klarstellung */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="card">
            <div className="mb-4 flex items-start gap-4">
              <Sparkles className="h-6 w-6 flex-shrink-0 text-angel-700" />
              <h2 className="text-2xl font-bold text-white">Kostet die &bdquo;bessere&ldquo; Wellenlänge mehr?</h2>
            </div>
            <p className="mb-4 text-lg text-white/80">
              Nein. Unsere Preise richten sich nach der <strong className="text-white">behandelten Zone</strong>, nicht nach der
              eingesetzten Wellenlänge — ab {eur(MIN_PREIS)} pro Zone. Welche Wellenlänge sinnvoll ist, entscheidet die
              Behandlerin nach Hauttyp und Haarstruktur, ohne Aufpreis.
            </p>
            <Link href="/preise" className="page-support-link">
              Zur vollständigen Preisliste
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ sichtbar */}
      <section className="bg-white/5 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center">
            <h2 className="section-heading">Häufige Fragen zum Gerätevergleich</h2>
          </div>
          <div className="space-y-4">
            {faqSchema.mainEntity.map((f) => (
              <div key={f.name} className="card">
                <h3 className="mb-3 text-lg font-semibold text-white">{f.name}</h3>
                <p className="text-white/70">{f.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-white/60">
            Ihre Frage steht nicht dabei?{' '}
            <Link href="/faq" className="page-support-link">
              Zu allen häufigen Fragen
            </Link>
          </p>
        </div>
      </section>

      <PageCTA
        title="Sagen Sie uns Ihren Hauttyp — wir sagen Ihnen, was realistisch ist"
        description="Die Erstberatung ist kostenlos und unverbindlich. Sie bekommen eine ehrliche Einschätzung, welche Wellenlänge bei Ihnen sinnvoll ist und mit wie vielen Sitzungen Sie rechnen sollten."
        primaryAction={{ label: 'Beratung per WhatsApp', href: whatsappHref, kind: 'whatsapp' }}
        secondaryAction={{ label: 'Lieber anrufen', href: TEL_HREF, kind: 'phone' }}
        supportingLinks={[
          { label: 'Unsere Technologie im Detail', href: '/technologie' },
          { label: 'Gebräunte Haut: was gilt?', href: '/laser-haarentfernung-bei-gebraeunter-haut' },
          { label: 'Wie viele Sitzungen?', href: '/wie-viele-sitzungen-laser-haarentfernung' },
        ]}
      />
    </>
  )
}
