import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Check, Star, Sparkles } from 'lucide-react'
import Link from 'next/link'

interface Service {
  id: number
  title: string
  description: string
  image: string
  features: string[]
  popular?: boolean
  price?: string
}

const ServicesSection = () => {
  const services: Service[] = [
    {
      id: 1,
      title: "Wedding Limousine Service",
      description: "Make your special day unforgettable with our elegant wedding transportation. Arrive in style and create lasting memories.",
      image: "/assets/services/wedding-limousine.webp",
      features: ["Bridal party coordination", "Champagne service", "Red carpet treatment", "Flexible hours"],
      popular: true,
    },
    {
      id: 2,
      title: "Bachelor Party Limousine",
      description: "Celebrate the last night of freedom in luxury. Perfect for group celebrations across the city.",
      image: "/assets/services/bachelor-party-limousine.webp",
      features: ["Spacious seating", "Entertainment system", "Multiple stop flexibility", "Cooler included"],
    },
    {
      id: 3,
      title: "Corporate Limousine Service",
      description: "Professional transportation for business executives and corporate events across the GTA.",
      image: "/assets/services/corporate-limousine.webp",
      features: ["Punctual service", "WiFi enabled", "Professional chauffeurs", "Complimentary water"],
    },
    {
      id: 4,
      title: "Holiday Limousine Service",
      description: "Travel safely and in comfort during the holiday season for family gatherings and celebrations.",
      image: "/assets/services/holiday-limousine.webp",
      features: ["Holiday decorations", "Family-friendly", "Extended hours", "Child seats available"],
    },
    {
      id: 5,
      title: "Concert Limousine Service",
      description: "Arrive at any venue in style and avoid parking hassles. Perfect for concerts and events.",
      image: "/assets/services/concert-limousine.webp",
      features: ["Timely arrivals", "Post-event pickup", "VIP experience", "Priority parking"],
    },
    {
      id: 6,
      title: "Birthday Limousine Service",
      description: "Celebrate your special day with luxury transportation that makes you feel like a star.",
      image: "/assets/services/birthday-limousine.webp",
      features: ["Custom decorations", "Music playlists", "Special occasion package", "Photo service"],
    }
  ]

  return (
    <section className="py-20 bg-black text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />

      {/* Metallic Accents */}
      <div className="absolute top-20 left-10 w-3 h-3 bg-gray-400 rounded-full animate-pulse" />
      <div className="absolute bottom-40 right-16 w-4 h-4 bg-gray-500 rounded-full animate-pulse delay-700" />
      <div className="absolute top-1/2 left-20 w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" />
            <Badge variant="secondary" className="bg-gray-900 text-gray-300 border border-gray-700 text-sm font-medium px-4 py-1.5">
              <Sparkles className="w-3 h-3 mr-1.5 text-gray-400" />
              Premium Services
            </Badge>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent tracking-tight">
            Luxury Transportation
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            Experience unparalleled elegance and comfort with our premium limousine services tailored for every occasion.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
          {services.map((service) => (
            <Card
              key={service.id}
              className="relative group bg-gradient-to-b from-gray-900 to-black border border-gray-800 overflow-hidden transition-all duration-500 hover:border-gray-600 hover:shadow-2xl hover:shadow-gray-900/50 py-0"
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-20">
                  <Badge className="bg-gray-800 text-gray-200 border border-gray-600 font-semibold px-3 py-1 shadow-lg">
                    <Star className="w-3 h-3 mr-1.5 text-gray-400" />
                    Most Popular
                  </Badge>
                </div>
              )}

              {/* Image Container */}
              <div className="relative h-70 overflow-hidden">
                <div
                  className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 group-hover:scale-110 transition-transform duration-700"
                  style={{
                    backgroundImage: `url(${service.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />

                {/* Gradient Overlay */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" /> */}



                {/* Chrome Border Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent" />
              </div>

              <CardContent className="px-6 pb-4">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      <Check className="w-4 h-4 text-gray-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link href={"/Book-now"}>
                  <Button className="w-auto bg-gray-900 hover:bg-gray-800 cursor-pointer text-white border border-gray-700 hover:border-gray-500 transition-all duration-300 group-hover:shadow-lg font-medium">
                    <span>Book Now</span>
                    <svg
                      className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </Link>
              </CardContent>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border border-transparent group-hover:border-gray-600 transition-all duration-500 pointer-events-none" />
            </Card>
          ))}
        </div>


      </div>
    </section>
  )
}

export default ServicesSection
