import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, Clock, Star, Users, Award, Car } from 'lucide-react'

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: "Premium Safety",
      description: "All our vehicles undergo rigorous safety inspections and are maintained to the highest standards.",
      stats: "100% Safety Record"
    },
    {
      icon: Star,
      title: "Luxury Experience",
      description: "Experience unparalleled comfort with our premium fleet and professional chauffeurs.",
      stats: "500+ 5-Star Reviews"
    },
    {
      icon: Clock,
      title: "Punctual Service",
      description: "We guarantee on-time arrivals with real-time tracking and 24/7 customer support.",
      stats: "99% On-Time Rate"
    },
    {
      icon: Users,
      title: "Expert Chauffeurs",
      description: "Our professionally trained drivers know Toronto inside and out for the most efficient routes.",
      stats: "10+ Years Average Experience"
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized as Toronto's premier luxury transportation service for 5 consecutive years.",
      stats: "Industry Leader Since 2018"
    },
    {
      icon: Car,
      title: "Premium Fleet",
      description: "Choose from our extensive collection of luxury vehicles, all equipped with modern amenities.",
      stats: "50+ Vehicle Fleet"
    }
  ]

  const stats = [
    { number: "10,000+", label: "Satisfied Clients" },
    { number: "50,000+", label: "Successful Rides" },
    { number: "24/7", label: "Customer Support" },
    { number: "15min", label: "Average Response Time" }
  ]

  return (
    <section className="py-10 md:py-20 bg-black text-white relative overflow-hidden">
      {/* Background Elements */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" /> */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-600 to-transparent" />
      
      {/* Metallic Accents */}
      {/* <div className="absolute top-1/4 left-20 w-2 h-2 bg-gray-500 rounded-full animate-pulse" />
      <div className="absolute bottom-1/3 right-32 w-3 h-3 bg-gray-400 rounded-full animate-pulse delay-500" />
      <div className="absolute top-2/3 left-40 w-1.5 h-1.5 bg-gray-500 rounded-full animate-pulse delay-300" /> */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-gray-900 text-gray-300 border border-gray-700 text-sm font-medium px-4 py-1.5 mb-6">
            Why Choose Us
          </Badge>
          <h3 className="text-3xl md:text-6xl font-bold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent tracking-tight">
            Excellence in Every Ride
          </h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            Discover why thousands of clients trust us for their luxury transportation needs across Toronto and the GTA.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gray-900 border border-gray-800 text-center p-6 group hover:border-gray-600 transition-all duration-300">
              <CardContent className="p-0">
                <div className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-gray-200 transition-colors">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 overflow-hidden group hover:border-gray-600 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-900/50 py-0"
            >
              <CardContent className="p-6">
                {/* Icon */}
                <div className="flex items-center justify-center w-12 h-12 bg-gray-800 border border-gray-700 rounded-lg mb-4 group-hover:bg-gray-700 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-gray-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 mb-4 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
                  {feature.description}
                </p>

                {/* Stats Badge */}
                <Badge className="bg-gray-800 text-gray-300 border border-gray-700 text-xs font-medium">
                  {feature.stats}
                </Badge>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border border-transparent group-hover:border-gray-600 transition-all duration-500 pointer-events-none" />
              </CardContent>
            </Card>
          ))}
        </div>

   
      </div>
    </section>
  )
}

export default WhyChooseUs
