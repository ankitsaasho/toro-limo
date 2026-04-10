'use client'

import InnerBanner from '@/components/common/InnerBanner'
import BookNowForm from '@/components/form/BookingForm'
import { Card, CardContent } from '@/components/ui/card'
import { Phone, Mail, Clock, Shield, Car, Users } from 'lucide-react'
import Script from 'next/script'
import { useState } from 'react'

const BookNowPageClient = () => {
  const [mapsLoaded, setMapsLoaded] = useState(false)

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Safe & Secure',
      description: 'Fully insured and licensed transportation service',
    },
    {
      icon: <Car className="w-6 h-6" />,
      title: 'Premium Fleet',
      description: 'Luxury vehicles maintained to highest standards',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Professional Chauffeurs',
      description: 'Experienced, licensed, and background-checked drivers',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: '24/7 Service',
      description: 'Round-the-clock availability for your convenience',
    },
  ]

  return (
    <>
      <Script
        src="https://maps.googleapis.com/maps/api/js?key=AIzaSyDHMJNpj3rK0cmaaQ1kyhQYABulWvYvTtE&libraries=places"
        strategy="afterInteractive"
        onLoad={() => setMapsLoaded(true)}
      />
      <InnerBanner title="Book Now" />

      <div className="bg-black py-10 md:py-20">
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <Card className="bg-gray-900 border-gray-800 py-0">
                <CardContent className="md:p-8 py-4 px-2">
                  {mapsLoaded ? (
                    <BookNowForm />
                  ) : (
                    <div className="flex items-center justify-center py-20">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto mb-4"></div>
                        <p className="text-gray-400">Loading booking form...</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="bg-gray-900 border-gray-800 py-0">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-4 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-white" />
                      <div>
                        <p className="text-gray-300">(905) 966-9619</p>
                        <p className="text-gray-400 text-sm">Call us anytime</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-white" />
                      <div>
                        <p className="text-gray-300">vistalimos@gmail.com</p>
                        <p className="text-gray-400 text-sm">Email support</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-white" />
                      <div>
                        <p className="text-gray-300">24/7 Service</p>
                        <p className="text-gray-400 text-sm">Available round the clock</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800 py-0">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-4 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                    Why Choose Us
                  </h3>
                  <div className="space-y-4">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="text-white bg-gray-800 rounded-lg p-2">
                          {feature.icon}
                        </div>
                        <div>
                          <h4 className="text-white font-semibold text-sm">{feature.title}</h4>
                          <p className="text-gray-400 text-xs">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700 py-0">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-4 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                    Booking Tips
                  </h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>Book at least 24 hours in advance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>Provide accurate flight numbers for airport transfers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>Special events may require deposit</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>24-hour cancellation policy applies</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookNowPageClient
