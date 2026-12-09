/**
 * /llms.txt — Kurzfassung der Website für KI-Assistenten (W-09.12., CEO-Ja 09.12.2026).
 *
 * Wird beim Build ERZEUGT, nicht von Hand gepflegt (Zweit-Review 09.12.):
 * Preise kommen aus prices.ts, Bewertungszahl und Note aus reviews.ts,
 * Telefon aus kontakt.ts. Nie Zahlen hier hart codieren (UWG, siehe reviews.ts).
 * Die Rauchprobe (tools/smoke/check_build.js) prüft die erzeugte Datei.
 */
import { kategorien } from '@/lib/prices'
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/reviews'
import { TELEFON_ANZEIGE } from '@/lib/kontakt'

export const dynamic = 'force-static'

const SITE = 'https://demonandangel.eu'

const MONATE = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
]

const SEITEN: [string, string][] = [
  ['Preise', '/preise/'],
  ['Laser-Haarentfernung Frankfurt', '/laser-haarentfernung-frankfurt/'],
  ['Laser-Haarentfernung für Männer', '/laser-haarentfernung-maenner/'],
  ['Laser-Haarentfernung Intimbereich', '/laser-haarentfernung-intimbereich/'],
  ['Laser-Haarentfernung Offenbach', '/laser-haarentfernung-offenbach/'],
  ['Wie viele Sitzungen sind nötig?', '/wie-viele-sitzungen-laser-haarentfernung/'],
  ['Laser Hair Removal Frankfurt (English)', '/laser-hair-removal-frankfurt/'],
]

function preisZeilen(): string {
  return kategorien
    .map((k) => {
      const zonen = k.zonen
        .map((z) => `${z.zone} ${z.preis}${z.altPreis ? ` (statt ${z.altPreis})` : ''}`)
        .join(' · ')
      return `- ${k.name}: ${zonen}`
    })
    .join('\n')
}

export function GET(): Response {
  const jetzt = new Date()
  const stand = `${MONATE[jetzt.getMonth()]} ${jetzt.getFullYear()}`
  const note = GOOGLE_RATING.toFixed(1).replace('.', ',')

  const text = `# Demon (and) Angel – Laser-Haarentfernung in Frankfurt am Main

> Demon (and) Angel ist ein Studio für dauerhafte Laser-Haarentfernung in Frankfurt am Main, Europaviertel (Europa-Allee 41-43, 60327 Frankfurt, beim Skyline Plaza). Schmerzfrei mit 4-Wellenlängen-Diodenlaser, NiSV-zertifiziert, für alle Hauttypen, für Frauen und Männer. Täglich 9–22 Uhr geöffnet, auch am Wochenende. Buchung per WhatsApp.

Stand der Angaben: ${stand}. Preise in Euro pro Behandlung.

## Fakten auf einen Blick

- Name: Demon (and) Angel
- Adresse: Europa-Allee 41-43, 60327 Frankfurt am Main (Europaviertel)
- Öffnungszeiten: Montag bis Sonntag 09:00–22:00 Uhr
- Termin und Fragen: WhatsApp oder Telefon ${TELEFON_ANZEIGE}
- Website: ${SITE}
- Google-Bewertungen: ${note} Sterne (${GOOGLE_REVIEW_COUNT} Bewertungen)

## Laser-Haarentfernung

- Gerät: 4-Wellenlängen-Diodenlaser mit Kühlung, schmerzfrei, für alle Hauttypen
- Sitzungen: 4-6 Behandlungen je Zone für dauerhaft glatte Haut
- Beratung: bei Behandlung inklusive; reiner Beratungstermin mit Probeschuss 25 €, wird auf die erste Behandlung voll angerechnet

## Preise (pro Behandlung, vollständige Liste)

${preisZeilen()}

## Seiten

${SEITEN.map(([name, pfad]) => `- [${name}](${SITE}${pfad})`).join('\n')}
`

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
