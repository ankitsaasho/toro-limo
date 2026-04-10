import InnerBanner from '@/components/common/InnerBanner'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle } from 'lucide-react'
import Image from 'next/image'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Toronto Limousines | Premium Limousine Service in Halton Hills, ON',
  description:
    'Toronto Limousines offers premium limousine services in Halton Hills, ON for weddings, corporate travel, airport transfers, and all special occasions.',
  keywords: [
    'premium limousine Halton Hills',
    'wedding limo Halton Hills',
    'corporate limousine Halton Hills',
    'airport transfer limo Halton Hills',
  ],
  pathname: '/about-us',
  image: '/assets/other/about-img2.jpg',
})

const AboutPage = () => {


  const features = [
    "Modern luxury fleet",
    "Professional chauffeurs",
    "24/7 customer support",
    "Competitive pricing",
    "Safe & insured vehicles",
    "Complimentary waiting time"
  ]


  return (
    <>
      <InnerBanner title="About Us" />
      
      {/* Main Content */}
      <div className="bg-black min-h-screen">

          {/* Introduction Section */}
          <section className="py-10 md:py-20">
            <div className="container">
           
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-gray-900 text-chrome border-gray-700 text-white">
                  Premium Service Since 2010
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold text-chrome mb-6 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                  Welcome to Toronto Limos VIP
                </h1>
                <p className="text-base md:text-lg text-gray-300 mb-6 leading-relaxed">
                  Toronto Limos VIP is a premium limousine service proudly serving Georgetown, Toronto, 
                  and the surrounding GTA with luxury, comfort, and unmatched professionalism. With 
                  years of industry experience, we specialize in delivering top-class transportation 
                  for weddings, corporate events, airport transfers, celebrations, and special 
                  occasions of every kind.
                </p>
                <p className="text-base md:text-lg text-gray-300 mb-8 leading-relaxed">
                  Our mission is simple—provide a safe, stylish, and stress-free travel experience 
                  that exceeds client expectations. We believe luxury should be effortless, which is 
                  why we focus on reliability, attention to detail, and a seamless customer experience 
                  from booking to drop-off.
                </p>
                
                <div className="grid grid-cols-2 gap-2 md:gap-6 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <Card className="overflow-hidden bg-gray-900 border-gray-800 py-0">
                  <CardContent className="p-0">
                    <Image 
                      src="/assets/other/about-img2.jpg" 
                      width={600}
                      height={400}
                      alt="Premium limousine service fleet in Halton Hills, Ontario"
                      className="w-full h-80 object-cover"
                    />
                    <div className="p-6 bg-gradient-to-r from-gray-900 to-gray-800">
                      <h3 className="text-xl font-semibold mb-2 text-chrome bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                        Our Commitment
                      </h3>
                      <p className="text-gray-300">
                        Your journey begins with us—comfortable, elegant, and memorable. Experience 
                        the difference with Toronto&apos;s most trusted luxury transportation service.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
               
            </div>
          </section>

          {/* Fleet & Professionalism Section */}
          <section className="pb-20">
            <div className="container">
          
            <div className="bg-gray-900 rounded-2xl p-3 md:p-8 border border-gray-800">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl  md:text-3xl font-bold text-chrome mb-6 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                    Our Fleet & Professionalism
                  </h2>
                  <div className="space-y-4">
                    <p className="text-gray-300 leading-relaxed">
                      Our fleet features a wide selection of modern limousines, SUVs, party buses, 
                      and executive vehicles to accommodate groups of any size. Each vehicle is 
                      meticulously maintained and equipped with modern amenities to ensure your 
                      comfort and safety.
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                      Whether it&apos;s a wedding day, corporate meeting, night out, or airport ride, 
                      our professional chauffeurs ensure punctuality, courtesy, and exceptional 
                      service at every step. Our team undergoes rigorous training and background 
                      checks to guarantee the highest standards of service.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-gray-800 border-gray-700 py-0">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-chrome mb-2 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                        50+
                      </div>
                      <div className="text-gray-300">Luxury Vehicles</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gray-800 border-gray-700 py-0">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-chrome mb-2 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                        24/7
                      </div>
                      <div className="text-gray-300">Service Available</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gray-800 border-gray-700 py-0">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-chrome mb-2 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                        1000+
                      </div>
                      <div className="text-gray-300">Happy Clients</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gray-800 border-gray-700 py-0">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-chrome mb-2 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                        15+
                      </div>
                      <div className="text-gray-300">Years Experience</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
              </div>
          </section>

      </div>
    </>
  )
}

export default AboutPage
