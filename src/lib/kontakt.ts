/**
 * Zentrale Kontakt-Quelle.
 *
 * WhatsApp ist der Buchungskanal (NiSV-Aufklärung vor Buchung), Telefon die
 * zweite Wahl. Jeder WhatsApp-Knopf trägt einen vorbefuellten Text: er senkt
 * die Hürde ("was schreibe ich denn?") und macht im Postfach erkennbar, dass
 * die Nachricht von der Website kommt.
 */

export const TELEFON_ANZEIGE = '015238228127'
export const TEL_HREF = 'tel:+4915238228127'
export const WHATSAPP_NUMMER = '4915238228127'

/** Kernsatz aller Vorbefuellungen (CEO-Richtung 01.09.) — ohne Schlusspunkt,
 *  damit Seiten ihn zu ihrem eigenen Satz ergänzen können. */
export const WA_KERN =
  'Hallo! Ich interessiere mich für eine Beratung und gegebenenfalls eine Behandlung'

/** Standardtext für globale Elemente (Header, Footer, Sticky-Knopf). */
export const WA_STANDARD = WA_KERN + '.'

/** Vertrauenszeile unter WhatsApp-Hauptknöpfen. */
export const WA_VERTRAUEN = 'Ihre Frage per WhatsApp kostet nichts – wir antworten persönlich.'

/** Dieselbe Zeile für die englische Testseite (Backlog 27.08.: englische
 *  Suchanfragen aus dem Europaviertel treffen auf eine rein deutsche Site). */
export const WA_VERTRAUEN_EN = 'Messaging us is free – a real person replies.'

/** Vorbefuellter WhatsApp-Text je Seite - EINE Quelle.
 *
 *  Bis 04.09. stand dieser Text zweimal im Projekt: einmal als lokale
 *  Konstante in jeder Seite (fuer die Knoepfe im Seiteninhalt) und einmal
 *  gar nicht - Header, Footer und Sticky-Knopf nahmen auf jeder Seite den
 *  Standardsatz. Jetzt lesen beide aus dieser Tabelle.
 *
 *  Schluessel = Pfad ohne Schrägstrich am Ende (so, wie usePathname liefert).
 */
export const WA_TEXTE: Record<string, string> = {
  '/': WA_STANDARD,
  '/alexandrit-oder-diodenlaser': WA_KERN + '. Welche Wellenlänge passt zu meinem Hauttyp?',
  '/bewertungen': WA_KERN + '. Die Bewertungen haben mich überzeugt.',
  '/dauerhafte-haarentfernung-frankfurt': WA_STANDARD,
  '/faq': WA_KERN + '. Eine Frage ist für mich offen geblieben.',
  '/galerie': WA_STANDARD,
  '/kontakt': WA_STANDARD,
  '/laser-haarentfernung-bei-gebraeunter-haut': WA_KERN + '. Ist meine Haut aktuell dafür geeignet?',
  '/kann-laser-haarentfernung-verbrennen': WA_KERN + '. Ich habe vorher eine Frage zur Sicherheit für meine Haut.',
  // Landingpage Ä-02.11. (Ziel der Kampagne `Search - Laser Haarentfernung`); „Frankfurt-Seite“ = Zählmarke für den Anfragen-Check
  '/laser-haarentfernung-frankfurt': WA_KERN + ' (Frankfurt-Seite).',
  // „Offenbach-Seite“ = Zählmarke für den Anfragen-Check (Landingpage W-06.12.)
  '/laser-haarentfernung-offenbach': WA_KERN + ' (Offenbach-Seite).',
  '/laser-haarentfernung-frankfurt-preise': WA_KERN + '. Was würde das bei mir ungefähr kosten?',
  '/laser-haarentfernung-frauen': WA_KERN + ' für Frauen.',
  // Englische Testseite: eigener Satz, damit Anja im Postfach sofort sieht,
  // dass sie auf Englisch antworten darf.
  '/laser-hair-removal-frankfurt': 'Hello! I am interested in a consultation and possibly a treatment. English is fine for me.',
  '/laser-haarentfernung-gesicht': WA_KERN + ' im Gesicht.',
  '/laser-haarentfernung-intimbereich': WA_KERN + ' im Intimbereich.',
  // „Männer-Kombi“ = Zählmarke für den Anfragen-Check (Kampagne Search - Männer, CEO 29.10.)
  '/laser-haarentfernung-maenner': WA_KERN + ' für Männer (Männer-Kombi).',
  '/preise': WA_KERN + '. Was würde das in meinem Fall ungefähr kosten?',
  '/preise-pdf': WA_KERN + '. Ich habe Ihre Preisliste gesehen.',
  '/schmerzfreie-laser-haarentfernung': WA_KERN + '. Wie schmerzarm ist die Behandlung bei Ihnen?',
  '/technologie': WA_KERN + '. Vorab habe ich eine Frage zur Technologie.',
  '/why-demonandangel': WA_STANDARD,
  '/wie-viele-sitzungen-laser-haarentfernung': WA_KERN + '. Wie viele Sitzungen bräuchte ich ungefähr?',
  '/wohlfuehlen': WA_STANDARD,
}

/** Text der Seite, auf der der Knopf steht. Unbekannter Pfad (404, neue
 *  Seite ohne Eintrag) faellt auf den Standardsatz zurueck - nie leer. */
export function waTextFuerPfad(pfad?: string | null): string {
  if (!pfad) return WA_STANDARD
  const normiert = pfad.length > 1 ? pfad.replace(/\/+$/, '') : pfad
  return WA_TEXTE[normiert] ?? WA_STANDARD
}

/** Baut einen wa.me-Link mit vorbefuelltem Text. */
export function waHref(text: string = WA_STANDARD) {
  return `https://wa.me/${WHATSAPP_NUMMER}?text=${encodeURIComponent(text)}`
}
