'use client'

import { useEffect, useState } from 'react'

const heroImages = [
  '/images/hero-1',
  '/images/hero-2',
  '/images/hero-3',
  '/images/hero-4',
  '/images/hero-5',
  '/images/hero-6',
  '/images/hero-7',
  '/images/hero-8',
  '/images/hero-9',
]

// React 18 kennt "fetchpriority" noch nicht in den JSX-Typen, gueltiges HTML ist
// es trotzdem — es sagt dem Browser, dass dieses Bild das wichtigste der Seite ist.
const HOHE_PRIORITAET = { fetchpriority: 'high' } as unknown as Record<string, string>

/**
 * Hero-Diashow.
 *
 * Wichtig fürs Tempo: es wird zunächst NUR das erste Bild ausgeliefert.
 * Vorher standen alle neun Bilder mit loading="eager" im HTML — der Browser
 * hat sie parallel geladen, und das sichtbare erste Bild musste sich die
 * Leitung mit acht unsichtbaren teilen. Das war die Hauptursache für den
 * gemessenen LCP von 6,1 s (Lighthouse mobil, 23.08.2026).
 *
 * Jetzt: Bild 1 mit hoher Priorität, die Rotation startet erst nach dem
 * Seiten-Load, und jedes weitere Bild kommt genau eine Runde bevor es
 * gebraucht wird dazu. Einmal geladene Bilder bleiben im DOM.
 */
export default function HeroGallery() {
  const [currentIndex, setCurrentIndex] = useState(0)
  // Bis zu welchem Index Bilder im DOM stehen dürfen. Wächst nur, damit
  // bereits geladene Bilder beim Rundenwechsel nicht wieder verschwinden.
  const [mountedUpTo, setMountedUpTo] = useState(0)
  const [started, setStarted] = useState(false)

  // Rotation erst starten, wenn die Seite fertig geladen ist.
  useEffect(() => {
    if (document.readyState === 'complete') {
      setStarted(true)
      return
    }
    const onLoad = () => setStarted(true)
    window.addEventListener('load', onLoad, { once: true })
    return () => window.removeEventListener('load', onLoad)
  }, [])

  useEffect(() => {
    if (!started) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [started])

  // Immer ein Bild Vorlauf halten: sobald die Rotation laeuft, darf das jeweils
  // naechste Bild schon in den DOM. So ist es geladen, wenn eingeblendet wird.
  useEffect(() => {
    if (!started) return
    const naechstes = Math.min(currentIndex + 1, heroImages.length - 1)
    setMountedUpTo((prev) => Math.max(prev, naechstes))
  }, [started, currentIndex])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {heroImages.slice(0, mountedUpTo + 1).map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <picture>
            <source srcSet={`${image}.webp`} type="image/webp" />
            <img
              src={`${image}.jpg`}
              alt={`Laser Haarentfernung Frankfurt ${index + 1} - Professionelle Behandlung`}
              className="w-full h-full object-cover object-top md:object-center"
              width={1600}
              height={1067}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              {...(index === 0 ? HOHE_PRIORITAET : {})}
            />
          </picture>
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/35 via-slate-950/25 to-purple-950/35" />
        </div>
      ))}
    </div>
  )
}
