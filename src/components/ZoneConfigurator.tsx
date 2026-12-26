'use client'

import { useMemo, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { PREIS, eur } from '@/lib/prices'
import { waHref, WA_KERN, WA_TEXTE, WA_VERTRAUEN } from '@/lib/kontakt'

type ZoneId =
  | 'oberlippe'
  | 'wangen'
  | 'ohren'
  | 'kinnOderKiefer'
  | 'hals'
  | 'achseln'
  | 'oberarme'
  | 'unterarme'
  | 'unterschenkel'
  | 'oberschenkel'
  | 'bauch'
  | 'brust'
  | 'untererRuecken'
  | 'obererRuecken'
  | 'schultern'
  | 'nacken'
  | 'bikini'
  | 'intimzone'
  | 'poFalte'
  | 'gesaess'

type KombiId =
  | 'kombiAchselnIntim'
  | 'beineKomplett'
  | 'gesichtKomplett'
  | 'kombiMaenner'
  | 'ganzkoerper'

type Zeitfenster = 'Werktags tagsüber' | 'Abends bis 22 Uhr' | 'Wochenende (Sa/So)'

type ZoneDef = {
  id: ZoneId
  name: string
  preis: number
}

type GruppeDef = {
  name: string
  zonen: ZoneDef[]
}

type KombiDef = {
  id: KombiId
  name: string
  preis: number
  zonen: ZoneId[]
}

const GRUPPEN: GruppeDef[] = [
  {
    name: 'Gesicht',
    zonen: [
      { id: 'oberlippe', name: 'Oberlippe', preis: PREIS.oberlippe },
      { id: 'wangen', name: 'Wangen', preis: PREIS.wangen },
      { id: 'ohren', name: 'Ohren', preis: PREIS.ohren },
      { id: 'kinnOderKiefer', name: 'Kinn oder Kiefer', preis: PREIS.kinnOderKiefer },
      { id: 'hals', name: 'Hals', preis: PREIS.hals },
    ],
  },
  {
    name: 'Arme & Achseln',
    zonen: [
      { id: 'achseln', name: 'Achseln', preis: PREIS.achseln },
      { id: 'oberarme', name: 'Oberarme', preis: PREIS.oberarme },
      { id: 'unterarme', name: 'Unterarme', preis: PREIS.unterarme },
    ],
  },
  {
    name: 'Beine',
    zonen: [
      { id: 'unterschenkel', name: 'Unterschenkel', preis: PREIS.unterschenkel },
      { id: 'oberschenkel', name: 'Oberschenkel', preis: PREIS.oberschenkel },
    ],
  },
  {
    name: 'Oberkörper',
    zonen: [
      { id: 'bauch', name: 'Bauch', preis: PREIS.bauch },
      { id: 'brust', name: 'Brust', preis: PREIS.brust },
      { id: 'untererRuecken', name: 'Unterer Rücken', preis: PREIS.untererRuecken },
      { id: 'obererRuecken', name: 'Oberer Rücken', preis: PREIS.obererRuecken },
      { id: 'schultern', name: 'Schultern', preis: PREIS.schultern },
      { id: 'nacken', name: 'Nacken', preis: PREIS.nacken },
    ],
  },
  {
    name: 'Intim & Po',
    zonen: [
      { id: 'bikini', name: 'Bikini', preis: PREIS.bikini },
      { id: 'intimzone', name: 'Intimzone', preis: PREIS.intimzone },
      { id: 'poFalte', name: 'Po-Falte', preis: PREIS.poFalte },
      { id: 'gesaess', name: 'Gesäß', preis: PREIS.gesaess },
    ],
  },
]

const ALLE_ZONEN: ZoneDef[] = GRUPPEN.flatMap((gruppe) => gruppe.zonen)
const ZONE_NACH_ID = Object.fromEntries(ALLE_ZONEN.map((zone) => [zone.id, zone])) as Record<ZoneId, ZoneDef>

const KOMBIS: KombiDef[] = [
  {
    id: 'kombiAchselnIntim',
    name: 'Achseln + Intimzone',
    preis: PREIS.kombiAchselnIntim,
    zonen: ['achseln', 'intimzone'],
  },
  {
    id: 'beineKomplett',
    name: 'Beine komplett',
    preis: PREIS.beineKomplett,
    zonen: ['unterschenkel', 'oberschenkel'],
  },
  {
    id: 'gesichtKomplett',
    name: 'Gesicht komplett AKTION',
    preis: PREIS.gesichtKomplett,
    zonen: ['oberlippe', 'wangen', 'ohren', 'kinnOderKiefer', 'hals'],
  },
  {
    id: 'kombiMaenner',
    name: 'Männer-Kombi',
    preis: PREIS.kombiMaenner,
    zonen: ['brust', 'bauch', 'untererRuecken', 'obererRuecken'],
  },
  {
    id: 'ganzkoerper',
    name: 'Ganzkörper AKTION',
    preis: PREIS.ganzkoerper,
    zonen: [],
  },
]

const KOMBI_NACH_ID = Object.fromEntries(KOMBIS.map((kombi) => [kombi.id, kombi])) as Record<KombiId, KombiDef>

const ZEITFENSTER: Zeitfenster[] = ['Werktags tagsüber', 'Abends bis 22 Uhr', 'Wochenende (Sa/So)']

const KLEINE_ZONE_MAX = Math.max(
  PREIS.oberlippe,
  PREIS.ohren,
  PREIS.kinnOderKiefer,
  PREIS.wangen,
  PREIS.hals,
  PREIS.nacken,
  PREIS.poFalte
)

const ACHSELN_INTIM_EINZELN = PREIS.achseln + PREIS.intimzone
const BEINE_EINZELN = PREIS.unterschenkel + PREIS.oberschenkel
const MAENNER_EINZELN = PREIS.brust + PREIS.bauch + PREIS.obererRuecken + PREIS.untererRuecken
const GESICHT_EINZELN = PREIS.oberlippe + PREIS.wangen + PREIS.ohren + PREIS.kinnOderKiefer + PREIS.hals
const GESICHT_ZONEN: ZoneId[] = ['oberlippe', 'wangen', 'ohren', 'kinnOderKiefer', 'hals']

function chipClass(aktiv: boolean) {
  return aktiv
    ? 'inline-flex min-h-10 items-center gap-1.5 rounded-full border border-purple-400 bg-purple-500/15 px-3 py-1.5 text-sm font-medium text-white'
    : 'inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/80 hover:border-white/30 hover:bg-white/[0.06]'
}

export default function ZoneConfigurator() {
  const [zonen, setZonen] = useState<ZoneId[]>([])
  const [kombis, setKombis] = useState<KombiId[]>([])
  const [zeitfenster, setZeitfenster] = useState<Zeitfenster | null>(null)
  const [offeneGruppe, setOffeneGruppe] = useState<string | null>('Gesicht')

  const ganzkoerperAktiv = kombis.includes('ganzkoerper')

  const auswahl = useMemo(() => {
    const gewaehlteZonen = zonen.map((id) => ZONE_NACH_ID[id])
    const gewaehlteKombis = kombis.map((id) => KOMBI_NACH_ID[id])
    const summe = ganzkoerperAktiv
      ? PREIS.ganzkoerper
      : gewaehlteZonen.reduce((acc, zone) => acc + zone.preis, 0) +
        gewaehlteKombis.reduce((acc, kombi) => acc + kombi.preis, 0)
    const zonenAnzahl =
      gewaehlteZonen.length +
      gewaehlteKombis.reduce((acc, kombi) => acc + (kombi.id === 'ganzkoerper' ? 0 : kombi.zonen.length), 0)
    return { gewaehlteZonen, gewaehlteKombis, summe, zonenAnzahl }
  }, [zonen, kombis, ganzkoerperAktiv])

  const hatAchseln = zonen.includes('achseln')
  const hatIntim = zonen.includes('intimzone')
  const hatUnterschenkel = zonen.includes('unterschenkel')
  const hatOberschenkel = zonen.includes('oberschenkel')
  const hatMaennerZonen =
    zonen.includes('brust') &&
    zonen.includes('bauch') &&
    zonen.includes('untererRuecken') &&
    zonen.includes('obererRuecken')
  const hatGesichtZonen = GESICHT_ZONEN.every((id) => zonen.includes(id))

  const zeigeKombiAchselnIntim =
    hatAchseln && hatIntim && !kombis.includes('kombiAchselnIntim') && !ganzkoerperAktiv
  const zeigeBeineKomplett =
    hatUnterschenkel && hatOberschenkel && !kombis.includes('beineKomplett') && !ganzkoerperAktiv
  const zeigeMaennerKombi = hatMaennerZonen && !kombis.includes('kombiMaenner') && !ganzkoerperAktiv
  const zeigeGesichtKomplett =
    hatGesichtZonen && !kombis.includes('gesichtKomplett') && !ganzkoerperAktiv
  const zeigeGanzkoerperHinweis =
    !ganzkoerperAktiv &&
    (auswahl.gewaehlteZonen.length > 0 || auswahl.gewaehlteKombis.length > 0) &&
    (auswahl.summe >= PREIS.kombiMaenner || auswahl.zonenAnzahl >= 3)
  const einzelneKleineZone =
    auswahl.gewaehlteKombis.length === 0 &&
    auswahl.gewaehlteZonen.length === 1 &&
    auswahl.gewaehlteZonen[0].preis <= KLEINE_ZONE_MAX

  const nachricht = useMemo(() => {
    if (auswahl.gewaehlteZonen.length === 0 && auswahl.gewaehlteKombis.length === 0) {
      return WA_TEXTE['/preise']
    }
    const teile = [
      ...auswahl.gewaehlteKombis.map((kombi) => `${kombi.name} (${eur(kombi.preis)})`),
      ...auswahl.gewaehlteZonen.map((zone) => `${zone.name} (${eur(zone.preis)})`),
    ]
    let text = `${WA_KERN}. Meine Auswahl: ${teile.join(', ')}. Summe: ${eur(auswahl.summe)}.`
    if (zeitfenster) text += ` Wunschzeit: ${zeitfenster}.`
    text += ' Wann hätten Sie einen Termin frei?'
    return text
  }, [auswahl, zeitfenster])

  const href = waHref(nachricht)

  function toggleZone(id: ZoneId) {
    setKombis((aktuell) =>
      aktuell.filter((kombiId) => {
        if (kombiId === 'ganzkoerper') return false
        return !KOMBI_NACH_ID[kombiId].zonen.includes(id)
      })
    )
    setZonen((aktuell) => (aktuell.includes(id) ? aktuell.filter((zone) => zone !== id) : [...aktuell, id]))
  }

  function toggleKombi(id: KombiId) {
    const kombi = KOMBI_NACH_ID[id]
    setKombis((aktuell) => {
      if (aktuell.includes(id)) return aktuell.filter((kombiId) => kombiId !== id)
      if (id === 'ganzkoerper') return ['ganzkoerper']
      return [...aktuell.filter((kombiId) => kombiId !== 'ganzkoerper'), id]
    })
    setZonen((aktuell) => {
      if (id === 'ganzkoerper') return []
      return aktuell.filter((zoneId) => !kombi.zonen.includes(zoneId))
    })
  }

  function wechsleZuKombi(id: KombiId) {
    const kombi = KOMBI_NACH_ID[id]
    setZonen((aktuell) => aktuell.filter((zoneId) => !kombi.zonen.includes(zoneId)))
    setKombis((aktuell) => {
      const ohneGanzkoerper = aktuell.filter((kombiId) => kombiId !== 'ganzkoerper' && kombiId !== id)
      return [...ohneGanzkoerper, id]
    })
  }

  function addZone(id: ZoneId) {
    if (zonen.includes(id)) return
    toggleZone(id)
  }

  return (
    <section id="zonen-konfigurator" className="scroll-mt-24 py-10 md:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
          <div className="mb-4 text-center sm:mb-5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-demon-600">Schnellauswahl</p>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Zonen & Kombis zusammenstellen</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/60">
              Tippen Sie Ihre Wunschzonen an. Den genauen Umfang und den Termin klären wir kurz per WhatsApp.
            </p>
          </div>

          <div className="mb-4">
            <p className="mb-2 text-sm font-semibold text-white">Beliebte Kombis</p>
            <div className="flex flex-wrap gap-2">
              {KOMBIS.map((kombi) => (
                <button
                  key={kombi.id}
                  type="button"
                  aria-pressed={kombis.includes(kombi.id)}
                  onClick={() => toggleKombi(kombi.id)}
                  className={chipClass(kombis.includes(kombi.id))}
                >
                  <span>{kombi.name}</span>
                  <span className="font-semibold gradient-text">{eur(kombi.preis)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4 space-y-2">
            <p className="text-sm font-semibold text-white">Einzelne Zonen</p>
            {GRUPPEN.map((gruppe) => {
              const offen = offeneGruppe === gruppe.name
              const anzahl = gruppe.zonen.filter((zone) => zonen.includes(zone.id)).length
              return (
                <div key={gruppe.name} className="overflow-hidden rounded-xl border border-white/10">
                  <button
                    type="button"
                    className="flex min-h-11 w-full items-center justify-between bg-white/5 px-3 py-2 text-left text-sm font-semibold text-white"
                    aria-expanded={offen}
                    onClick={() => setOffeneGruppe(offen ? null : gruppe.name)}
                  >
                    <span>
                      {gruppe.name}
                      {anzahl > 0 ? <span className="ml-2 font-normal text-white/50">{anzahl} gewählt</span> : null}
                    </span>
                    <span className="text-white/50">{offen ? '−' : '+'}</span>
                  </button>
                  {offen ? (
                    <div className="flex flex-wrap gap-2 p-3">
                      {gruppe.zonen.map((zone) => (
                        <button
                          key={zone.id}
                          type="button"
                          aria-pressed={zonen.includes(zone.id)}
                          onClick={() => toggleZone(zone.id)}
                          className={chipClass(zonen.includes(zone.id))}
                        >
                          <span>{zone.name}</span>
                          <span className="text-white/60">{eur(zone.preis)}</span>
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>

          {zeigeKombiAchselnIntim ? (
            <Hinweis
              text={`Achseln + Intimzone gibt es als Kombi für ${eur(PREIS.kombiAchselnIntim)} statt einzeln ${eur(ACHSELN_INTIM_EINZELN)}.`}
              aktion={`Kombi für ${eur(PREIS.kombiAchselnIntim)} wählen`}
              onClick={() => wechsleZuKombi('kombiAchselnIntim')}
            />
          ) : null}

          {zeigeBeineKomplett ? (
            <Hinweis
              text={`Ober- und Unterschenkel gibt es als Beine komplett für ${eur(PREIS.beineKomplett)} statt einzeln ${eur(BEINE_EINZELN)}.`}
              aktion={`Beine komplett für ${eur(PREIS.beineKomplett)} wählen`}
              onClick={() => wechsleZuKombi('beineKomplett')}
            />
          ) : null}

          {zeigeMaennerKombi ? (
            <Hinweis
              text={`Brust, Bauch, oberer und unterer Rücken gibt es als Männer-Kombi für ${eur(PREIS.kombiMaenner)} statt einzeln ${eur(MAENNER_EINZELN)}.`}
              aktion={`Männer-Kombi für ${eur(PREIS.kombiMaenner)} wählen`}
              onClick={() => wechsleZuKombi('kombiMaenner')}
            />
          ) : null}

          {zeigeGesichtKomplett ? (
            <Hinweis
              text={`Oberlippe, Wangen, Ohren, Kinn oder Kiefer und Hals gibt es als Gesicht komplett AKTION für ${eur(PREIS.gesichtKomplett)} statt einzeln ${eur(GESICHT_EINZELN)}.`}
              aktion={`Gesicht komplett für ${eur(PREIS.gesichtKomplett)} wählen`}
              onClick={() => wechsleZuKombi('gesichtKomplett')}
            />
          ) : null}

          {zeigeGanzkoerperHinweis ? (
            <p className="mb-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/70">
              Ab mehreren Zonen lohnt sich oft unsere Ganzkörper-Aktion für {eur(PREIS.ganzkoerper)} – den genauen
              Umfang klären wir kurz per WhatsApp.
            </p>
          ) : null}

          {einzelneKleineZone ? (
            <div className="mb-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
              <p className="text-sm text-white/70">
                Tipp: Mehrere Zonen lassen sich bequem in einem Termin kombinieren – spart Anfahrt und Zeit.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {!zonen.includes('achseln') ? (
                  <button type="button" className={chipClass(false)} onClick={() => addZone('achseln')}>
                    + Achseln
                  </button>
                ) : null}
                {!zonen.includes('kinnOderKiefer') ? (
                  <button type="button" className={chipClass(false)} onClick={() => addZone('kinnOderKiefer')}>
                    + Kinn oder Kiefer
                  </button>
                ) : null}
                <button type="button" className={chipClass(false)} onClick={() => toggleKombi('gesichtKomplett')}>
                  Gesicht komplett ({eur(PREIS.gesichtKomplett)})
                </button>
              </div>
            </div>
          ) : null}

          <div className="mb-4">
            <p className="mb-2 text-sm font-semibold text-white">Wunschzeit (optional)</p>
            <div className="flex flex-wrap gap-2">
              {ZEITFENSTER.map((fenster) => (
                <button
                  key={fenster}
                  type="button"
                  aria-pressed={zeitfenster === fenster}
                  onClick={() => setZeitfenster((aktuell) => (aktuell === fenster ? null : fenster))}
                  className={chipClass(zeitfenster === fenster)}
                >
                  {fenster}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-sm text-white/60">Ihre Auswahl</p>
                <p className="text-sm text-white">
                  {auswahl.gewaehlteKombis.length === 0 && auswahl.gewaehlteZonen.length === 0
                    ? 'Noch keine Zone gewählt'
                    : [
                        ...auswahl.gewaehlteKombis.map((kombi) => kombi.name),
                        ...auswahl.gewaehlteZonen.map((zone) => zone.name),
                      ].join(', ')}
                </p>
              </div>
              <p className="text-2xl font-bold gradient-text">
                {auswahl.gewaehlteKombis.length === 0 && auswahl.gewaehlteZonen.length === 0
                  ? '—'
                  : eur(auswahl.summe)}
              </p>
            </div>
            <div className="keep-dark">
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-zone-configurator-cta="true"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-green-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-green-900/20 transition-all hover:bg-green-700 sm:text-base"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Auswahl per WhatsApp senden
                <span className="sr-only"> (öffnet neues Fenster)</span>
              </a>
            </div>
            <p className="mt-2 text-center text-xs text-white/50">{WA_VERTRAUEN}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Hinweis({
  text,
  aktion,
  onClick,
}: {
  text: string
  aktion: string
  onClick: () => void
}) {
  return (
    <div className="mb-3 rounded-xl border border-purple-400/40 bg-purple-500/10 px-3 py-2">
      <p className="text-sm text-white/80">{text}</p>
      <button
        type="button"
        onClick={onClick}
        className="mt-2 inline-flex min-h-10 items-center rounded-full border border-purple-400 bg-white/80 px-3 py-1.5 text-sm font-semibold text-white"
      >
        {aktion}
      </button>
    </div>
  )
}
