/**
 * Client-side Google Ads click-ID and UTM capture.
 *
 * Static export has no server, so attribution lives in localStorage for 90 days.
 * Storage access is wrapped in try/catch for private mode and blocked storage.
 * When storage is unavailable, a module-level memory copy keeps the click ID
 * across App Router client navigations for the rest of the session.
 */

export const ATTRIBUTION_STORAGE_KEY = 'da_attribution'
export const ATTRIBUTION_TTL_MS = 90 * 24 * 60 * 60 * 1000

export const CLICK_ID_KEYS = ['gclid', 'gbraid', 'wbraid'] as const
export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const

export type ClickIdKey = (typeof CLICK_ID_KEYS)[number]
export type UtmKey = (typeof UTM_KEYS)[number]

export type AttributionRecord = {
  gclid?: string
  gbraid?: string
  wbraid?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  landing_page: string
  captured_at: string
}

export type ClickIdRef = {
  key: ClickIdKey
  value: string
}

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[]
}

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0

export function readSearchParam(search: string, key: string): string | undefined {
  try {
    const value = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search).get(key)
    return isNonEmptyString(value) ? value.trim() : undefined
  } catch {
    return undefined
  }
}

export function clickIdFromSearch(search: string): ClickIdRef | undefined {
  for (const key of CLICK_ID_KEYS) {
    const value = readSearchParam(search, key)
    if (value) return { key, value }
  }
  return undefined
}

export function storedClickId(record: AttributionRecord | null | undefined): ClickIdRef | undefined {
  if (!record) return undefined
  for (const key of CLICK_ID_KEYS) {
    const value = record[key]
    if (isNonEmptyString(value)) return { key, value: value.trim() }
  }
  return undefined
}

export function isAttributionFresh(
  record: AttributionRecord | null | undefined,
  now: number = Date.now()
): boolean {
  if (!record || !isNonEmptyString(record.captured_at) || !isNonEmptyString(record.landing_page)) {
    return false
  }
  const captured = Date.parse(record.captured_at)
  if (Number.isNaN(captured)) return false
  return now - captured < ATTRIBUTION_TTL_MS && captured - now < 60_000
}

function compactRecord(
  input: Partial<AttributionRecord> & Pick<AttributionRecord, 'landing_page' | 'captured_at'>
): AttributionRecord {
  const record: AttributionRecord = {
    landing_page: input.landing_page,
    captured_at: input.captured_at,
  }
  for (const key of CLICK_ID_KEYS) {
    const value = input[key]
    if (isNonEmptyString(value)) record[key] = value.trim()
  }
  for (const key of UTM_KEYS) {
    const value = input[key]
    if (isNonEmptyString(value)) record[key] = value.trim()
  }
  return record
}

/** Session fallback when localStorage is blocked, empty, or throws. */
let memoryAttribution: AttributionRecord | null = null

function readMemoryAttribution(now: number): AttributionRecord | null {
  if (!memoryAttribution || !isAttributionFresh(memoryAttribution, now)) {
    memoryAttribution = null
    return null
  }
  return compactRecord(memoryAttribution)
}

export function captureAttributionFromLocation(
  search: string,
  pathname: string,
  now: Date = new Date()
): AttributionRecord | null {
  const captured: Partial<AttributionRecord> = {}
  let hasSignal = false

  for (const key of CLICK_ID_KEYS) {
    const value = readSearchParam(search, key)
    if (value) {
      captured[key] = value
      hasSignal = true
    }
  }
  for (const key of UTM_KEYS) {
    const value = readSearchParam(search, key)
    if (value) {
      captured[key] = value
      hasSignal = true
    }
  }

  if (!hasSignal) return null

  return compactRecord({
    ...captured,
    landing_page: pathname || '/',
    captured_at: now.toISOString(),
  })
}

/**
 * Decide the record to persist.
 * A click ID in the current URL always wins (new ad click).
 * A still-valid stored click ID is kept across internal navigations without click params.
 */
export function nextAttributionRecord(
  stored: AttributionRecord | null,
  incoming: AttributionRecord | null,
  now: number = Date.now()
): AttributionRecord | null {
  const storedFresh = isAttributionFresh(stored, now) ? stored : null
  const incomingClick = incoming ? storedClickId(incoming) : undefined

  if (incomingClick && incoming) return incoming
  if (storedFresh && storedClickId(storedFresh)) return storedFresh
  if (incoming) return incoming
  return storedFresh
}

export function readStoredAttribution(now: number = Date.now()): AttributionRecord | null {
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY)
    if (!raw) return readMemoryAttribution(now)
    const parsed = JSON.parse(raw) as AttributionRecord
    if (!isAttributionFresh(parsed, now)) {
      try {
        window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY)
      } catch {
        // Restricted storage: ignore cleanup failures.
      }
      return readMemoryAttribution(now)
    }
    const record = compactRecord(parsed)
    memoryAttribution = record
    return record
  } catch {
    return readMemoryAttribution(now)
  }
}

export function writeStoredAttribution(record: AttributionRecord): void {
  memoryAttribution = compactRecord(record)
  try {
    window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(memoryAttribution))
  } catch {
    // Private mode / blocked storage: the in-memory copy survives client navigations.
  }
}

export function persistAttributionFromWindow(now: Date = new Date()): AttributionRecord | null {
  if (typeof window === 'undefined') return null
  const stored = readStoredAttribution(now.getTime())
  const incoming = captureAttributionFromLocation(
    window.location.search,
    window.location.pathname,
    now
  )
  const next = nextAttributionRecord(stored, incoming, now.getTime())
  if (next && next !== stored) writeStoredAttribution(next)
  return next
}

export function appendWhatsAppClickRef(href: string, record: AttributionRecord | null): string {
  const click = storedClickId(record)
  if (!click) return href

  try {
    const url = new URL(href, 'https://wa.me')
    const text = url.searchParams.get('text') ?? ''
    if (text.includes('[Ref:')) return href
    const refLine = `[Ref: ${click.key}=${click.value}]`
    url.searchParams.set('text', text ? `${text}\n${refLine}` : refLine)
    return url.toString()
  } catch {
    return href
  }
}

export function omitEmptyFields<T extends Record<string, unknown>>(input: T): Record<string, unknown> {
  const output: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(input)) {
    if (value === undefined || value === null) continue
    if (typeof value === 'string' && value.trim() === '') continue
    output[key] = value
  }
  return output
}

export function ensureDataLayer(): Record<string, unknown>[] {
  const w = window as DataLayerWindow
  w.dataLayer = w.dataLayer || []
  return w.dataLayer
}

export function pushCtaClickEvent(payload: {
  cta_type: 'whatsapp' | 'phone'
  page_path: string
  link_text?: string
  gclid?: string
  gbraid?: string
  wbraid?: string
  utm_source?: string
  utm_campaign?: string
}): void {
  const dataLayer = ensureDataLayer()
  dataLayer.push(
    omitEmptyFields({
      event: 'da_cta_click',
      ...payload,
    })
  )
}
