'use client'

import Link from 'next/link'
import { Phone, Download, ArrowLeft } from 'lucide-react'
import { kategorien } from '@/lib/prices'
import { waHref, TEL_HREF, WA_TEXTE } from '@/lib/kontakt'

const WA_TEXT = WA_TEXTE['/preise-pdf']


export default function PreisePdfPage() {
  return (
    <div className="min-h-screen bg-white text-black p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link href="/preise" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="h-5 w-5" />
          Zurück zur Preisübersicht
        </Link>
        
        <div className="text-center mb-8">
          <img src="/images/logo-removebg-preview.png" alt="Demon (And) Angel Logo" className="h-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Demon (And) Angel</h1>
          <p className="text-gray-600">Dauerhafte Laser Haarentfernung Frankfurt</p>
          <p className="text-sm text-gray-500">Europa-Allee 41-43, 60327 Frankfurt am Main</p>
          <p className="text-sm text-gray-500">Tel: 015238228127</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Preisliste</h2>
          <p className="text-gray-600 mb-2">Transparente und faire Preise für Ihre dauerhafte Laser Haarentfernung</p>
          <p className="text-gray-600">Alle Preise verstehen sich pro Behandlung inklusive Mehrwertsteuer</p>
          <p className="text-gray-600">Für optimale Ergebnisse empfehlen wir 4-6 Behandlungen im Abstand von 4-8 Wochen</p>
          <p className="text-gray-600">Das Beratungsgespräch ist in der ersten Behandlung inklusive</p>
        </div>

        {/* Price Tables */}
        {kategorien.map((kategorie) => (
          <div key={kategorie.name} className="page-break-after">
            <h3 className="text-xl font-bold mb-2">{kategorie.name}</h3>
            <p className="text-gray-600 mb-4">{kategorie.beschreibung}</p>
            
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Zone</th>
                  <th className="border border-gray-300 px-4 py-2 text-right font-semibold">Preis</th>
                </tr>
              </thead>
              <tbody>
                {kategorie.zonen.map((item, index) => (
                  <tr key={item.zone} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="border border-gray-300 px-4 py-2">{item.zone}</td>
                    <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                      {item.altPreis && (
                        <span className="text-gray-400 line-through font-normal mr-2">{item.altPreis}</span>
                      )}
                      {item.preis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        {/* Important Notes */}
        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Wichtige Hinweise</h3>
          <ul className="space-y-2 text-gray-600">
            <li>• Alle Preise verstehen sich pro Behandlung inklusive Mehrwertsteuer</li>
            <li>• Für ein dauerhaftes Ergebnis sind 4-6 Behandlungen erforderlich</li>
            <li>• Der Abstand zwischen den Behandlungen beträgt 4-8 Wochen</li>
            <li>• Das Beratungsgespräch ist in der ersten Behandlung inklusive</li>
            <li>• Reiner Beratungstermin ohne Behandlung (mit Probeschuss): 25 € — wird bei der ersten Behandlung vollständig angerechnet</li>
            <li>• Wir akzeptieren Barzahlung, EC-Karte und alle gängigen Kreditkarten</li>
            <li>• Individuelle Angebote für größere Behandlungszonen auf Anfrage</li>
            <li>• Keine Serienpakete, keine Vorkasse: Sie zahlen nach jeder Behandlung — die Preise sind bereits Aktionspreise</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="text-center mt-12">
          <h3 className="text-lg font-bold mb-4">Kontakt & Terminvereinbarung</h3>
          <p className="text-gray-600 mb-2">Vereinbaren Sie jetzt Ihren Beratungstermin — bei Buchung einer Behandlung ist die Erstberatung inklusive</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={TEL_HREF} className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              <Phone className="h-5 w-5" />
              015238228127
            </a>
            <a href={waHref(WA_TEXT)} className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
              <Phone className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-300 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Demon (And) Angel - Dauerhafte Laser Haarentfernung Frankfurt</p>
          <p>Stand: {new Date().toLocaleDateString('de-DE')}</p>
        </div>
      </div>

      {/* Print Button */}
      <div className="fixed bottom-4 right-4">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-lg"
        >
          <Download className="h-5 w-5" />
          Drucken / PDF
        </button>
      </div>

      <style jsx>{`
        @media print {
          .fixed {
            display: none !important;
          }
          
          .page-break-after {
            page-break-after: always;
          }
          
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  )
}
