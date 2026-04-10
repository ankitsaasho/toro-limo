import React from 'react'
import fleetData from '@/data/fleet.json'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Star, Award } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const FleetSection = () => {
  // Mark popular vehicles (you can customize this logic)
  const popularVehicles = ['Lincoln Stretched Towncar', '20 Passenger Party Bus']

  return (
    <section className="py-10 md:py-20 bg-black text-white relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-gray-900 text-gray-300 border border-gray-700 text-sm font-medium px-4 py-1.5 mb-6">
            Our Premium Fleet
          </Badge>
          <h3 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Luxury Vehicles
          </h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Choose from our luxury fleet.
          </p>
        </div>

  

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {fleetData.slice(0, 6).map((vehicle, index) => {
            const isPopular = popularVehicles.includes(vehicle.title)
            const capacity = vehicle.passengers.replace(' Passengers', '')

            return (
              <Card key={index} className="relative group bg-gradient-to-b gap-0 from-gray-900 to-black border border-gray-800 overflow-hidden py-0">

                {isPopular && (
                  <div className="absolute top-4 left-4 z-20">
                    <Badge className="bg-gray-800 text-gray-200 border border-gray-600 text-xs flex items-center">
                      <Star className="w-3 h-3 mr-1" /> Most Popular
                    </Badge>
                  </div>
                )}

                <div className="absolute top-4 right-4 z-20">
                  <Badge className="bg-black/90 text-gray-300 border border-gray-700 text-xs flex items-center">
                    <Users className="w-3 h-3 mr-1" />
                    {capacity}
                  </Badge>
                </div>

                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={vehicle.mainimage}
                    alt={`${vehicle.title} limousine fleet option in Halton Hills`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    loading="lazy"
                  />
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">
                    {vehicle.title}
                  </h3>

                  <ul className="space-y-2 mb-6">
                    {vehicle.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-400 text-sm">
                        <div className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                    <Link href={`/fleet/${vehicle.slug}`} passHref> 
                  <button className="w-full bg-gray-800 hover:bg-gray-700 cursor-pointer text-white border border-gray-700 py-2.5 rounded-lg transition-colors">
                    View Details
                  </button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-12 relative overflow-hidden">
            <CardContent className="p-0">

              <div className="flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-gray-400 mr-3" />
                <h3 className="text-4xl font-bold bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
                  Toronto&apos;s Premier Fleet
                </h3>
              </div>

              <p className="text-gray-400 mb-6 max-w-2xl mx-auto text-lg">
                Experience unmatched luxury and service.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {[
                  "All Vehicles Insured",
                  "Regular Safety Checks",
                  "Professional Chauffeurs",
                  "24/7 Support"
                ].map((item, i) => (
                  <Badge key={i} className="bg-gray-800 text-gray-300 border border-gray-700 text-xs">
                    {item}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-4 justify-center flex-wrap">
                <Link href={"/book-now"}>
                <button className="bg-gray-800 hover:bg-gray-700 cursor-pointer text-white border border-gray-600 px-8 py-3 rounded-lg transition-colors">
                  Book Your Vehicle
                </button>
                </Link>
                <Link href={"/fleets"}>
                <button className="border border-gray-600 text-gray-300 cursor-pointer hover:bg-gray-800 hover:text-white px-8 py-3 rounded-lg transition-colors">
                  View All Vehicles
                </button>
                </Link>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default FleetSection
