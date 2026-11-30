import Link from 'next/link'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { WA_VERTRAUEN } from '@/lib/kontakt'

type HeroAction = {
  label: string
  href: string
  kind?: 'phone' | 'whatsapp' | 'link'
}

type HeroLink = {
  label: string
  href: string
}

type MarketingHeroProps = {
  eyebrow?: string
  title: string
  description: string
  highlights?: string[]
  primaryAction: HeroAction
  secondaryAction?: HeroAction
  supportingLinks?: HeroLink[]
  align?: 'left' | 'center'
  /** Vertrauenszeile unter dem WhatsApp-Knopf; Standard ist die deutsche. */
  trustLine?: string
}

function ActionIcon({ kind }: { kind?: HeroAction['kind'] }) {
  if (kind === 'phone') {
    return <Phone className="h-5 w-5" />
  }

  if (kind === 'whatsapp') {
    return <MessageCircle className="h-5 w-5" />
  }

  return <ArrowRight className="h-5 w-5" />
}

function isInternalHref(href: string) {
  return href.startsWith('/')
}

export default function MarketingHero({
  eyebrow,
  title,
  description,
  highlights = [],
  primaryAction,
  secondaryAction,
  supportingLinks = [],
  align = 'left',
  trustLine = WA_VERTRAUEN,
}: MarketingHeroProps) {
  const isCentered = align === 'center'

  return (
    <section className="page-hero relative overflow-hidden">
      <div className="page-hero-glow page-hero-glow-primary" />
      <div className="page-hero-glow page-hero-glow-secondary" />
      <div className={`relative z-10 mx-auto max-w-6xl px-6 ${isCentered ? 'text-center' : ''}`}>
        <div className={`flex flex-col ${isCentered ? 'mx-auto max-w-4xl' : 'max-w-3xl'}`}>
          {eyebrow ? (
            <div className={`mb-6 flex ${isCentered ? 'justify-center' : ''}`}>
              <span className="page-eyebrow">{eyebrow}</span>
            </div>
          ) : null}

          <h1 className="mb-4 text-[clamp(1.7rem,8.8vw,2.25rem)] font-bold leading-tight hyphens-auto [overflow-wrap:anywhere] sm:mb-6 sm:text-5xl md:text-6xl">
            <span className="gradient-text">{title}</span>
          </h1>

          <p className={`page-hero-copy mb-6 text-lg sm:mb-8 sm:text-xl md:text-2xl ${isCentered ? 'mx-auto' : ''}`}>{description}</p>

          {highlights.length > 0 ? (
            <div className={`order-1 mt-6 flex flex-wrap gap-3 sm:order-none sm:mb-8 sm:mt-0 ${isCentered ? 'justify-center' : ''}`}>
              {highlights.map((highlight) => (
                <span key={highlight} className="page-highlight-pill">
                  {highlight}
                </span>
              ))}
            </div>
          ) : null}

          <div className={`flex flex-col gap-4 sm:flex-row ${isCentered ? 'justify-center' : ''}`}>
            {isInternalHref(primaryAction.href) ? (
              <Link href={primaryAction.href} className="btn-primary inline-flex items-center justify-center gap-2">
                <ActionIcon kind={primaryAction.kind} />
                {primaryAction.label}
              </Link>
            ) : (
              <a href={primaryAction.href} className="btn-primary inline-flex items-center justify-center gap-2">
                <ActionIcon kind={primaryAction.kind} />
                {primaryAction.label}
              </a>
            )}

            {secondaryAction ? (
              isInternalHref(secondaryAction.href) ? (
                <Link
                  href={secondaryAction.href}
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  <ActionIcon kind={secondaryAction.kind} />
                  {secondaryAction.label}
                </Link>
              ) : (
                <a
                  href={secondaryAction.href}
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  <ActionIcon kind={secondaryAction.kind} />
                  {secondaryAction.label}
                </a>
              )
            ) : null}
          </div>

          {primaryAction.kind === 'whatsapp' ? (
            <p className={`mt-3 text-sm text-white/60 ${isCentered ? 'text-center' : ''}`}>
              {trustLine}
            </p>
          ) : null}

          {supportingLinks.length > 0 ? (
            <div className={`order-2 mt-6 flex flex-wrap gap-3 text-sm sm:order-none ${isCentered ? 'justify-center' : ''}`}>
              {supportingLinks.map((link) => (
                <Link key={link.href} href={link.href} className="page-support-link">
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
