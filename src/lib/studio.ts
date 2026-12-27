/**
 * Zentrale Studio-Fakten für sichtbaren Text, Meta-Angaben und Schema.org.
 *
 * Öffnungszeiten, Laser und Adresse standen bisher hart auf vielen Seiten.
 * Sobald eine Angabe driftet (früher 20:00, 3 Wellenlängen, 810 nm), zeigt
 * Google auf einzelnen URLs den alten Stand. Wer hier ändert, ändert die
 * Quelle; die Rauchprobe gleicht den Build dagegen ab.
 */

export const STUDIO_OEFFNET = '09:00'
export const STUDIO_SCHLIESST = '22:00'

/** Header, Footer, Kontakt: "09:00 - 22:00". */
export const STUDIO_OEFFNUNGSZEITEN = `${STUDIO_OEFFNET} - ${STUDIO_SCHLIESST}`

/** Fliesstext: "Täglich 09:00 - 22:00". */
export const STUDIO_OEFFNUNGSZEITEN_TAEGLICH = `Täglich ${STUDIO_OEFFNUNGSZEITEN}`

export const STUDIO_LASER_NAME = '4-Wellenlängen-Diodenlaser'
export const STUDIO_WELLENLAENGEN = ['755', '808', '940', '1064'] as const
export const STUDIO_WELLENLAENGEN_LABEL = '755nm, 808nm, 940nm und 1064nm'
