// app/fleets/[slug]/page.tsx
import fleetData from "@/data/fleet.json";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerBanner from "@/components/common/InnerBanner";
import Image from "next/image";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

// Generate static params for all fleet vehicles
export async function generateStaticParams() {
  return fleetData.map((vehicle) => ({
    slug: vehicle.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = fleetData.find((item) => item.slug === slug);

  if (!vehicle) {
    return {
      title: "Vehicle Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return createPageMetadata({
    title: vehicle.metaTitle.replace(/â€“/g, '-'),
    description: vehicle.metaDescription.replace(/\.\.\./g, '').trim(),
    keywords: vehicle.metaKeywords.split(',').map((keyword) => keyword.trim()),
    pathname: `/fleet/${vehicle.slug}`,
    image: vehicle.mainimage,
  });
}

export default async function FleetDetails({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const vehicle = fleetData.find((item) => item.slug === slug);

  if (!vehicle) {
    notFound();
  }

  return (
    <>
    <InnerBanner title={vehicle.title} />
    <div className="bg-black min-h-screen text-white">
      {/* Hero Section */}
    <div className="py-10 md:py-20">
      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Main Image and Gallery */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-gray-900 border-gray-800 overflow-hidden py-0">
              <Image
                src={vehicle.mainimage}
                width={600}
                height={400}
                className="w-full h-96 object-cover"
                alt={`${vehicle.title} luxury limo rental in Halton Hills`}
                priority
              />
            </Card>

            {/* Description */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">About This Vehicle</h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            {/* Gallery */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-white">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {vehicle.otherimage.map((img, i) => (
                  <Card 
                    key={i} 
                    className="bg-gray-900 border-gray-800 overflow-hidden hover:border-chrome transition-all duration-300 py-0"
                  >
                    <Image
                      src={img}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                      alt={`${vehicle.title} gallery image ${i + 1} for limousine service in Halton Hills`}
                      loading="lazy"
                    />
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Features and CTA */}
          <div className="space-y-8">
            {/* Features Card */}
            <Card className="bg-gray-900 border-gray-800 sticky top-24 py-0">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6 text-white">Features & Amenities</h2>
                <ul className="space-y-4">
                  {vehicle.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-300 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-gray-700">
                  <div className="bg-black bg-opacity-50 p-4 rounded-lg mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">Capacity</span>
                      <span className="text-white font-semibold">{vehicle.passengers}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Category</span>
                      <span className="text-white font-semibold">{vehicle.category}</span>
                    </div>
                  </div>

                  <Link href="/book-now" className="block">
                    <button className="w-full bg-white text-black py-3 rounded-lg cursor-pointer font-bold hover:bg-gray-200 transition-colors border-2 border-chrome text-lg">
                      Book Now
                    </button>
                  </Link>

                  <Link href="/contact-us" className="block mt-3">
                    <button className="w-full bg-transparent text-white py-3 cursor-pointer rounded-lg font-semibold hover:bg-gray-800 transition-colors border-2 border-chrome">
                      Request Quote
                    </button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
      </div>

    </div>
    </>
  );
}
