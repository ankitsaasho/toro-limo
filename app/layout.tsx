import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import { createPageMetadata, localBusinessSchema, siteConfig } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Toronto Limousines Rental',
    template: '%s',
  },
  applicationName: siteConfig.siteName,
  category: 'Luxury Transportation',
  verification: {
    google: siteConfig.googleVerification,
  },
  ...createPageMetadata({
    title: 'Toronto Limousines Rental',
    description: siteConfig.description,
    keywords: [
      'luxury transportation Halton Hills',
      'wedding limousine Halton Hills',
      'corporate limo Halton Hills',
      'airport limo Halton Hills',
      'chauffeur service Halton Hills',
    ],
    pathname: '/',
  }),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${siteConfig.gaMeasurementId}');
          `}
        </Script>
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  )
}
