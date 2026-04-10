import type { Metadata } from 'next'

export const siteConfig = {
  name: 'Toronto Limousines Rental',
  siteName: 'Toronto Limousines Rental',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://torontolimousinesrental.ca/',
  description:
    'Luxury limousine and chauffeur services in Halton Hills, Ontario for weddings, airport transfers, corporate events, and special occasions.',
  locale: 'en_CA',
  telephone: '(905) 966-9619',
  email: 'vistalimos@gmail.com',
  ogImage: '/video-fallback.jpg',
  googleVerification: 'X2-WahPRjVT6WDqQuwjF0eWHunPhhGXGSQcr-lZgQ18',
  gaMeasurementId: 'G-VKJEJGCW19',
} as const

export const absoluteUrl = (pathname = '/') => {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  return new URL(normalizedPath, siteConfig.url).toString()
}

type PageSeoInput = {
  title: string
  description: string
  keywords: string[]
  pathname: string
  image?: string
}

export const createPageMetadata = ({
  title,
  description,
  keywords,
  pathname,
  image = siteConfig.ogImage,
}: PageSeoInput): Metadata => {
  const canonical = absoluteUrl(pathname)
  const ogImage = absoluteUrl(image)

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.siteName,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    other: {
      author: canonical,
      rating: 'safe for kids',
      'allow-search': 'yes',
      'revisit-after': 'daily',
      language: 'en-US',
      distribution: 'global',
    },
  }
}

export const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  additionalType: 'https://schema.org/TransportationService',
  name: siteConfig.name,
  image: absoluteUrl(siteConfig.ogImage),
  url: siteConfig.url,
  telephone: siteConfig.telephone,
  email: siteConfig.email,
  description: siteConfig.description,
  areaServed: [
    {
      '@type': 'City',
      name: 'Halton Hills',
      addressRegion: 'ON',
      addressCountry: 'CA',
    },
    {
      '@type': 'City',
      name: 'Toronto',
      addressRegion: 'ON',
      addressCountry: 'CA',
    },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Halton Hills',
    addressRegion: 'ON',
    addressCountry: 'CA',
  },
  openingHours: 'Mo-Su 00:00-23:59',
  priceRange: '$$$',
  serviceType: [
    'Wedding limousine service',
    'Corporate chauffeur service',
    'Airport limousine service',
    'Party bus rental',
  ],
})
