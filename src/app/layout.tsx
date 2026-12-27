import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StickyWhatsApp from '@/components/StickyWhatsApp'
import AttributionTracker from '@/components/AttributionTracker'
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/reviews'
import {
  STUDIO_LASER_NAME,
  STUDIO_OEFFNET,
  STUDIO_SCHLIESST,
  STUDIO_WELLENLAENGEN,
} from '@/lib/studio'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://demonandangel.eu'),
  title: {
    default: 'Dauerhafte Laser Haarentfernung Frankfurt | Demon (And) Angel',
    template: '%s | Demon (And) Angel Frankfurt'
  },
  description: 'Professionelle dauerhafte Haarentfernung mit 4-Wellenlängen-Diodenlaser in Frankfurt. Schmerzfrei, effektiv & für alle Hauttypen. Jetzt Termin buchen! ☎ 015238228127',
  keywords: ['dauerhafte haarentfernung frankfurt', 'laser haarentfernung frankfurt', 'diodenlaser haarentfernung', 'haarentfernung permanent frankfurt', 'alexandrit laser frankfurt', 'haarentfernung frauen frankfurt', 'haarentfernung männer frankfurt', 'intimbereich laser frankfurt', 'beine lasern frankfurt', 'achseln lasern frankfurt', 'schmerzfreie haarentfernung', 'NiSV zertifiziert', '4 wellenlängen laser', 'bikinizone lasern'],
  authors: [{ name: 'Demon (And) Angel' }],
  creator: 'Demon (And) Angel',
  publisher: 'Demon (And) Angel',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/images/logo-removebg-preview.png',
    shortcut: '/images/logo-removebg-preview.png',
    apple: '/images/logo-removebg-preview.png',
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://demonandangel.eu',
    siteName: 'Demon (And) Angel',
    title: 'Dauerhafte Laser Haarentfernung Frankfurt | Demon (And) Angel',
    description: 'Professionelle dauerhafte Haarentfernung mit modernster 4-Wellenlängen-Diodenlaser Technologie in Frankfurt. Schmerzfrei & für alle Hauttypen.',
    images: [
      {
        url: '/images/logo-removebg-preview.png',
        width: 1200,
        height: 1200,
        alt: 'Demon (And) Angel - Dauerhafte Laser Haarentfernung Frankfurt',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dauerhafte Laser Haarentfernung Frankfurt | Demon (And) Angel',
    description: 'Professionelle dauerhafte Haarentfernung mit 4-Wellenlängen-Diodenlaser in Frankfurt. Schmerzfrei & effektiv.',
    images: ['/images/logo-removebg-preview.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'f_B_bNmB37S8DTcRWf7c1HbPsAEBqFFR8t6y5opYe3w',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P4RLPXHB');`
          }}
        />
        {/* End Google Tag Manager */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://demonandangel.eu',
              name: 'Demon (And) Angel - Laser Haarentfernung Frankfurt',
              'sameAs': [
                'https://www.facebook.com/profile.php?id=61580188569455',
                'https://www.instagram.com/demonandangellaser/'
              ],
              image: 'https://demonandangel.eu/images/logo-removebg-preview.png',
              url: 'https://demonandangel.eu',
              telephone: '+49 152 38228127',
              email: 'info@demonandangel.com',
              description: `Professionelle dauerhafte Haarentfernung mit ${STUDIO_LASER_NAME} (${STUDIO_WELLENLAENGEN.join('/')} nm) und KI-Hauterkennung in Frankfurt am Main. Schmerzfrei, effektiv und für alle Hauttypen (Fitzpatrick I–VI) geeignet. NiSV-zertifiziertes Fachpersonal.`,
              'medicalSpecialty': 'Dermatology',
              'availableService': [
                {
                  '@type': 'MedicalProcedure',
                  'name': 'Laser Haarentfernung Gesicht',
                  'procedureType': 'https://schema.org/NoninvasiveProcedure'
                },
                {
                  '@type': 'MedicalProcedure',
                  'name': 'Laser Haarentfernung Körper',
                  'procedureType': 'https://schema.org/NoninvasiveProcedure'
                },
                {
                  '@type': 'MedicalProcedure',
                  'name': 'Laser Haarentfernung Intimbereich',
                  'procedureType': 'https://schema.org/NoninvasiveProcedure'
                }
              ],
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Europa-Allee 41-43',
                addressLocality: 'Frankfurt am Main',
                postalCode: '60327',
                addressCountry: 'DE',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 50.1109,
                longitude: 8.6821,
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                opens: STUDIO_OEFFNET,
                closes: STUDIO_SCHLIESST,
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: GOOGLE_RATING,
                reviewCount: GOOGLE_REVIEW_COUNT,
                bestRating: 5,
                worstRating: 1,
              },
              priceRange: '€€',
              areaServed: {
                '@type': 'City',
                name: 'Frankfurt am Main',
              },
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Laser Haarentfernung Behandlungen',
                itemListElement: [
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Dauerhafte Laser Haarentfernung',
                      description: `${STUDIO_LASER_NAME} Behandlung`,
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P4RLPXHB"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Header />
        <main className="site-light pt-24 lg:pt-28 2xl:pt-32">{children}</main>
        <Footer />
        <StickyWhatsApp />
        <AttributionTracker />
      </body>
    </html>
  )
}
