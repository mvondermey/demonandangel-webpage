import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://demonandangel.eu'
  
  const routes = [
    '',
    '/dauerhafte-haarentfernung-frankfurt',
    '/laser-haarentfernung-frankfurt',
    '/laser-haarentfernung-offenbach',
    '/preise',
    // /laser-haarentfernung-frankfurt-preise bleibt erreichbar, canonicalisiert
    // aber auf /preise/ — deshalb nicht in der Sitemap (kein Ranking-Split).
    '/kontakt',
    '/faq',
    '/technologie',
    '/alexandrit-oder-diodenlaser',
    '/wohlfuehlen',
    '/galerie',
    '/bewertungen',
    '/why-demonandangel',
    '/wie-viele-sitzungen-laser-haarentfernung',
    '/laser-haarentfernung-bei-gebraeunter-haut',
    '/kann-laser-haarentfernung-verbrennen',
    '/laser-haarentfernung-gesicht',
    '/laser-haarentfernung-intimbereich',
    '/laser-haarentfernung-maenner',
    '/laser-haarentfernung-frauen',
    '/schmerzfreie-laser-haarentfernung',
    '/laser-hair-removal-frankfurt',
    '/impressum',
    '/datenschutz',
    '/agb',
  ]

  return routes.map((route) => ({
    // trailingSlash: true — jede Sitemap-URL endet auf genau einem Schrägstrich.
    url: route === '' ? `${baseUrl}/` : `${baseUrl}${route}/`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : route === '/preise' ? 0.9 : 0.8,
  }))
}
