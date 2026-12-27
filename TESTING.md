# Demon (And) Angel Website - Testing Guide

## Automatische Rauchprobe (seit 06.09.2026)

```bash
npm run build   # out/ neu erzeugen — sonst prueft die Probe einen alten Stand
npm run smoke   # = node tools/smoke/check_build.js
```

Die Probe liest die Quellen der Wahrheit (`src/lib/kontakt.ts`,
`src/lib/prices.ts`, `src/data/google-reviews.json`) und vergleicht sie mit dem
gebauten `out/`. Sie braucht **keine** Abhaengigkeiten, nur node. Geprueft wird:

| # | Pruefung | Warum sie Geld wert ist |
|---|---|---|
| 1 | Jede Route unter `src/app` liegt gebaut vor | eine fehlende Seite = ein toter Ads-Link |
| 2 | `wa.me/<Nummer>` und Telefonnummer auf jeder Seite | WhatsApp ist der Buchungskanal |
| 3 | keine fremde Mobilnummer im Markup | Altbestand/Tippfehler leitet Kunden weg |
| 4 | vorbefuellter WhatsApp-Text passt zur Seite | CEO-Richtung 01.09. |
| 5 | keine Transliterationen ("fuer", "maenner") im sichtbaren Text | Vertrauensschaden |
| 6 | Bewertungszahl = `google-reviews.json` | eine zu hohe Zahl ist irrefuehrend (UWG) |
| 7 | Kernpreise aus `prices.ts` stehen auf `/preise` | falscher Preis = Streit an der Kasse |
| 8 | `sitemap.xml` deckt alle Seiten ab | Ausnahmen: `/preise-pdf` (Druckansicht), `/laser-haarentfernung-frankfurt-preise` (Canonical auf `/preise/`) |
| 10 | Keine Altwerte `20:00` / `3-Wellenlängen`; Studio-Fakten aus `studio.ts` | Google sonst mit gemischten Snippets |
| 11 | Canonical von `/laser-haarentfernung-frankfurt-preise/` zeigt auf `/preise/` | sonst Keyword-Kannibalisierung |

**Exit 1 = mindestens ein Befund.** Gedacht als Schritt *vor* `deploy.sh`.

**Was die Probe NICHT kann:** sie sieht nur das gebaute HTML, kein Verhalten im
Browser (Klickpfade, Formulare, Ladezeit) und kein Aussehen. Und sie ist nur so
gut wie ihre Wortliste — neue Transliterationen muessen in
`tools/smoke/check_build.js` nachgetragen werden.

**Vorgeschichte:** Vorher gab es genau eine Testdatei,
`__tests__/homepage.test.js`. Sie lief seit Langem nicht (kein jest, kein
`npm test`, Import auf `../app/page` statt `src/app/page`), und zwei ihrer fuenf
Erwartungen bezogen sich auf Text, der laengst nicht mehr auf der Startseite
stand. Am 06.09.2026 entfernt und durch diese Probe ersetzt.

---

## Manuelle Checkliste (unveraendert)

## Images Status ✅
Stand 10.09.2026 — jede Zeile gegen `src/` geprueft (`grep -rl` je Dateiname),
nicht aus dem Gedaechtnis fortgeschrieben:

- `/images/logo-removebg-preview.png` - Logo in Header, Footer, Favicon, OG-Bild, Preis-PDF
- `/images/hero-1..9` (`.webp` mit `.jpg`-Fallback) - `HeroGallery.tsx`, Referenz **ohne Endung**
  (`'/images/hero-1'` + Endung zur Laufzeit) → eine Dateinamen-Suche findet sie NICHT.
  Wer hier aufraeumt, loescht sonst benutzte Bilder.
- `/images/hero-bg.jpg` - Galerie
- `/images/laser-epilation.jpg` - Startseite, `/technologie`, Galerie
- `/images/young-beautiful-woman.jpg` - Startseite, `/wohlfuehlen`, Galerie
- `/images/beautiful-female-legs.jpg` - Startseite, `/wohlfuehlen`, Galerie
- `/images/2149134359.jpg` - Startseite, Galerie
- `/images/maenner-behandlung.jpg` - Startseite
- `/images/angel-side.png`, `/images/demon-side.png` - `/wohlfuehlen`
- `/images/brunette-woman.jpg` - Galerie

**Nicht mehr benutzt (13 Dateien, zusammen ~10,0 MB, 0 Treffer in `src/` UND in `out/`):**
`angel-gentleness-new.png`, `demon-angel-balance-new.png`, `demon-angel-balance-newest.png`,
`demon-angel-duality.png`, `demon-power-new.png`, `gallery-bg.jpg`, `logo.jpg`,
`logo-large.jpg`, `logo-small.jpg`, `logo-variant1.jpg` … `logo-variant4.jpg`.
`logo.jpg` stand hier bis heute als „Used in Header and Footer" — das war falsch,
Header und Footer benutzen `logo-removebg-preview.png`.

## Text Content Status ✅
All text content is included:

### Homepage
- Hero section with main value proposition
- Technology explanation (4-Wellenlängen)
- Benefits/Vorteile section
- Customer reviews/testimonials
- Treatment areas overview
- Call-to-action sections

### Pricing Page (/preise)
- Individual treatment prices
- Package deals (6 & 12 Zonen)
- Important information section
- Contact CTAs

### Treatment Pages
- Face treatments (/laser-haarentfernung-gesicht)
- Intimate area (/laser-haarentfernung-intimbereich)
- Men treatments (/laser-haarentfernung-maenner)
- Pain-free treatment (/schmerzfreie-laser-haarentfernung)

### Other Pages
- FAQ page (/faq)
- Contact page (/kontakt)

## Testing Checklist

### Visual Testing
- [ ] Logo displays correctly in header and footer
- [ ] All images load without errors
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Navigation menu functions properly
- [ ] Package pricing displays correctly

### Content Testing  
- [ ] All German text is properly displayed
- [ ] Phone numbers and contact info are correct
- [ ] Pricing information matches original website
- [ ] SEO metadata is present

### Functional Testing
- [ ] All navigation links work
- [ ] Contact buttons and WhatsApp links function
- [ ] Forms (if any) submit correctly
- [ ] Social media links work

### SEO Testing
- [ ] Page titles are descriptive
- [ ] Meta descriptions are present
- [ ] Google verification code is correct
- [ ] Sitemap generates properly

## How to Test

1. **Local Development**:
   ```bash
   npm install
   npm run dev
   ```
   Visit: http://localhost:3000

2. **Build Test**:
   ```bash
   npm run build
   npm run start
   ```

3. **Image Testing**:
   - Check each image loads in browser dev tools
   - Verify alt text is present for accessibility
   - Test image optimization

4. **Content Verification**:
   - Compare with original website content
   - Check German text formatting
   - Verify pricing accuracy

## Current Status: READY FOR TESTING ✅

All images and text content are included. The website is ready for local testing and deployment.
