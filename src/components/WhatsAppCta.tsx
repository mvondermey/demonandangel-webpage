'use client'

import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { waHref, waTextFuerPfad } from '@/lib/kontakt'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  children: ReactNode
}

/**
 * WhatsApp-Knopf der globalen Elemente (Header, Footer, Sticky-Knopf).
 *
 * Nimmt den vorbefuellten Text der Seite, auf der er gerade steht - aus
 * derselben Tabelle, aus der sich auch die Knoepfe im Seiteninhalt bedienen
 * (WA_TEXTE in lib/kontakt). Vorher trugen diese drei Knoepfe auf jeder Seite
 * denselben Standardsatz; Anja konnte im Postfach nicht sehen, woher jemand kam.
 *
 * Ohne JavaScript bleibt der Standardsatz stehen - der Knopf funktioniert also
 * in jedem Fall.
 */
export default function WhatsAppCta({ children, ...rest }: Props) {
  const pathname = usePathname()
  return (
    <a href={waHref(waTextFuerPfad(pathname))} {...rest}>
      {children}
    </a>
  )
}
