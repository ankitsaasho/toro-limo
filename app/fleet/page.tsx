// app/fleets/page.tsx
import InnerBanner from "@/components/common/InnerBanner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import fleetData from "@/data/fleet.json";
import Link from "next/link";
import Image from "next/image";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: 'Toronto Limousines | Luxury Fleet Services in Halton Hills, ON',
  description:
    'Explore our luxury limousine fleet in Halton Hills, ON. Perfect for weddings, parties, corporate travel, and airport transfers.',
  keywords: [
    'limousine fleet Halton Hills',
    'luxury limo Halton Hills',
    'party limo Halton Hills',
  ],
  pathname: '/fleet',
  image: '/assets/fleet/cadillac-escalade.jpg',
})

const FleetPage = () => {
  return (
    <>
      <InnerBanner title="Our Fleet" />

      <div className="bg-black min-h-screen py-10 md:py-20">
        <div className="container mx-auto px-4">
          <section className="text-center mb-16">
            <Badge className="mb-4 bg-gray-900 text-white border-gray-700">
              Premium Luxury Vehicles
            </Badge>

            <h1 className="text-2xl md:text-4xl md:text-5xl font-bold text-chrome mb-6 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
              Discover Our Luxury Fleet
            </h1>

            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Toronto Limos VIP offers an extensive collection of premium luxury vehicles.
            </p>
          </section>

          {/* Fleet Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {fleetData.map((vehicle, index) => (
              <Card
                key={index}
                className="bg-gray-900 border-gray-800 gap-0 hover:border-chrome hover:shadow-2xl transition-all duration-300 group overflow-hidden py-0"
              >
                <div className="relative">
                  <Image
                    src={vehicle.mainimage}
                    alt={`${vehicle.title} luxury limousine in Halton Hills`}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  <div className="absolute top-3 left-3">
                    <Badge className="bg-black text-white border-gray-600">
                      {vehicle.category}
                    </Badge>
                  </div>

                  <div className="absolute top-3 right-3">
                    <Badge className="bg-white text-black border-chrome font-semibold">
                      {vehicle.passengers}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-chrome mb-4 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                    {vehicle.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    {vehicle.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        <span className="text-gray-400 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/fleet/${vehicle.slug}`}
                    className="block"
                  >
                    <button className="cursor-pointer w-full bg-chrome text-white hover:text-black py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors border border-chrome text-sm">
                      View Details
                    </button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default FleetPage;
