import type { Metadata } from 'next'
import { ChevronDown } from 'lucide-react'
import MarketingHero from '@/components/MarketingHero'
import PageCTA from '@/components/PageCTA'
import { createPageMetadata } from '@/lib/seo'
import { waHref, WA_TEXTE } from '@/lib/kontakt'

const WA_TEXT = WA_TEXTE['/faq']

// FAQ Schema for SEO
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Wie funktioniert die Laser Haarentfernung?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Der Laserstrahl wird vom Melanin (Farbstoff) im Haar absorbiert und in Wärme umgewandelt. Diese Wärme zerstört die Haarwurzel, ohne das umliegende Gewebe zu beschädigen. Dadurch wird das Haarwachstum dauerhaft gestoppt. Unser 4-Wellenlängen-Diodenlaser (755, 808, 940 und 1064 nm) erkennt per KI-Hauterkennung Ihren Haut- und Haartyp und passt die Laser-Parameter in Echtzeit an.'
      }
    },
    {
      '@type': 'Question',
      name: 'Ist die Behandlung schmerzhaft?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Unsere moderne 4-Wellenlängen-Technologie mit Kontaktkühlung bis −36 °C macht die Behandlung schmerzfrei. Sie spüren nur ein leichtes Kribbeln oder Wärme. Ultraschallgel ist mit dem neuen Gerät nicht mehr nötig.'
      }
    },
    {
      '@type': 'Question',
      name: 'Wie viele Behandlungen sind notwendig?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Für optimale Ergebnisse empfehlen wir 4-6 Behandlungen im Abstand von 4-8 Wochen. Die genaue Anzahl hängt von Haartyp, Hautfarbe und der zu behandelnden Zone ab.'
      }
    },
    {
      '@type': 'Question',
      name: 'Wie bereite ich mich auf die Behandlung vor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Rasieren Sie die zu behandelnde Zone 1-2 Tage vor dem Termin. Vermeiden Sie Sonnenbäder und Selbstbräuner 2 Wochen vorher. Wachsen, Epilieren oder Zupfen sollten 4 Wochen vor der Behandlung vermieden werden.'
      }
    },
    {
      '@type': 'Question',
      name: 'Kann ich mich behandeln lassen, wenn ich gebräunt bin?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Auf frischer Bräune behandeln wir nicht, weil das Risiko für Verbrennungen und Flecken höher ist. Mindestens 2 Wochen vorher kein Sonnenbad und kein Solarium. Ist die Haut dann noch sichtbar gebräunt, warten wir, bis die Bräune verblasst ist.'
      }
    },
    {
      '@type': 'Question',
      name: 'Kostet die Erstberatung etwas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die Beratung vor Ihrer ersten Behandlung ist im Behandlungspreis inklusive. Ein reiner Beratungstermin ohne anschließende Behandlung kostet 25 € — dieser Betrag wird bei der ersten Behandlung vollständig angerechnet. Bei der Beratung machen wir einen Probeschuss an Ihrer Wunschzone – so spüren Sie vorab selbst, wie schmerzfrei die Behandlung ist. Wir analysieren Ihren Hauttyp, besprechen Ihre Ziele und erstellen einen maßgeschneiderten Behandlungsplan für optimale Ergebnisse.'
      }
    }
  ]
}

export const metadata: Metadata = createPageMetadata({
  pathname: '/faq',
  title: 'FAQ - Häufig gestellte Fragen zur Laser Haarentfernung Frankfurt',
  description: 'Antworten auf häufig gestellte Fragen zur Laser Haarentfernung bei Demon (And) Angel in Frankfurt. Alles über Behandlung, Kosten, Ablauf und NiSV-Zertifizierung.',
  keywords: ['FAQ laser haarentfernung', 'fragen haarentfernung frankfurt', 'diodenlaser fragen', 'haarentfernung ablauf', 'laser behandlung fragen', 'NiSV zertifizierung', 'schmerzfreie haarentfernung fragen'],
  openGraph: {
    title: 'FAQ - Häufig gestellte Fragen | Demon (And) Angel Frankfurt',
    description: 'Antworten auf alle Fragen zur dauerhaften Laser Haarentfernung in Frankfurt.',
  },
})

