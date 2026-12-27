#!/usr/bin/env node
/**
 * Rauchprobe fuer den ausgelieferten Build (out/).
 *
 * WARUM DIESE DATEI EXISTIERT
 * ---------------------------
 * Bis 06.09.2026 war `__tests__/homepage.test.js` der einzige "Test" des
 * Projekts. Er lief seit Langem nicht: es gibt kein jest, kein
 * @testing-library, kein `npm test`, und er importierte `../app/page` — ein
 * Pfad, den es nicht gibt (die Seiten liegen unter `src/app/`). Zwei seiner
 * fuenf Erwartungen ("Versuche mal eine dauerhafte Haarentfernung mit Laser",
 * "Total schmerzfrei") standen ausserdem gar nicht mehr auf der Startseite.
 * Er haette also selbst repariert nur Falsches geprueft.
 *
 * Statt ein Test-Framework nachzuruesten, prueft dieses Skript das, was bei
 * einem Deployment tatsaechlich Geld kostet, wenn es kaputt ist: eine falsche
 * WhatsApp-Nummer, ein leerer Buchungsknopf, eine fehlende Seite, eine zu hohe
 * Bewertungszahl (UWG), ein Preis, der nicht mehr zur Preisquelle passt.
 * Es braucht KEINE Abhaengigkeiten — nur node und ein gebautes out/.
 *
 * Aufruf:  node tools/smoke/check_build.js
 * Exit 0 = alles gruen, Exit 1 = mindestens ein Befund.
 * Gedacht als Schritt VOR deploy.sh.
 */

'use strict'

const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..')
const OUT = path.join(ROOT, 'out')
const SRC = path.join(ROOT, 'src')

const befunde = []
const hinweise = []
let geprueft = 0

const fehler = (msg) => befunde.push(msg)
const hinweis = (msg) => hinweise.push(msg)

// ---------------------------------------------------------------------------
// Quellen der Wahrheit einlesen (bewusst per Regex, damit kein TS-Build noetig
// ist — die Konstanten sind einfache Literale und aendern sich selten).
// ---------------------------------------------------------------------------

const kontaktTs = fs.readFileSync(path.join(SRC, 'lib', 'kontakt.ts'), 'utf8')

const literal = (name, quelle) => {
  const m = quelle.match(new RegExp(`export const ${name}\\s*=\\s*'([^']*)'`))
  if (!m) throw new Error(`Konstante ${name} nicht gefunden — Quelle umgebaut?`)
  return m[1]
}

const TELEFON_ANZEIGE = literal('TELEFON_ANZEIGE', kontaktTs)
const WHATSAPP_NUMMER = literal('WHATSAPP_NUMMER', kontaktTs)

// WA_KERN steht ueber zwei Zeilen.
const waKernMatch = kontaktTs.match(/export const WA_KERN\s*=\s*\n?\s*'([^']*)'/)
if (!waKernMatch) throw new Error('WA_KERN nicht gefunden — Quelle umgebaut?')
const WA_KERN = waKernMatch[1]
const WA_STANDARD = WA_KERN + '.'

/** WA_TEXTE aus kontakt.ts nachbauen: Werte sind entweder WA_STANDARD oder
 *  WA_KERN + '<literal>'. Alles andere melden wir als Hinweis, statt still
 *  daran vorbeizulaufen. */
const waTexte = {}
const tabelle = kontaktTs.match(/export const WA_TEXTE[^=]*=\s*\{([\s\S]*?)\n\}/)
if (!tabelle) throw new Error('WA_TEXTE nicht gefunden — Quelle umgebaut?')
for (const zeile of tabelle[1].split('\n')) {
  const m = zeile.match(/^\s*'([^']+)'\s*:\s*(.+?),\s*$/)
  if (!m) continue
  const [, pfad, ausdruck] = m
  if (ausdruck === 'WA_STANDARD') {
    waTexte[pfad] = WA_STANDARD
  } else {
    const kern = ausdruck.match(/^WA_KERN\s*\+\s*'([^']*)'$/)
    // Fremdsprachige Seiten tragen einen eigenen Satz ohne WA_KERN (seit
    // 11.09.2026: /laser-hair-removal-frankfurt) — ein reines Literal.
    const literalOhneKern = ausdruck.match(/^'([^']*)'$/)
    if (kern) waTexte[pfad] = WA_KERN + kern[1]
    else if (literalOhneKern) waTexte[pfad] = literalOhneKern[1]
    else hinweis(`WA_TEXTE['${pfad}'] ist kein einfaches Literal — ungeprueft.`)
  }
}

