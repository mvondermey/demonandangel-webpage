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
    'Alexandrit ist eine Wellenlänge (755nm), kein Gerätetyp. Unser 4-Wellenlängen-Diodenlaser gibt 755nm, 808nm, 940nm und 1064nm ab. Der ehrliche Vergleich: was jede Wellenlänge kann, wo sie an ihre Grenze kommt und welche zu Ihrem Hauttyp passt.',
  keywords: [
    'alexandrit laser oder diodenlaser',
    'alexandrit laser frankfurt',
    'alexandrit laser kosten',
    'diodenlaser haarentfernung',
    'diodenlaser frankfurt',
    'nd yag laser haarentfernung',
    '4 wellenlängen laser',
  ],
})

const WA_TEXT = WA_TEXTE['/alexandrit-oder-diodenlaser']
const whatsappHref = waHref(WA_TEXT)

const wellenlaengen = [
  {
    nm: '755nm',
    name: 'Alexandrit-Wellenlänge',
    herkunft: 'Benannt nach dem Alexandrit-Kristall, der sie klassisch erzeugt.',
    farbe: 'text-demon-700',
    staerke: 'Die höchste Melanin-Aufnahme der vier — spricht feines und helleres Haar am besten an.',
    grenze: 'Wirkt am oberflächlichsten und erreicht tief liegende Haarwurzeln schlechter. Die hohe Melanin-Aufnahme macht sie auf gebräunter und dunkler Haut zugleich riskanter.',
    tiefe: 'Oberflächlich',
    hauttyp: 'Heller Hauttyp (I–III)',
    haar: 'Fein, hell, oberflächlich liegend',
    beiUns: 'Eine der vier Wellenlängen unseres Diodenlasers.',
  },
  {
    nm: '808nm',
    name: 'Klassische Diodenlaser-Wellenlänge',
    herkunft: 'Nicht nach einem Kristall benannt, sondern nach der Bauart — weil es keinen Kristall gibt: 808nm entsteht direkt in einem Halbleiter auf Galliumarsenid-Basis.',
    farbe: 'text-purple-700',
    staerke: 'Der Allrounder und Branchenstandard: dringt deutlich tiefer ein als 755nm und deckt die meisten Haar- und Hauttypen ab.',
    grenze: 'Bei sehr hellem Flaum schwächer als 755nm, bei sehr dunkler Haut vorsichtiger zu dosieren als 1064nm.',
    tiefe: 'Tief',
    hauttyp: 'Hell bis mittel (I–IV)',
    haar: 'Mittelstark bis kräftig',
    beiUns: 'Eine der vier Wellenlängen unseres Diodenlasers.',
  },
  {
    nm: '940nm',
    name: 'Zusätzliche Dioden-Wellenlänge',
    herkunft: 'Wie 808nm ohne Kristallnamen — sie entsteht ebenfalls direkt in einer Laserdiode.',
    farbe: 'text-fuchsia-700',
    staerke: 'Liegt zwischen 808nm und 1064nm: dringt tiefer ein als 808nm und wird vom Hautpigment weniger aufgenommen — eine zusätzliche Abstufung für mittlere bis dunklere Hauttypen.',
    grenze: 'Bei sehr hellem Flaum schwächer als 755nm und 808nm.',
    tiefe: 'Tief',
    hauttyp: 'Mittel bis dunkler (III–V)',
    haar: 'Mittelstark bis kräftig',
    beiUns: 'Eine der vier Wellenlängen unseres Diodenlasers.',
  },
  {
    nm: '1064nm',
    name: 'Nd:YAG-Wellenlänge',
    herkunft: 'Benannt nach dem Nd:YAG-Kristall — Neodym-dotierter Yttrium-Aluminium-Granat.',
    farbe: 'text-angel-700',
    staerke: 'Die größte Eindringtiefe der vier und die geringste Melanin-Aufnahme — dadurch die Wahl für dunklere Hauttypen und für tief liegende Haare.',
    grenze: 'Braucht mehr Energie, wird deshalb oft als spürbarer beschrieben; feines helles Haar spricht schlechter an.',
    tiefe: 'Am tiefsten',
    hauttyp: 'Mittel bis dunkel (IV–VI)',
    haar: 'Kräftig, dunkel, tief liegend',
    beiUns: 'Eine der vier Wellenlängen unseres Diodenlasers.',
  },
]

