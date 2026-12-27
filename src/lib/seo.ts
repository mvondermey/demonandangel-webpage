import type { Metadata } from 'next'

const BASE_URL = 'https://demonandangel.eu'
const DEFAULT_SHARE_IMAGE = '/images/logo-removebg-preview.png'

type PageMetadataInput = {
  pathname: string
  title: string
  description: string
  keywords?: string[]
  openGraph?: NonNullable<Metadata['openGraph']>
  robots?: Metadata['robots']
  /** Sprache der Seite (Standard de_DE). Die englische Testseite setzt en_GB. */
  locale?: string
  /** hreflang-Alternativen, z. B. { de: '/preise', en: '/laser-hair-removal-frankfurt' } */
  languages?: Record<string, string>
  /**
   * Abweichende Canonical-URL, z. B. '/preise' wenn diese Seite ein Duplikat ist.
   * Ohne Angabe bleibt die Canonical die eigene pathname.
   */
  canonicalPath?: string
}

/** trailingSlash: true — Canonicals enden wie Sitemap und Live-URLs auf /. */
function toCanonicalUrl(path: string) {
  if (path === '/' || path === '') return `${BASE_URL}/`
  const ohneSlash = path.replace(/\/+$/, '')
  return `${BASE_URL}${ohneSlash}/`
}

export function createPageMetadata({
  pathname,
  title,
  description,
  keywords,
  openGraph,
  robots,
  locale = 'de_DE',
  languages,
  canonicalPath,
}: PageMetadataInput): Metadata {
  const canonical = toCanonicalUrl(canonicalPath ?? pathname)
  const languageAlternates = languages
    ? Object.fromEntries(
        Object.entries(languages).map(([lang, path]) => [lang, toCanonicalUrl(path)])
      )
    : undefined

  return {
    title,
    description,
    keywords,
    robots,
    alternates: {
      canonical,
      ...(languageAlternates ? { languages: languageAlternates } : {}),
    },
    openGraph: {
      type: 'website',
      locale,
      siteName: 'Demon (And) Angel',
      title,
      description,
      url: canonical,
      images: [
        {
          url: DEFAULT_SHARE_IMAGE,
          width: 1200,
          height: 1200,
          alt: 'Demon (And) Angel - Laser Haarentfernung Frankfurt',
        },
      ],
      ...openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_SHARE_IMAGE],
    },
  }
}