const reviews = JSON.parse(
  fs.readFileSync(path.join(SRC, 'data', 'google-reviews.json'), 'utf8')
)

const preisTs = fs.readFileSync(path.join(SRC, 'lib', 'prices.ts'), 'utf8')
const preise = {}
const preisBlock = preisTs.match(/export const PREIS\s*=\s*\{([\s\S]*?)\n\}/)
if (!preisBlock) throw new Error('PREIS nicht gefunden — Quelle umgebaut?')
for (const zeile of preisBlock[1].split('\n')) {
  const m = zeile.match(/^\s*(\w+)\s*:\s*(\d+)\s*,/)
  if (m) preise[m[1]] = Number(m[2])
}

// ---------------------------------------------------------------------------
// Seitenliste: jede Route unter src/app mit einer page.tsx
// ---------------------------------------------------------------------------

const routen = ['/']
for (const eintrag of fs.readdirSync(path.join(SRC, 'app'), { withFileTypes: true })) {
  if (!eintrag.isDirectory()) continue
  if (fs.existsSync(path.join(SRC, 'app', eintrag.name, 'page.tsx'))) {
    routen.push('/' + eintrag.name)
  }
}
routen.sort()

const htmlPfad = (route) =>
  route === '/' ? path.join(OUT, 'index.html') : path.join(OUT, route.slice(1), 'index.html')

// ---------------------------------------------------------------------------
// Hilfen
// ---------------------------------------------------------------------------

/** Sichtbarer Text: Skripte/Stile raus, Tags raus, Entities minimal aufloesen.
 *  Attribute (und damit URL-Slugs) bleiben bewusst aussen vor. */
const sichtbarerText = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&auml;/g, 'ä').replace(/&ouml;/g, 'ö').replace(/&uuml;/g, 'ü')
    .replace(/&szlig;/g, 'ß').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')

/** Bekannte Transliterationen. Bewusst eine Liste und keine ae/oe/ue-Regel:
 *  Woerter wie "aktuell", "individuell", "Neue" oder "Steuer" enthalten
 *  dieselben Buchstabenpaare voellig zurecht. Wer eine neue Transliteration
 *  findet, traegt sie hier nach. */
const TRANSLITERATIONEN = [
  'fuer', 'ueber', 'koerper', 'maenner', 'maennlich', 'ruecken', 'gesaess',
  'schoen', 'groesse', 'haeufig', 'gefuehl', 'moeglich', 'natuerlich',
  'persoenlich', 'zurueck', 'waehrend', 'kuerzer', 'laenger', 'unterstuetz',
  'beruehrung', 'aufklaerung', 'vollstaendig', 'waerme', 'huelle', 'oberflaech',
  'behaarung' /* Kontrolle: echtes Wort, darf NICHT anschlagen */,
].filter((w) => w !== 'behaarung')

// ---------------------------------------------------------------------------
// 1. Jede Route liegt gebaut vor
// ---------------------------------------------------------------------------

const vorhanden = []
for (const route of routen) {
  geprueft++
  if (fs.existsSync(htmlPfad(route))) vorhanden.push(route)
  else fehler(`Seite fehlt im Build: ${route} (erwartet ${path.relative(ROOT, htmlPfad(route))})`)
}

if (vorhanden.length === 0) {
  console.error('out/ ist leer oder ungebaut — erst `npm run build`, dann diese Probe.')
  process.exit(1)
}

// ---------------------------------------------------------------------------
// 2.-5. Pro Seite: Kontaktdaten, WhatsApp-Vorbefuellung, Transliterationen
// ---------------------------------------------------------------------------

