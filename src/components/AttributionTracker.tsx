'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import {
  appendWhatsAppClickRef,
  persistAttributionFromWindow,
  pushCtaClickEvent,
  readStoredAttribution,
} from '@/lib/attribution'

function linkText(anchor: HTMLAnchorElement): string | undefined {
  const text = (anchor.innerText || anchor.textContent || '').replace(/\s+/g, ' ').trim()
  if (text) return text
  const aria = anchor.getAttribute('aria-label')?.trim()
  return aria || undefined
}

function currentAttribution() {
  return persistAttributionFromWindow() ?? readStoredAttribution()
}

/**
 * Invisible site-wide tracker:
 * - stores gclid/gbraid/wbraid + UTMs for 90 days
 * - appends a short click-ID ref to WhatsApp messages at click time
 * - pushes da_cta_click into the existing GTM dataLayer
 *
 * Static HTML hrefs stay unchanged so the export and smoke probe keep working.
 */
export default function AttributionTracker() {
  const pathname = usePathname()

  useEffect(() => {
    persistAttributionFromWindow()
  }, [pathname])

  useEffect(() => {
    persistAttributionFromWindow()

    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a')
      if (!(anchor instanceof HTMLAnchorElement)) return

      const href = anchor.getAttribute('href') || ''
      const isWhatsApp = href.includes('wa.me/')
      const isPhone = href.startsWith('tel:')
      if (!isWhatsApp && !isPhone) return

      const attribution = currentAttribution()

      if (isWhatsApp && attribution) {
        const nextHref = appendWhatsAppClickRef(anchor.href, attribution)
        if (nextHref !== anchor.href) anchor.href = nextHref
      }

      pushCtaClickEvent({
        cta_type: isWhatsApp ? 'whatsapp' : 'phone',
        page_path: window.location.pathname,
        link_text: linkText(anchor),
        gclid: attribution?.gclid,
        gbraid: attribution?.gbraid,
        wbraid: attribution?.wbraid,
        utm_source: attribution?.utm_source,
        utm_campaign: attribution?.utm_campaign,
      })
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
