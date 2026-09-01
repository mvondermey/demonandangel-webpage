/**
 * Zentrale Kontakt-Quelle.
 *
 * WhatsApp ist der Buchungskanal (NiSV-Aufklaerung vor Buchung), Telefon die
 * zweite Wahl. Jeder WhatsApp-Knopf traegt einen vorbefuellten Text: er senkt
 * die Huerde ("was schreibe ich denn?") und macht im Postfach erkennbar, dass
 * die Nachricht von der Website kommt.
 */

export const TELEFON_ANZEIGE = '015238228127'
export const TELEFON_HREF = 'tel:+4915238228127'
export const TEL_HREF = TELEFON_HREF
export const WHATSAPP_NUMMER = '4915238228127'

/** Standardtext fuer globale Elemente (Header, Footer, Sticky-Knopf). */
export const WA_STANDARD =
  'Hallo, ich interessiere mich für eine Laser-Haarentfernung. Zone: … Wunschtermin: …'

/** Baut einen wa.me-Link mit vorbefuelltem Text. */
export function waHref(text: string = WA_STANDARD) {
  return `https://wa.me/${WHATSAPP_NUMMER}?text=${encodeURIComponent(text)}`
}