for (const route of vorhanden) {
  const html = fs.readFileSync(htmlPfad(route), 'utf8')
  const text = sichtbarerText(html)

  // 2. Buchungskanal: die Nummer aus kontakt.ts muss drinstehen ...
  geprueft++
  if (!html.includes(`wa.me/${WHATSAPP_NUMMER}`)) {
    fehler(`${route}: kein wa.me-Link mit ${WHATSAPP_NUMMER} — Buchungskanal fehlt.`)
  }
  geprueft++
  if (!html.includes(TELEFON_ANZEIGE)) {
    fehler(`${route}: Telefonnummer ${TELEFON_ANZEIGE} steht nicht auf der Seite.`)
  }

  // ... und keine ANDERE deutsche Mobilnummer (Tippfehler, Altbestand).
  geprueft++
  // Ziffernrand pruefen: Google-Beitragenden-IDs in den Rezensionslinks sind
  // lange Zahlenketten, in denen jede Handynummer als Teilstring vorkommt.
  // Ausserdem die Build-Assetpfade herausnehmen: Next.js haengt an jeden Chunk
  // einen Hex-Hash, und der faengt hin und wieder mit einer Ziffernfolge an, die
  // wie eine Mobilnummer aussieht (08.09.2026: page-01639902768fe1b6.js hat das
  // Deployment blockiert). Der Hash steht sowohl im src-Attribut als auch in der
  // RSC-Nutzlast, deshalb wird der Pfad selbst entfernt und nicht nur das Tag.
  const markup = html.replace(/(?:\/_next\/)?static\/[^"'\s)\\]+/g, ' ')
  const fremdeNummern = new Set(
    (markup.match(/(?<![\d])(?:\+49|0)1[5-7]\d[\s/-]?\d{6,9}(?![\d])/g) || [])
      .map((n) => n.replace(/[\s/-]/g, '').replace(/^\+49/, '0'))
      .filter((n) => n !== TELEFON_ANZEIGE && n !== '0' + WHATSAPP_NUMMER.slice(2))
  )
  if (fremdeNummern.size) {
    fehler(`${route}: fremde Mobilnummer(n) im Markup: ${[...fremdeNummern].join(', ')}`)
  }

  // 3. Vorbefuellter WhatsApp-Text der Seite (CEO-Richtung 01.09.)
  const erwartet = waTexte[route]
  if (erwartet) {
    geprueft++
    if (!html.includes(encodeURIComponent(erwartet))) {
      fehler(`${route}: WhatsApp-Knopf traegt nicht den Text der Seite ("${erwartet}").`)
    }
  } else {
    hinweis(`${route}: kein Eintrag in WA_TEXTE — Knopf faellt auf den Standardsatz zurueck.`)
  }

  // 4. Transliterationen im sichtbaren Text
  geprueft++
  const treffer = TRANSLITERATIONEN.filter((w) => new RegExp(w, 'i').test(text))
  if (treffer.length) {
    fehler(`${route}: Transliteration im sichtbaren Text: ${treffer.join(', ')}`)
  }
}

// ---------------------------------------------------------------------------
// 6. Bewertungszahl — zu hoch ist eine irrefuehrende geschaeftliche Handlung
//     Footer steht auf jeder Seite, deshalb gilt die Pruefung fuer alle Routen.
// ---------------------------------------------------------------------------

for (const route of vorhanden) {
  const html = fs.readFileSync(htmlPfad(route), 'utf8')
  const text = sichtbarerText(html)
  // Kein Vorzeichen aus einer Dezimalzahl mitnehmen: "5.0 Google Bewertungen"
  // ist die Sternnote, nicht die Anzahl.
  const zahlen = (text.match(/(?<![\d.,])\d{1,4}\s*(?:Google-?)?\s*(?:Bewertungen|Rezensionen)/gi) || [])
    .map((s) => Number(s.match(/\d+/)[0]))
  geprueft++
  if ((route === '/bewertungen' || route === '/') && zahlen.length === 0) {
    fehler(`${route}: keine Bewertungszahl im Text gefunden.`)
  }
  for (const z of zahlen) {
    if (z !== reviews.userRatingCount) {
      fehler(
        `${route}: nennt ${z} Bewertungen, google-reviews.json sagt ` +
        `${reviews.userRatingCount} (Stand ${reviews.fetchedAt}). ` +
        `Vor dem Deployment neu bauen.`
      )
    }
  }
  geprueft++
  const schemaCount = html.match(/"reviewCount"\s*:\s*(\d+)/)
  if (schemaCount && Number(schemaCount[1]) !== reviews.userRatingCount) {
    fehler(
      `${route}: Schema reviewCount ${schemaCount[1]}, google-reviews.json sagt ` +
      `${reviews.userRatingCount}.`
    )
  }
  geprueft++
  const schemaRating = html.match(/"ratingValue"\s*:\s*([0-9.]+)/)
  if (schemaRating && Number(schemaRating[1]) !== reviews.rating) {
    fehler(
      `${route}: Schema ratingValue ${schemaRating[1]}, google-reviews.json sagt ` +
      `${reviews.rating}.`
    )
  }
}

// ---------------------------------------------------------------------------
// 7. Preise: Kernpreise aus prices.ts stehen auf /preise
// ---------------------------------------------------------------------------

if (vorhanden.includes('/preise')) {
  const text = sichtbarerText(fs.readFileSync(htmlPfad('/preise'), 'utf8'))
  const pflicht = ['oberlippe', 'achseln', 'intimzone', 'ganzkoerper', 'ganzkoerperAlt']
  for (const schluessel of pflicht) {
    geprueft++
    const wert = preise[schluessel]
    if (wert === undefined) {
      hinweis(`prices.ts kennt "${schluessel}" nicht mehr — Pflichtliste anpassen.`)
      continue
    }
    if (!new RegExp(`\\b${wert}\\s*€`).test(text)) {
      fehler(`/preise: Preis ${wert} € (${schluessel}) steht nicht auf der Seite.`)
    }
  }
  geprueft++
  const minPreis = Math.min(...Object.values(preise))
  if (!new RegExp(`ab\\s*${minPreis}\\s*€`, 'i').test(text)) {
    hinweis(`/preise: "ab ${minPreis} €"-Claim nicht gefunden (nur Hinweis, Formulierung frei).`)
  }
}

// ---------------------------------------------------------------------------
// 7b. llms.txt - wird aus prices.ts/reviews.ts erzeugt (src/app/llms.txt/route.ts).
//     Fehlt sie oder weicht eine Zahl ab, ist der Generator kaputt.
// ---------------------------------------------------------------------------
{
  const llmsPfad = path.join(OUT, 'llms.txt')
  geprueft++
  if (!fs.existsSync(llmsPfad) || !fs.statSync(llmsPfad).isFile()) {
    fehler('llms.txt fehlt im Build (src/app/llms.txt/route.ts).')
  } else {
    const llms = fs.readFileSync(llmsPfad, 'utf8')
    geprueft++
    if (!llms.startsWith('# Demon (and) Angel')) {
      fehler('llms.txt: beginnt nicht mit der Ueberschrift.')
    }
    geprueft++
    const m = llms.match(/\((\d+) Bewertungen\)/)
    if (!m || Number(m[1]) !== reviews.userRatingCount) {
      fehler(
        `llms.txt: Bewertungszahl ${m ? m[1] : 'fehlt'}, google-reviews.json sagt ` +
        `${reviews.userRatingCount}. Vor dem Deployment neu bauen.`
      )
    }
    // Jeder Preis, der auf /preise steht, muss auch in llms.txt stehen. Ein
    // PREIS-Schluessel, den /preise (noch) nicht zeigt, blockiert nicht.
    const preisText = vorhanden.includes('/preise')
      ? sichtbarerText(fs.readFileSync(htmlPfad('/preise'), 'utf8'))
      : ''
    for (const [schluessel, wert] of Object.entries(preise)) {
      const re = new RegExp(`(?<!\\d)${wert}\\s*€`)
      if (!re.test(preisText)) continue
      geprueft++
      if (!re.test(llms)) {
        fehler(`llms.txt: Preis ${wert} EUR (${schluessel}) steht auf /preise, fehlt aber in llms.txt.`)
      }
    }
    // Jede Zone der Preisliste (kategorien in prices.ts) muss namentlich vorkommen.
    for (const zm of preisTs.matchAll(/zone:\s*'([^']+)'/g)) {
      geprueft++
      if (!llms.includes(zm[1])) {
        fehler(`llms.txt: Zone "${zm[1]}" aus prices.ts fehlt.`)
      }
    }
    // Feste Angaben gegen ihre Quellen: Schema in layout.tsx, Text auf /preise.
    const layoutTs = fs.readFileSync(path.join(SRC, 'app', 'layout.tsx'), 'utf8')
    const studioTs = fs.readFileSync(path.join(SRC, 'lib', 'studio.ts'), 'utf8')
    const studioLiteral = (name) => {
      const m = studioTs.match(new RegExp(`export const ${name}\\s*=\\s*'([^']*)'`))
      if (!m) throw new Error(`Konstante ${name} nicht gefunden — studio.ts umgebaut?`)
      return m[1]
    }
    const STUDIO_OEFFNET = studioLiteral('STUDIO_OEFFNET')
    const STUDIO_SCHLIESST = studioLiteral('STUDIO_SCHLIESST')
    const feste = [
      [/streetAddress:\s*'Europa-Allee 41-43'/, 'Europa-Allee 41-43', 'Adresse'],
      [/opens:\s*STUDIO_OEFFNET/, STUDIO_OEFFNET, 'Oeffnung'],
      [/closes:\s*STUDIO_SCHLIESST/, STUDIO_SCHLIESST, 'Schliessung'],
    ]
    for (const [quelle, imText, name] of feste) {
      geprueft++
      if (!quelle.test(layoutTs) || !llms.includes(imText)) {
        fehler(`llms.txt: ${name} "${imText}" passt nicht mehr zu layout.tsx/studio.ts - route.ts anpassen.`)
      }
    }
    geprueft++
    if (preisText && !/25\s*€/.test(preisText)) {
      fehler('llms.txt nennt 25 EUR Beratung, /preise nicht mehr - route.ts anpassen.')
    }
    geprueft++
    if (/undefined|NaN|\[object/.test(llms)) {
      fehler('llms.txt: enthaelt undefined/NaN - Generator pruefen.')
    }
  }
}

// ---------------------------------------------------------------------------
// 8. Wellenlaengen — eine Zahl, ueberall dieselbe
//
// CEO-Entscheid 09.09.2026: "Wir lassen es bei 810 nm wenn es so ueberall
// beschrieben wird. Nicht so wichtig fuer die Kunden der Unterschied aber wie
// du sagst wichtiger die Konsistenz."
//
// Damit ist Konsistenz das ausdrueckliche Kriterium — und genau deshalb steht
// diese Pruefung hier. Die Zahlen sind auf sechs Seiten hart kodiert
// (Startseite, /technologie, /dauerhafte-haarentfernung-frankfurt,
// /laser-haarentfernung-gesicht, /laser-haarentfernung-bei-gebraeunter-haut,
// /alexandrit-oder-diodenlaser). Heute stimmen sie ueberein — aber nur, weil
// niemand danebengegriffen hat, nicht weil etwas es verhindert. Genau dieses
// Muster hat uns schon zweimal eingeholt: die Bewertungszahl (22.08.) und die
// Rating-Zeile in Header/Footer (08.09.).
//
// Herstellerbeschreibungen der Geraetekategorie nennen fuer die mittlere
// Wellenlaenge ueblicherweise 808 nm; unsere Seiten sagen durchgaengig 810 nm.
// Beides ist im Markt gebraeuchlich. Der Build haelt deshalb an, sobald
// IRGENDEINE Seite eine Wellenlaenge nennt, die nicht in dieser Liste steht —
// dann ist entweder ein Tippfehler passiert oder es wurde bewusst umgestellt,
// und dann gehoert es hier UND auf allen Seiten gleichzeitig geaendert.
//
// Umstellung (Branch neues-geraet-ki, 24.09.2026): neues Geraet Alix BlueIce
// Smart KI mit 755 / 808 / 940 / 1064 nm laut Herstellerangabe — 810 entfaellt.
// ---------------------------------------------------------------------------

const WELLENLAENGEN_ERLAUBT = ['755', '808', '940', '1064']

for (const route of vorhanden) {
  const text = sichtbarerText(fs.readFileSync(htmlPfad(route), 'utf8'))
  geprueft++
  // Nur drei- und vierstellige Werte im Laserbereich, direkt gefolgt von "nm".
  const gefunden = new Set()
  const rx = /\b(\d{3,4})\s?nm\b/gi
  let m
  while ((m = rx.exec(text)) !== null) gefunden.add(m[1])
  const fremd = [...gefunden].filter((w) => !WELLENLAENGEN_ERLAUBT.includes(w))
  if (fremd.length) {
    fehler(
      `${route}: Wellenlaenge ${fremd.map((w) => w + 'nm').join(', ')} — erlaubt sind nur ` +
        `${WELLENLAENGEN_ERLAUBT.map((w) => w + 'nm').join(', ')}. ` +
        'Entweder Tippfehler oder eine bewusste Umstellung, die auf ALLEN Seiten gleichzeitig gehoert.'
    )
  }
}

// ---------------------------------------------------------------------------
// 9. sitemap.xml deckt alle gebauten Seiten ab
// ---------------------------------------------------------------------------

const sitemapPfad = path.join(OUT, 'sitemap.xml')
geprueft++
if (!fs.existsSync(sitemapPfad)) {
  fehler('out/sitemap.xml fehlt.')
} else {
  const sitemap = fs.readFileSync(sitemapPfad, 'utf8')
  // Bewusst nicht in der Sitemap:
  // - /preise-pdf ist die Druckansicht von /preise (canonical auf /preise).
  // - /laser-haarentfernung-frankfurt-preise bleibt erreichbar, canonicalisiert
  //   aber auf /preise/, damit "laser haarentfernung frankfurt preise" nicht
  //   zwei eigene URLs gegeneinander ranken.
  const OHNE_SITEMAP = ['/preise-pdf', '/laser-haarentfernung-frankfurt-preise']
  const fehlend = vorhanden.filter((route) => {
    const url = route === '/' ? 'https://demonandangel.eu/' : `https://demonandangel.eu${route}/`
    return !sitemap.includes(`<loc>${url}</loc>`)
  })
  const echt = fehlend.filter((r) => !OHNE_SITEMAP.includes(r))
  const gewollt = fehlend.filter((r) => OHNE_SITEMAP.includes(r))
  if (echt.length) fehler(`sitemap.xml fuehrt nicht: ${echt.join(', ')}`)
  if (gewollt.length) hinweis(`bewusst nicht in sitemap.xml: ${gewollt.join(', ')}`)

  const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])
  geprueft++
  if (locs.length === 0) {
    fehler('sitemap.xml enthaelt keine <loc>-Eintraege.')
  }
  for (const loc of locs) {
    geprueft++
    const ohneSchema = loc.replace(/^https?:\/\//, '')
    if (!loc.endsWith('/') || ohneSchema.includes('//')) {
      fehler(`sitemap.xml: <loc>${loc}</loc> endet nicht auf genau einem Schraegstrich.`)
    }
  }
}

// ---------------------------------------------------------------------------
// 10. Studio-Fakten: eine Quelle, keine Altwerte im Build
// ---------------------------------------------------------------------------

{
  const studioTs = fs.readFileSync(path.join(SRC, 'lib', 'studio.ts'), 'utf8')
  const oeffnet = (studioTs.match(/export const STUDIO_OEFFNET\s*=\s*'([^']*)'/) || [])[1]
  const schliesst = (studioTs.match(/export const STUDIO_SCHLIESST\s*=\s*'([^']*)'/) || [])[1]
  if (!oeffnet || !schliesst) {
    fehler('studio.ts: STUDIO_OEFFNET/STUDIO_SCHLIESST fehlen.')
  }

  for (const route of vorhanden) {
    const html = fs.readFileSync(htmlPfad(route), 'utf8')
    const text = sichtbarerText(html)
    geprueft++
    if (/\b20:00\b/.test(html)) {
      fehler(`${route}: veraltete Oeffnungszeit 20:00 im Build — aktuell ${schliesst}.`)
    }
    geprueft++
    if (schliesst && !html.includes(schliesst)) {
      fehler(`${route}: Schliesszeit ${schliesst} fehlt (Header/Footer/Schema).`)
    }
    geprueft++
    if (/3-Wellenlängen/.test(text)) {
      fehler(`${route}: veraltete Angabe 3-Wellenlängen — aktuell 4-Wellenlängen-Diodenlaser.`)
    }
    geprueft++
    if (/"closes"\s*:\s*"20:00"/.test(html) || /"opens"\s*:\s*"09:00"[^}]*"closes"\s*:\s*"20:00"/.test(html)) {
      fehler(`${route}: Schema schliesst noch um 20:00.`)
    }
  }

  const gebraeunt = '/laser-haarentfernung-bei-gebraeunter-haut'
  if (vorhanden.includes(gebraeunt)) {
    const html = fs.readFileSync(htmlPfad(gebraeunt), 'utf8')
    const text = sichtbarerText(html)
    geprueft++
    if (!text.includes('4-Wellenlängen-Diodenlaser')) {
      fehler(`${gebraeunt}: 4-Wellenlängen-Diodenlaser fehlt im sichtbaren Text.`)
    }
    geprueft++
    if (schliesst && !text.includes(schliesst)) {
      fehler(`${gebraeunt}: aktuelle Schliesszeit ${schliesst} fehlt im sichtbaren Text.`)
    }
    geprueft++
    if (!text.includes(String(reviews.userRatingCount))) {
      fehler(`${gebraeunt}: aktuelle Bewertungszahl ${reviews.userRatingCount} fehlt.`)
    }
  }
}

