// Zentrale Preisquelle — die EINZIGE Stelle, an der Preise gepflegt werden.
// CEO-Entscheid 26.08.2026: Die Preisliste von /preise gilt überall auf der
// Website. Wer hier ändert, ändert alle Seiten (Startseite, /preise,
// /preise-pdf, Frankfurt-Preise-Seite, Meta-Descriptions, Schema.org).
// Muster analog zu reviews.ts (eine Quelle für die Bewertungszahl).

export const PREIS = {
  // Gesicht
  oberlippe: 29,
  wangen: 34,
  // CEO-Ja 09.11.2026 (PO-Chat): Ohren (beide zusammen) zum Preis der Oberlippe; Ärzte- und Laserzentrum 49 € (gelesen 09.11.)
  ohren: 29,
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
  // CEO-Ja 26.10.2026 (W-26.10.): Feld Beine komplett Madame Fleur 125, Senzera 129, removee 149–169, Laderma 229
  beineKomplett: 149,
  // Oberkörper
  bauch: 69,
  brust: 69,
  untererRuecken: 69,
  obererRuecken: 69,
  schultern: 59,
  // CEO-Ja 11.12.2026 (PO-Chat, „37 € wie Hals“): Nacken zum Preis des Halses; Feld 11.12.: removee 39–49, skin 40, MAINSKIN/Haarfreiheit 59, Ärzte- und Laserzentrum 69
  nacken: 37,
  // Intim & Po
  bikini: 54,
  intimzone: 54,
  poFalte: 37,
  gesaess: 56,
  // Kombi (CEO-Ja 22.10.2026, Vorlage P-22.10.: Nachbar im Haus bietet Achseln + Intim für 99 €)
  kombiAchselnIntim: 99,
  // Männer-Kombi (CEO-Ja 29.10.2026 PO-Chat): Brust + Bauch + oberer + unterer Rücken = 4 Zonen;
  // pro Zone 40 € — bewusst über Ganzkörper (199 € / 6 Zonen), damit Ganzkörper das beste Angebot bleibt
  kombiMaenner: 160,
  // Aktion (Zonenumfang wird bewusst nur in Beratung/WhatsApp kommuniziert,
  // interne Staffelung siehe Playbook — hier nur der beworbene Preis)
  ganzkoerper: 199,
  ganzkoerperAlt: 350,
} as const

/** Günstigste Einzelzone — Grundlage des "ab 29 €"-Claims. */
export const MIN_PREIS = PREIS.oberlippe

// Kombi-Preise nur, wenn der CEO sie einzeln freigibt (26.08.: "weglassen";
// Ausnahmen 22.10.: Achseln + Intimzone 99 €; 26.10.: Beine komplett 149 €; 29.10.: Männer-Kombi 160 €). Alle anderen Kombis rechnet Anja
// individuell im Gespräch.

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
    // CEO 30.09.: zahlenfreier Umfang-Satz (Lead-Frage 29.09.), Zonenzahl weiter nicht publiziert
    beschreibung: 'Aktion: Sie stellen Ihre Zonen selbst zusammen – was genau dazugehört, klären wir in der Erstberatung oder per WhatsApp.',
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
      { zone: 'Ohren', preis: eur(PREIS.ohren) },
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
      { zone: 'Nacken', preis: eur(PREIS.nacken) },
    ],
  },
  {
    name: 'Intim & Po',
    beschreibung: 'Preise pro Behandlung.',
    zonen: [
      { zone: 'Bikini', preis: eur(PREIS.bikini) },
      { zone: 'Intimzone', preis: eur(PREIS.intimzone) },
      { zone: 'Po-Falte', preis: eur(PREIS.poFalte) },
      { zone: 'Gesäß', preis: eur(PREIS.gesaess) },
    ],
  },
  {
    // Eigene Kategorie (Zweit-Review 22.10.): die Kombi zählt als 2 Zonen, nicht als
    // Zeile der Zonenliste (Zählregel CEO 28.09.); bewusst kein Streichpreis, der
    // Vergleich steht ausgeschrieben im Text.
    name: 'Kombi-Angebot',
    beschreibung: `Achseln und Intimzone in einem Termin – statt einzeln ${eur(PREIS.achseln)} + ${eur(PREIS.intimzone)} = ${eur(PREIS.achseln + PREIS.intimzone)}.`,
    zonen: [
      { zone: 'Achseln + Intimzone', preis: eur(PREIS.kombiAchselnIntim) },
    ],
  },
  {
    // Wie die Kombi eigene Kategorie (Zweit-Review 26.10.): zählt als 2 Zonen
    // (Ober- + Unterschenkel), nicht als eine Zeile der Zonenliste (Zählregel CEO 28.09.).
    name: 'Beine komplett',
    beschreibung: `Ober- und Unterschenkel in einem Termin – statt einzeln ${eur(PREIS.unterschenkel)} + ${eur(PREIS.oberschenkel)} = ${eur(PREIS.unterschenkel + PREIS.oberschenkel)}.`,
    zonen: [
      { zone: 'Ober- + Unterschenkel', preis: eur(PREIS.beineKomplett) },
    ],
  },
  {
    // Eigene Kategorie wie Kombi/Beine komplett: zählt als 4 Zonen (Zählregel CEO 28.09.).
    name: 'Männer-Kombi',
    beschreibung: `Brust, Bauch, oberer und unterer Rücken in einem Termin – statt einzeln ${eur(PREIS.brust)} + ${eur(PREIS.bauch)} + ${eur(PREIS.obererRuecken)} + ${eur(PREIS.untererRuecken)} = ${eur(PREIS.brust + PREIS.bauch + PREIS.obererRuecken + PREIS.untererRuecken)}.`,
    zonen: [
      { zone: 'Rücken (oben + unten) + Brust + Bauch', preis: eur(PREIS.kombiMaenner) },
    ],
  },
]