const faqCategories = [
  {
    name: 'Allgemeine Fragen',
    faqs: [
      {
        question: 'Wie funktioniert die Laser Haarentfernung?',
        answer: 'Der Laserstrahl wird vom Melanin (Farbstoff) im Haar absorbiert und in Wärme umgewandelt. Diese Wärme zerstört die Haarwurzel, ohne das umliegende Gewebe zu beschädigen. Dadurch wird das Haarwachstum dauerhaft gestoppt. Unser 4-Wellenlängen-Diodenlaser (755, 808, 940 und 1064 nm) erkennt per KI-Hauterkennung Ihren Haut- und Haartyp und passt die Laser-Parameter in Echtzeit an.',
      },
      {
        question: 'Ist die Behandlung schmerzhaft?',
        answer: 'Unsere moderne 4-Wellenlängen-Technologie mit Kontaktkühlung bis −36 °C macht die Behandlung schmerzfrei. Sie spüren nur ein leichtes Kribbeln oder Wärme. Ultraschallgel ist mit dem neuen Gerät nicht mehr nötig.',
      },
      {
        question: 'Wie viele Behandlungen sind notwendig?',
        answer: 'Für optimale Ergebnisse empfehlen wir 4-6 Behandlungen im Abstand von 4-8 Wochen. Die genaue Anzahl hängt von Haartyp, Hautfarbe und der zu behandelnden Zone ab.',
      },
    ],
  },
  {
    name: 'Vor der Behandlung',
    faqs: [
      {
        question: 'Wie bereite ich mich auf die Behandlung vor?',
        answer: 'Rasieren Sie die zu behandelnde Zone 1-2 Tage vor dem Termin. Vermeiden Sie Sonnenbäder und Selbstbräuner 2 Wochen vorher. Wachsen, Epilieren oder Zupfen sollten 4 Wochen vor der Behandlung vermieden werden.',
      },
      {
        question: 'Kann ich mich behandeln lassen, wenn ich gebräunt bin?',
        answer: 'Auf frischer Bräune behandeln wir nicht, weil das Risiko für Verbrennungen und Flecken höher ist. Mindestens 2 Wochen vorher kein Sonnenbad und kein Solarium. Ist die Haut dann noch sichtbar gebräunt, warten wir, bis die Bräune verblasst ist.',
      },
      {
        question: 'Kostet die Erstberatung etwas?',
        answer: 'Die Beratung vor Ihrer ersten Behandlung ist im Behandlungspreis inklusive. Ein reiner Beratungstermin ohne anschließende Behandlung kostet 25 € — dieser Betrag wird bei der ersten Behandlung vollständig angerechnet. Bei der Beratung machen wir einen Probeschuss an Ihrer Wunschzone – so spüren Sie vorab selbst, wie schmerzfrei die Behandlung ist. Wir analysieren Ihren Hauttyp, besprechen Ihre Ziele und erstellen einen maßgeschneiderten Behandlungsplan für optimale Ergebnisse.',
      },
    ],
  },
  {
    name: 'Während der Behandlung',
    faqs: [
      {
        question: 'Wie lange dauert eine Behandlung?',
        answer: 'Die Dauer variiert je nach Körperzone: Oberlippe ca. 10 Minuten, Achseln ca. 15 Minuten, Beine komplett ca. 60 Minuten. Die genauen Zeiten finden Sie in unserer Preisliste.',
      },
      {
        question: 'Kann ich eine weibliche oder männliche Behandlungsperson wählen?',
        answer: 'Behandlerin oder Behandler – so, wie es zu Ihnen passt. In der Regel ordnen wir das passend zu; haben Sie einen Wunsch, sagen Sie ihn uns einfach bei der Terminanfrage. Wir legen großen Wert auf Ihre Privatsphäre und Ihr Wohlbefinden.',
      },
      {
        question: 'Welche Körperzonen können behandelt werden?',
        answer: 'Wir behandeln alle Körperzonen: Gesicht, Achseln, Arme, Beine, Rücken, Brust, Bauch und Intimbereich. Sowohl für Frauen als auch für Männer.',
      },
    ],
  },
  {
    name: 'Nach der Behandlung',
    faqs: [
      {
        question: 'Was muss ich nach der Behandlung beachten?',
        answer: 'Vermeiden Sie direkte Sonneneinstrahlung und Solarien für 2 Wochen. Verwenden Sie Sonnenschutz (LSF 50+). Verzichten Sie 24 Stunden auf Sport, Sauna und heiße Bäder. Leichte Rötungen sind normal und klingen schnell ab.',
      },
      {
        question: 'Wann sehe ich erste Ergebnisse?',
        answer: 'Die behandelten Haare fallen innerhalb von 1-3 Wochen nach der Behandlung aus. Bereits nach der ersten Sitzung sehen Sie eine deutliche Reduzierung des Haarwuchses.',
      },
      {
        question: 'Ist das Ergebnis wirklich dauerhaft?',
        answer: 'Ja, die zerstörten Haarwurzeln produzieren keine neuen Haare mehr. Nach Abschluss der Behandlungsserie genießen Sie dauerhaft glatte Haut. Neue Haare durch hormonelle Veränderungen entfernen wir mit einer kurzen Auffrischung.',
      },
    ],
  },
  {
    name: 'Preise & Termine',
    faqs: [
      {
        question: 'Wie kann ich einen Termin buchen?',
        answer: 'Am schnellsten erreichen Sie uns per WhatsApp unter 015238228127. Sie können uns auch anrufen oder eine E-Mail an info@demonandangel.com senden.',
      },
      {
        question: 'Welche Zahlungsmethoden werden akzeptiert?',
        answer: 'Wir akzeptieren Barzahlung, EC-Karte und alle gängigen Kreditkarten.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      {/* FAQ Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MarketingHero
        eyebrow="Antworten vor dem ersten Termin"
        title="FAQ zur Laser Haarentfernung"
        description="Hier finden Sie die wichtigsten Antworten zu Behandlung, Vorbereitung, Preisen, Hauttypen und Nachsorge bei Demon (And) Angel in Frankfurt."
        highlights={['Erstberatung inklusive', 'Fragen zu Preisen', 'Antworten zur Nachsorge']}
        primaryAction={{ label: 'WhatsApp schreiben', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Kontakt aufnehmen', href: '/kontakt' }}
        supportingLinks={[
          { label: 'Preise', href: '/preise' },
          { label: 'Bewertungen', href: '/bewertungen' },
          { label: 'Technologie', href: '/technologie' },
        ]}
      />

      {/* FAQ Categories */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          {faqCategories.map((category) => (
            <div key={category.name} className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">{category.name}</h2>
              <div className="space-y-4">
                {category.faqs.map((faq) => (
                  <details key={faq.question} className="card group">
                    <summary className="flex items-center justify-between cursor-pointer list-none">
                      <span className="text-lg font-medium text-white pr-4">{faq.question}</span>
                      <ChevronDown className="h-5 w-5 text-purple-400 flex-shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-4 text-white/70 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <PageCTA
        title="Noch Fragen offen?"
        description="Wenn Ihre Frage hier noch nicht beantwortet wurde, klären wir sie gern persönlich per WhatsApp, Telefon oder vor Ort in Frankfurt."
        primaryAction={{ label: 'WhatsApp schreiben', href: waHref(WA_TEXT), kind: 'whatsapp' }}
        secondaryAction={{ label: 'Kontakt aufnehmen', href: '/kontakt' }}
      />
    </>
  )
}
