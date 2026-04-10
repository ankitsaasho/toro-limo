import InnerBanner from '@/components/common/InnerBanner'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Users, Building, Plane, Music, Cake, GraduationCap, Wine, Home, User, Car, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Toronto Limousines | Professional Chauffeur Services in Halton Hills, ON',
  description:
    'Professional chauffeur and limousine services in Halton Hills, ON for weddings, parties, corporate events, airport transfers, and more.',
  keywords: [
    'chauffeur service Halton Hills',
    'limo services Halton Hills',
    'wedding limo Halton Hills',
    'airport limo Halton Hills',
  ],
  pathname: '/services',
  image: '/assets/services/wedding-limousine.webp',
})

const ServicesPage = () => {
  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Wedding Limousine Service",
      description: "Make your special day unforgettable with our elegant wedding transportation. Perfect for the bride, groom, and wedding party.",
      image: "/assets/services/wedding-limousine.webp",
      features: ["Bridal package", "Wedding party transport", "Decoration options"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Bachelor Party Limousine",
      description: "Celebrate the last night of freedom in style with our spacious party limousines.",
      image: "/assets/services/bachelor-party-limousine.webp",
      features: ["Spacious interiors", "Entertainment systems", "Multiple stop flexibility"]
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: "Corporate Limousine Service",
      description: "Professional transportation for business meetings, corporate events, and client transfers.",
      image: "/assets/services/corporate-limousine.webp",
      features: ["Professional chauffeurs", "WiFi enabled", "Executive comfort"]
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Holiday Limousine Service",
      description: "Celebrate the holidays in style with our festive transportation services throughout Toronto.",
      image: "/assets/services/holiday-limousine.webp",
      features: ["Festive decorations", "Special holiday rates", "Group accommodations"]
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Concert Limousine Service",
      description: "Arrive at any concert or music event in ultimate style and avoid parking hassles.",
      image: "/assets/services/concert-limousine.webp",
      features: ["Timely arrivals", "Post-concert pickup", "Group transportation"]
    },
    {
      icon: <Cake className="w-8 h-8" />,
      title: "Birthday Limousine Service",
      description: "Make birthdays extra special with our luxury birthday limousine packages.",
      image: "/assets/services/birthday-limousine.webp",
      features: ["Birthday decorations", "Champagne service", "Custom packages"]
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Graduation Limousine Service",
      description: "Celebrate academic achievements with our premium graduation transportation services.",
      image: "/assets/services/graduation-limousine.webp",
      features: ["Graduation packages", "Family accommodations", "Photo opportunities"]
    },
    {
      icon: <Wine className="w-8 h-8" />,
      title: "Wine Tour Limousine",
      description: "Explore Niagara's wine country in comfort and style with our wine tour services.",
      image: "/assets/services/wine-tour-limousine.webp",
      features: ["Multiple winery stops", "Knowledgeable drivers", "Custom itineraries"]
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Homecoming Limousine Service",
      description: "Make your homecoming dance memorable with our elegant limousine service.",
      image: "/assets/services/homecoming-limousine.webp",
      features: ["Dance packages", "Group rates", "Professional service"]
    },
    {
      icon: <User className="w-8 h-8" />,
      title: "Personal Limousine Service",
      description: "Private luxury transportation for any personal occasion or daily needs.",
      image: "/assets/services/personal-limousine.webp",
      features: ["24/7 availability", "Personalized service", "Discretion assured"]
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Airport Transfer Limousine",
      description: "Reliable and punctual airport transportation to and from all major Toronto airports.",
      image: "/assets/services/airport-transfer-limousine.webp",
      features: ["Flight tracking", "Meet and greet", "Luggage assistance"]
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Sporting Event Limousine",
      description: "Cheer on your favorite team with our premium sports event transportation.",
      image: "/assets/services/sporting-event-limousine.webp",
      features: ["Game day packages", "Tailgate options", "Group transportation"]
    }
  ]


  return (
    <>
      <InnerBanner title="Services" />

      {/* Main Content */}
      <div className="bg-black min-h-screen">

        {/* All Services Grid */}
        <section className="py-10 md:py-20">
          <div className="container">

            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-chrome mb-4 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                Our Complete Service Portfolio
              </h2>
              <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
                Discover our wide range of luxury transportation services designed to meet all your needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="bg-gray-900 border-gray-800 hover:border-chrome hover:shadow-2xl transition-all duration-300 group overflow-hidden py-0">
                  <div className="relative">
                    <Image
                      src={service.image}
                      alt={`${service.title} in Halton Hills, Ontario`}
                      width={500}
                      height={400}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="text-white bg-black bg-opacity-50 rounded-full p-2">
                        {service.icon}
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6 py-0">
                    <h3 className="text-xl font-semibold text-chrome mb-3 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                          <span className="text-gray-400 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-chrome text-white hover:text-black cursor-pointer py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors border border-chrome group-hover:scale-105 transition-transform duration-300 mb-5">
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mb-16">
          <div className="container">


            <Card className="bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700 py-0">
              <CardContent className="md:p-12 py-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-chrome mb-6 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                      Why Choose Toronto Limos VIP?
                    </h2>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-chrome rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-2 text-lg">Professional Chauffeurs</h4>
                          <p className="text-gray-300">Licensed, experienced, and dedicated to your comfort and safety. Our chauffeurs undergo rigorous training and background checks.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-chrome rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-2 text-lg">Modern Luxury Fleet</h4>
                          <p className="text-gray-300">Regularly maintained luxury vehicles equipped with latest amenities, ensuring your comfort and style throughout the journey.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-chrome rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-2 text-lg">24/7 Availability</h4>
                          <p className="text-gray-300">Round-the-clock service to meet your transportation needs anytime, anywhere in the Greater Toronto Area.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <Image
                      src="/assets/other/why-choose-us.webp"
                      alt="Luxury chauffeur fleet for limousine service in Halton Hills"
                      width={600}
                      height={500}
                      className="w-full rounded-lg shadow-2xl"
                      loading="lazy"
                    />

                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className='pb-20'>
          <div className="container">

            <Card className="bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700">
              <CardContent className="md:p-12 text-center py-4">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-chrome bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                  Ready to Book Your Luxury Ride?
                </h2>
                <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                  Experience the Toronto Limos VIP difference. Contact us today to discuss your transportation needs
                  and get a personalized quote for your next event or occasion.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-chrome text-white hover:text-black cursor-pointer px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors border border-chrome">
                    Book Now
                  </button>
                  <button className="border-2 border-chrome text-black bg-white px-8 cursor-pointer py-3 rounded-lg font-semibold hover:bg-chrome hover:text-black transition-colors">
                    Contact Us
                  </button>
                  <button className="border-2 border-gray-600 text-gray-300 cursor-pointer px-8 py-3 rounded-lg font-semibold hover:border-chrome hover:text-chrome transition-colors">
                    Call Now: (416) 123-4567
                  </button>
                </div>
              </CardContent>
            </Card>

          </div>
        </section>
      </div>
    </>
  )
}

export default ServicesPage