const entscheidung = [
  {
    fall: 'Helle Haut, dunkles Haar',
    empfehlung: '755nm (Alexandrit-Wellenlänge) führt, 808nm ergänzt',
    warum: 'Der klassische Idealfall: viel Kontrast zwischen Haar und Haut, wenig Energie nötig.',
  },
  {
    fall: 'Helle Haut, feines oder helleres Haar',
    empfehlung: '755nm (Alexandrit-Wellenlänge)',
    warum: 'Feines Haar enthält wenig Pigment — hier zählt die Wellenlänge mit der höchsten Melanin-Aufnahme.',
  },
  {
    fall: 'Mittlerer Hauttyp, kräftiges Haar',
    empfehlung: '808nm (klassische Diodenlaser-Wellenlänge)',
    warum: 'Guter Kompromiss aus Eindringtiefe und Sicherheitsabstand zum Hautpigment.',
  },
  {
    fall: 'Dunkler Hauttyp (V–VI)',
    empfehlung: '1064nm (Nd:YAG-Wellenlänge)',
    warum: 'Wird vom Hautpigment am wenigsten aufgenommen — deshalb die Wellenlänge der Wahl, wenn Haut und Haar wenig Kontrast haben.',
  },
  {
    fall: 'Frisch gebräunte Haut',
    empfehlung: 'Zuerst warten — unabhängig von der Wellenlänge',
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
        text: 'Die Frage vergleicht eigentlich zwei Wellenlängen, keine zwei Gerätetypen. 755nm — nach dem Alexandrit-Kristall benannt — nimmt Melanin am stärksten auf und spricht feineres, helleres Haar auf heller Haut am besten an. 808nm dringt tiefer ein und ist der Allrounder für mittlere Haut- und Haartypen. Bei uns stellt sich die Entweder-oder-Frage nicht: Unser 4-Wellenlängen-Diodenlaser gibt 755nm, 808nm, 940nm und 1064nm ab, die passende Wellenlänge wird nach Hauttyp und Haarstruktur gewählt.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was ist ein 4-Wellenlängen-Laser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ein 4-Wellenlängen-Diodenlaser vereint 755nm (Alexandrit-Wellenlänge), 808nm, 940nm und 1064nm (Nd:YAG-Wellenlänge) in einem Gerät. Dadurch lässt sich die Wellenlänge an Hauttyp, Haarstärke und Körperregion anpassen, statt jede Zone mit derselben Einstellung zu behandeln. Genau mit dieser Technik arbeiten wir — es ist ein Gerät, nicht vier.',
      },
    },
    {
      '@type': 'Question',
      name: 'Warum heißt 808nm einfach „Diodenlaser“ und die anderen tragen Kristallnamen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Weil 755nm und 1064nm nach dem Kristall benannt sind, der sie klassisch erzeugt — Alexandrit beziehungsweise Neodym-YAG. Für 808nm gibt es keinen solchen Kristall: Diese Wellenlänge ist die Eigenemission eines Halbleiters auf Galliumarsenid-Basis. Sie trägt deshalb keinen Materialnamen, sondern nur die Bauart im Namen — ebenso wie 940nm. In einem 4-Wellenlängen-Diodenlaser ist die Bezeichnung doppelt missverständlich, weil dort alle vier Wellenlängen aus Laserdioden stammen — nicht nur die 808nm.',
      },
    },
    {
      '@type': 'Question',
      name: 'Haben Sie einen Alexandrit-Laser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Wir haben keinen separaten Alexandrit-Laser, sondern einen 4-Wellenlängen-Diodenlaser, der unter anderem 755nm abgibt — genau die Wellenlänge, die klassisch mit dem Alexandrit-Laser verbunden wird. Der Unterschied liegt in der Lichtquelle: Ein klassisches Alexandrit-Gerät erzeugt die 755nm über einen Kristall, unseres über Laserdioden. Auf der Haut wirkt die Wellenlänge, und die ist dieselbe.',
      },
    },
    {
      '@type': 'Question',
      name: 'Welcher Laser eignet sich für dunkle Haut?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die Nd:YAG-Wellenlänge mit 1064nm. Sie wird vom Pigment in der Haut am wenigsten aufgenommen und dringt am tiefsten ein — deshalb gilt sie für dunklere Hauttypen (Fitzpatrick IV–VI) als die sicherste Wahl. Sie ist eine der vier Wellenlängen unseres Diodenlasers, es braucht dafür also kein zweites Gerät. Vor der ersten Behandlung machen wir ein Probefeld.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ist der Alexandrit-Laser schmerzhafter als ein Diodenlaser?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Das Empfinden hängt mehr von Energie, Kühlung und Körperregion ab als von der Wellenlänge. 1064nm braucht die höchste Energie und wird deshalb häufig als am spürbarsten beschrieben. Alle unsere Behandlungen laufen mit Kontaktkühlung.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kostet eine Alexandrit-Behandlung bei Ihnen mehr als eine Diodenlaser-Behandlung?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nein. Unsere Preise richten sich nach der behandelten Zone, nicht nach der Wellenlänge — schon deshalb, weil alle vier Wellenlängen aus demselben Gerät kommen. Welche zum Einsatz kommt, entscheidet die Behandlerin nach Hauttyp und Haarstruktur, ohne Aufpreis.',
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
        description="Die Frage klingt nach zwei Geräten — tatsächlich sind es Wellenlängen. Unser Diodenlaser gibt alle vier aus: 755nm (die Alexandrit-Wellenlänge), 808nm, 940nm und 1064nm. Hier steht, was jede kann, wo sie an ihre Grenze kommt und welche zu Ihrem Hauttyp passt."
        highlights={['Ein Diodenlaser, vier Wellenlängen — 755 / 808 / 940 / 1064nm', 'Alexandrit ist bei uns eine Wellenlänge, kein zweites Gerät', 'Auswahl nach Hauttyp, ohne Aufpreis']}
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
                  &bdquo;Alexandrit oder Diode?&ldquo; klingt nach einer Entscheidung zwischen zwei Geräten. Tatsächlich ist{' '}
                  <strong className="text-white">Alexandrit eine Wellenlänge, kein Gerätetyp</strong> — nämlich 755nm. Und
                  welche Wellenlänge wirkt, entscheidet nicht der Hersteller, sondern{' '}
                  <strong className="text-white">Ihr Hauttyp und Ihre Haarstruktur</strong>.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-white/80">
              <p>
                <strong className="text-white">Bei uns müssen Sie deshalb nicht wählen.</strong> Wir arbeiten mit einem{' '}
                <strong className="text-white">4-Wellenlängen-Diodenlaser</strong>: Ein Gerät — und darin{' '}
                <strong className="text-white">755nm (die Alexandrit-Wellenlänge), 808nm, 940nm und 1064nm</strong>. Die Wellenlänge
                wird an Sie angepasst, nicht Sie an das Gerät.
              </p>
              <p className="text-white/70">
                Was das konkret heißt, steht in der Tabelle darunter. Und wenn Sie unsicher sind, welcher Fall Sie sind:
                Schreiben Sie uns vorab per WhatsApp — die Einschätzung kostet nichts, und die Erstberatung ist bei Ihrer ersten Behandlung inklusive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Die vier Wellenlängen */}
      <section className="bg-white/5 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="section-heading">Die vier Wellenlängen im ehrlichen Vergleich</h2>
            <p className="text-white/60">Jede hat eine Stärke — und jede hat eine Grenze. Beides steht hier. Alle vier kommen bei uns aus einem Gerät.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {wellenlaengen.map((w) => (
              <div key={w.nm} className="card">
                <div className={`mb-1 text-4xl font-bold ${w.farbe}`}>{w.nm}</div>
                <h3 className="mb-2 text-xl font-semibold text-white">{w.name}</h3>
                <p className="mb-4 text-sm text-white/60">{w.herkunft}</p>

                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-white/50">Stärke</p>
                <p className="mb-4 text-white/80">{w.staerke}</p>

                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-white/50">Grenze</p>
                <p className="mb-4 text-white/70">{w.grenze}</p>

                <div className="space-y-2 border-t border-white/10 pt-4 text-sm text-white/70">
                  <p><span className="text-white/50">Eindringtiefe:</span> {w.tiefe}</p>
                  <p><span className="text-white/50">Hauttyp:</span> {w.hauttyp}</p>
                  <p><span className="text-white/50">Haar:</span> {w.haar}</p>
                  <p className="pt-2 font-medium text-purple-700">{w.beiUns}</p>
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
              sondern <strong className="text-white">dieselben Wellenlängen in unterschiedlichen Gehäusen</strong>:
              Alexandrit-Systeme arbeiten mit 755nm, Diodensysteme mit 808nm, Nd:YAG-Systeme mit 1064nm — und moderne
              Multi-Wellenlängen-Diodenlaser wie unserer geben mehrere davon aus einem Gerät ab.
            </p>

            <div className="card border-purple-500/25 bg-purple-600/5">
              <h3 className="mb-3 text-xl font-semibold text-white">
                Damit es keine Missverständnisse gibt: Was bei uns im Behandlungsraum steht
              </h3>
              <p className="mb-4">
                Wir haben <strong className="text-white">keinen separaten Alexandrit-Laser</strong> und keine vier Geräte.
                Wir haben <strong className="text-white">einen 4-Wellenlängen-Diodenlaser</strong>, der{' '}
                <strong className="text-white">755nm, 808nm, 940nm und 1064nm</strong> abgibt — 755nm ist dabei genau die
                Wellenlänge, die klassisch mit dem Alexandrit-Laser verbunden wird.
              </p>
              <p className="mb-4 text-white/70">
                Der Unterschied ist die Lichtquelle, nicht die Wellenlänge: Ein klassischer Alexandrit-Laser erzeugt seine
                755nm über einen Kristall, ein Nd:YAG-Laser seine 1064nm ebenfalls — unser Gerät erzeugt beide über
                Laserdioden. Auf der Haut wirkt die Wellenlänge, und die ist dieselbe.
              </p>

              <p className="mb-4 text-white/70">
                <strong className="text-white">Nebenbei der Grund für die schiefen Namen:</strong> 755nm und 1064nm heißen
                nach ihrem Kristall. 808nm hat keinen — diese Wellenlänge entsteht direkt in einem
                Halbleiter auf Galliumarsenid-Basis, es gibt also kein Material, nach dem man sie benennen könnte. Deshalb trägt sie
                die Bauart im Namen: „klassische Diodenlaser-Wellenlänge“. Bei einem
                4-Wellenlängen-Diodenlaser ist genau das doppelt schief — dort kommen
                <strong className="text-white"> alle vier</strong> aus Laserdioden, nicht nur die 808nm.
              </p>
              <p className="text-white/70">
                <strong className="text-white">Warum wir das so deutlich sagen:</strong> Wenn Sie nach
                &bdquo;Alexandrit-Laser Frankfurt&ldquo; suchen, sollen Sie vor dem Termin wissen, was Sie bei uns erwartet —
                und nicht erst im Behandlungsraum. Ehrlich beraten heißt auch, den eigenen Gerätepark richtig zu benennen.
              </p>
            </div>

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
                    und bei zu viel gefährlich sein. Unser Gerät erkennt per KI-Hauterkennung Haut- und Haartyp und passt die
                    Parameter in Echtzeit an — kontrolliert und verantwortet wird die Einstellung trotzdem vom Menschen.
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
        description="Schreiben Sie uns per WhatsApp — die Erstberatung ist bei Ihrer ersten Behandlung inklusive. Sie bekommen eine ehrliche Einschätzung, welche Wellenlänge bei Ihnen sinnvoll ist und mit wie vielen Sitzungen Sie rechnen sollten."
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
