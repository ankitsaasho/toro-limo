import React from 'react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Shield, Clock, Users, Award } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const AboutUsSection = () => {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Premium Safety",
      description: "Fully licensed and insured with professional chauffeurs"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Service",
      description: "Round-the-clock luxury transportation across Toronto"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Chauffeurs",
      description: "Professional, trained drivers with extensive knowledge"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Award Winning",
      description: "Recognized for excellence in luxury transportation"
    }
  ]

  return (
    <section id="about" className="relative bg-black text-white py-10 md:py-20 lg:py-28 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #E0E0E0 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Golden Accent Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#E0E0E0] opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#E0E0E0] opacity-5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content - Images Section */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden group">
              <div className="aspect-[4/3] relative">
                <Image
                  src="/assets/other/about-img1.jpg"
                  alt="Luxury limousine and chauffeur service in Halton Hills and Toronto"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>

              {/* Experience Badge Overlay */}
              {/* <div className="absolute top-6 left-6">
                <Badge className="bg-[#E0E0E0] text-black border-none px-4 py-2 text-sm font-bold">
                  SINCE 2014
                </Badge>
              </div> */}

            </div>



            {/* Toronto Skyline Badge */}
            <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-[#E0E0E0] to-[#E0E0E0] text-black px-6 py-3 rounded-full font-bold text-sm shadow-lg">
              🏙️ SERVING TORONTO & GTA
            </div>
          </div>

          {/* Right Content - Text Section */}
          <div className="space-y-8">
            {/* Section Badge */}
            <Badge className="bg-[#E0E0E0]/20 text-[#E0E0E0] border-[#E0E0E0]/30 px-4 py-2 text-sm font-semibold">
              PREMIUM LUXURY SERVICE
            </Badge>

            {/* Section Heading */}
            <div className="space-y-4">
              <h1 className="text-2xl lg:text-4xl font-bold leading-tight">
                Experience <span className="text-[#E0E0E0]">Toronto&apos;s Finest</span> Luxury Transportation
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-[#E0E0E0] to-[#E0E0E0] rounded-full"></div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                For over a decade, <span className="text-[#E0E0E0] font-semibold">Toronto Limos Vip</span> has been the premier choice for discerning clients seeking exceptional transportation services throughout the Greater Toronto Area.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                Our commitment to excellence, attention to detail, and unwavering dedication to customer satisfaction sets us apart in the luxury transportation industry.
              </p>

              {/* Features Grid */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-900/50 border border-gray-800">
                    <div className="text-[#E0E0E0] mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-xs">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>


            {/* CTA Buttons */}
            <div className="flex flex-row gap-4 pt-4">
              <Link href="/book-now">
                <Button className="bg-[#E0E0E0] text-black hover:bg-[#E0E0E0] font-semibold md:px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  Book Your Ride
                </Button>
              </Link>
              <Link href={"/fleet"}>
                <Button className="border-[#E0E0E0] text-[#E0E0E0] hover:bg-[#E0E0E0] hover:text-black font-semibold md:px-8 py-6 text-lg transition-all duration-300 cursor-pointer">
                  View Our Fleet
                </Button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default AboutUsSection
