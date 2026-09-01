/**
 * Zentrale Kontakt-Quelle.
 *
 * WhatsApp ist der Buchungskanal (NiSV-Aufklaerung vor Buchung), Telefon die
 * zweite Wahl. Jeder WhatsApp-Knopf traegt einen vorbefuellten Text: er senkt
 * die Huerde ("was schreibe ich denn?") und macht im Postfach erkennbar, dass
 * die Nachricht von der Website kommt.
 */

export const TELEFON_ANZEIGE = '015238228127'
export const TEL_HREF = 'tel:+4915238228127'
export const WHATSAPP_NUMMER = '4915238228127'

/** Kernsatz aller Vorbefuellungen (CEO-Richtung 01.09.) — ohne Schlusspunkt,
 *  damit Seiten ihn zu ihrem eigenen Satz ergaenzen koennen. */
export const WA_KERN =
  'Hallo! Ich interessiere mich für eine Beratung und gegebenenfalls eine Behandlung'

/** Standardtext fuer globale Elemente (Header, Footer, Sticky-Knopf). */
export const WA_STANDARD = WA_KERN + '.'

/** Vertrauenszeile unter WhatsApp-Hauptknoepfen. */
export const WA_VERTRAUEN = 'Kostenlos & unverbindlich – wir antworten persönlich.'

/** Baut einen wa.me-Link mit vorbefuelltem Text. */
export function waHref(text: string = WA_STANDARD) {
  return `https://wa.me/${WHATSAPP_NUMMER}?text=${encodeURIComponent(text)}`
}