// ---------------------------------------------------------------------------
// 11. Canonicals: /preise ist die Preis-URL, das Kosten-Guide-Duplikat zeigt darauf
// ---------------------------------------------------------------------------

{
  const canonicalVon = (route) => {
    const html = fs.readFileSync(htmlPfad(route), 'utf8')
    const m = html.match(/<link rel="canonical" href="([^"]+)"/)
    return m ? m[1] : null
  }
  if (vorhanden.includes('/preise')) {
    geprueft++
    const c = canonicalVon('/preise')
    if (c !== 'https://demonandangel.eu/preise/') {
      fehler(`/preise: Canonical ist ${c || 'nicht gesetzt'}, erwartet https://demonandangel.eu/preise/.`)
    }
  }
  if (vorhanden.includes('/laser-haarentfernung-frankfurt-preise')) {
    geprueft++
    const c = canonicalVon('/laser-haarentfernung-frankfurt-preise')
    if (c !== 'https://demonandangel.eu/preise/') {
      fehler(
        `/laser-haarentfernung-frankfurt-preise: Canonical ist ${c || 'nicht gesetzt'}, ` +
        'erwartet https://demonandangel.eu/preise/.'
      )
    }
    geprueft++
    const html = fs.readFileSync(htmlPfad('/laser-haarentfernung-frankfurt-preise'), 'utf8')
    if (!html.includes('href="/preise/"') && !html.includes('href="/preise"')) {
      fehler('/laser-haarentfernung-frankfurt-preise: interner Link auf /preise fehlt.')
    }
  }
  if (fs.existsSync(sitemapPfad)) {
    const sitemap = fs.readFileSync(sitemapPfad, 'utf8')
    geprueft++
    if (sitemap.includes('<loc>https://demonandangel.eu/laser-haarentfernung-frankfurt-preise/</loc>')) {
      fehler('sitemap.xml fuehrt die kanonisierte Duplikat-URL /laser-haarentfernung-frankfurt-preise/.')
    }
    geprueft++
    if (!sitemap.includes('<loc>https://demonandangel.eu/preise/</loc>')) {
      fehler('sitemap.xml fuehrt /preise/ nicht.')
    }
  }
}

// ---------------------------------------------------------------------------
// Bericht
// ---------------------------------------------------------------------------

console.log(`Rauchprobe out/ — ${vorhanden.length} Seiten, ${geprueft} Pruefungen.`)
for (const h of hinweise) console.log(`  hinweis: ${h}`)
if (befunde.length === 0) {
  console.log('OK — keine Befunde.')
  process.exit(0)
}
console.log('')
for (const b of befunde) console.log(`  BEFUND: ${b}`)
console.log(`\n${befunde.length} Befund(e). Deployment erst nach Klaerung.`)
process.exit(1)
