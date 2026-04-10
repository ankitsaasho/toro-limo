import InnerBanner from '@/components/common/InnerBanner'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Toronto Limousines Rental | Airport & Event Transportation in Halton Hills, ON',
  description:
    'View our limousine services including airport transfers, weddings, parties, and corporate events in Halton Hills, ON.',
  keywords: [
    'airport limo Halton Hills',
    'wedding limo Halton Hills',
    'limousine gallery Halton Hills',
  ],
  pathname: '/gallery',
  image: '/assets/gallery/image1.jpg',
})

const GalleryPage = () => {
  const galleryImages = [
    {
      id: 1,
      src: "/assets/gallery/image1.jpg",
      alt: "Airport limousine service in Halton Hills"
    },
     {
      id: 2,
      src: "/assets/gallery/image2.jpg",
      alt: "Wedding limousine in Halton Hills"
    },
     {
      id: 3,
      src: "/assets/gallery/image3.jpg",
      alt: "Luxury limo interior for events in Halton Hills"
    },   {
      id: 4,
      src: "/assets/gallery/image4.jpg",
      alt: "Corporate limo transportation in Halton Hills"
    },   {
      id: 5,
      src: "/assets/gallery/image5.jpg",
      alt: "Stretch limousine service in Halton Hills"
    },   {
      id: 6,
      src: "/assets/gallery/image6.jpg",
      alt: "Party limo service in Halton Hills"
    },   {
      id: 7,
      src: "/assets/gallery/image7.jpg",
      alt: "Luxury chauffeur vehicle in Halton Hills"
    },   {
      id: 8,
      src: "/assets/gallery/image8.jpg",
      alt: "Halton Hills limousine exterior"
    },   {
      id: 9,
      src: "/assets/gallery/image9.jpg",
      alt: "Event transportation limousine in Halton Hills"
    },   {
      id: 10,
      src: "/assets/gallery/image10.jpg",
      alt: "Airport transfer limo fleet in Halton Hills"
    },   {
      id: 11,
      src: "/assets/gallery/image11.jpg",
      alt: "Wedding and event limo gallery in Halton Hills"
    },
      {
      id: 12,
      src: "/assets/gallery/image12.jpg",
      alt: "Luxury transportation service vehicle in Halton Hills"
    },  {
      id: 13,
      src: "/assets/gallery/image13.jpg",
      alt: "Premium limousine rental gallery in Halton Hills"
    },
  ]

  return (
    <>
      <InnerBanner title="Gallery" />
      
      {/* Main Content */}
      <div className="bg-black py-20">
        <div className="container mx-auto px-4">
     

          {/* Gallery Grid */}
          <section>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {galleryImages.map((image) => (
                <Card 
                  key={image.id} 
                  className="bg-gray-900 border-gray-800 overflow-hidden group cursor-pointer hover:border-chrome transition-all duration-300 py-0"
                >
                  <CardContent className="p-0">
                    <div className="aspect-square overflow-hidden">
                      <Image 
                        src={image.src} 
                        alt={image.alt}
                        width={200}
                        height={200}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  )
}

export default GalleryPage
