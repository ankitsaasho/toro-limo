import type { MetadataRoute } from 'next'
import fleetData from '@/data/fleet.json'
import { absoluteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/about-us',
    '/services',
    '/fleet',
    '/gallery',
    '/faqs',
    '/contact-us',
    '/book-now',
  ]

  const staticEntries = staticRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '/' ? 1 : 0.8,
  }))

  const fleetEntries = fleetData.map((vehicle) => ({
    url: absoluteUrl(`/fleet/${vehicle.slug}`),
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticEntries, ...fleetEntries]
}
