import { Card, CardContent } from '@/components/ui/card'
import InnerBanner from '@/components/common/InnerBanner'
import Script from 'next/script'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Toronto Limousine FAQs | Services, Pricing & Booking',
  description:
    'Find answers about limousine services, pricing, booking, vehicles, and chauffeur services in Toronto and Halton Hills.',
  keywords: [
    'limo FAQs',
    'limo pricing',
    'chauffeur service questions',
    'limo booking help',
  ],
  pathname: '/faqs',
})

const faqs = [
  {
    question: 'How far in advance should I book a limousine or party bus?',
    answer:
      'We recommend booking at least 24 hours in advance. For weddings, airport transfers, prom nights, and peak weekends in Halton Hills and Toronto, earlier booking helps secure your preferred vehicle.',
  },
  {
    question: 'Do you provide airport limousine service in Halton Hills?',
    answer:
      'Yes. We provide airport limousine and chauffeur service for Halton Hills, Toronto, and nearby areas, including scheduled pickups and drop-offs for major airport transfers.',
  },
  {
    question: 'What types of occasions do you cover?',
    answer:
      'We provide luxury transportation for weddings, corporate travel, airport transfers, birthdays, concerts, wine tours, sporting events, and group celebrations.',
  },
  {
    question: 'How many passengers can your fleet accommodate?',
    answer:
      'Our fleet includes luxury SUVs, stretch limousines, sprinter vans, and party buses for small groups and larger events. Passenger capacity depends on the vehicle you choose.',
  },
  {
    question: 'Are your chauffeurs licensed and insured?',
    answer:
      'Yes. Our chauffeur service is fully licensed and insured, and our drivers are selected for professionalism, punctuality, and safe service.',
  },
  {
    question: 'Can I request a quote before booking?',
    answer:
      'Yes. You can contact us directly or use the booking page to request pricing for your limousine, chauffeur, or party bus service based on your trip details.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const FaqsPage = () => {
  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <InnerBanner title="FAQs" />
      <div className="bg-black min-h-screen py-10 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq) => (
              <Card key={faq.question} className="bg-gray-900 border-gray-800 py-0">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-white mb-3">{faq.question}</h2>
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default FaqsPage
