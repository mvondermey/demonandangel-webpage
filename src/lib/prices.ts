// Zentrale Preisquelle — die EINZIGE Stelle, an der Preise gepflegt werden.
// CEO-Entscheid 26.08.2026: Die Preisliste von /preise gilt ueberall auf der
// Website. Wer hier aendert, aendert alle Seiten (Startseite, /preise,
// /preise-pdf, Frankfurt-Preise-Seite, Meta-Descriptions, Schema.org).
// Muster analog zu reviews.ts (eine Quelle fuer die Bewertungszahl).

export const PREIS = {
  // Gesicht
  oberlippe: 29,
  wangen: 34,
  kinnOderKiefer: 30,
  hals: 37,
  gesichtKomplett: 99, // Aktion
  // Arme & Achseln
  achseln: 59,
  oberarme: 69,
  unterarme: 69,
  // Beine
  unterschenkel: 89,
  oberschenkel: 89,
  // Oberkoerper
  bauch: 69,
  brust: 69,
  untererRuecken: 69,
  obererRuecken: 69,
  schultern: 59,
  // Intim & Po
  bikini: 54,
  intimzone: 54,
  poFalte: 37,
  gesaess: 56,
  // Aktion (Zonenumfang wird bewusst nur in Beratung/WhatsApp kommuniziert,
  // interne Staffelung siehe Playbook — hier nur der beworbene Preis)
  ganzkoerper: 199,
  ganzkoerperAlt: 350,
} as const

/** Guenstigste Einzelzone — Grundlage des "ab 29 €"-Claims. */
export const MIN_PREIS = PREIS.oberlippe

/** Abgeleitete Kombi-Preise (immer Summe der Einzelzonen, nie eigene Zahl). */
export const KOMBI = {
  beineKomplett: PREIS.unterschenkel + PREIS.oberschenkel, // 178
  rueckenKomplett: PREIS.untererRuecken + PREIS.obererRuecken, // 138
  armeKomplett: PREIS.oberarme + PREIS.unterarme, // 138
} as const

export const eur = (betrag: number): string => `${betrag} €`

export interface PreisZone {
  zone: string
  preis: string
  altPreis?: string
}

export interface PreisKategorie {
  name: string
  beschreibung: string
  zonen: PreisZone[]
}

/** Die kanonische Preisliste — identisch auf /preise und /preise-pdf. */
export const kategorien: PreisKategorie[] = [
  {
    name: 'Ganzkörper',
    beschreibung: 'Aktionsangebot.',
    zonen: [
      { zone: 'Ganzkörper AKTION', preis: eur(PREIS.ganzkoerper), altPreis: eur(PREIS.ganzkoerperAlt) },
    ],
  },
  {
    name: 'Gesicht',
    beschreibung: 'Sensible Bereiche – Diodenlaser.',
    zonen: [
      { zone: 'Gesicht komplett AKTION', preis: eur(PREIS.gesichtKomplett) },
      { zone: 'Oberlippe', preis: eur(PREIS.oberlippe) },
      { zone: 'Wangen', preis: eur(PREIS.wangen) },
      { zone: 'Kinn oder Kiefer', preis: eur(PREIS.kinnOderKiefer) },
      { zone: 'Hals', preis: eur(PREIS.hals) },
    ],
  },
  {
    name: 'Arme & Achseln',
    beschreibung: 'Preise pro Behandlung.',
    zonen: [
      { zone: 'Achseln', preis: eur(PREIS.achseln) },
      { zone: 'Oberarme', preis: eur(PREIS.oberarme) },
      { zone: 'Unterarme', preis: eur(PREIS.unterarme) },
    ],
  },
  {
    name: 'Beine',
    beschreibung: 'Preise pro Behandlung.',
    zonen: [
      { zone: 'Unterschenkel', preis: eur(PREIS.unterschenkel) },
      { zone: 'Oberschenkel', preis: eur(PREIS.oberschenkel) },
    ],
  },
  {
    name: 'Oberkörper',
    beschreibung: 'Preise pro Behandlung.',
    zonen: [
      { zone: 'Bauch', preis: eur(PREIS.bauch) },
      { zone: 'Brust', preis: eur(PREIS.brust) },
      { zone: 'Unterer Rücken', preis: eur(PREIS.untererRuecken) },
      { zone: 'Oberer Rücken', preis: eur(PREIS.obererRuecken) },
      { zone: 'Schultern', preis: eur(PREIS.schultern) },
    ],
  },
  {
    name: 'Intim & Po',
    beschreibung: 'Preise pro Behandlung.',
    zonen: [
      { zone: 'Bikini', preis: eur(PREIS.bikini) },
      { zone: 'Intimzone', preis: eur(PREIS.intimzone) },
      { zone: 'Po-Falte', preis: eur(PREIS.poFalte) },
      { zone: 'Gesäss', preis: eur(PREIS.gesaess) },
    ],
  },
]
