import React from 'react'
import VideoBanner from '../components/Home/VideoBanner'
import AboutUsSection from '@/components/Home/AboutUs'
import ServicesSection from '@/components/Home/Services'
import WhyChooseUs from '@/components/Home/WhyChooseUs'
import FleetSection from '@/components/Home/FleetSection'
import { createPageMetadata } from '@/lib/seo'
import HeroSection from '@/components/Home/HeroSection'

export const metadata = createPageMetadata({
  title: 'Toronto Limousines | Luxury Transportation Services in Halton Hills, ON',
  description:
    'Toronto Limousines Rental provides luxury transportation in Halton Hills, Ontario, including weddings, corporate events, airport transfers, and special occasions.',
  keywords: [
    'luxury transportation Halton Hills',
    'wedding limousine Halton Hills',
    'corporate limo Halton Hills',
    'airport limo Halton Hills',
    'chauffeur service Halton Hills',
  ],
  pathname: '/',
})

const HomePage = () => {
  return (
    <>
    <HeroSection/>
     {/* <VideoBanner
            videoSources={{
              desktop: '/assets/video/desktop-banner.mp4',
              mobile: '/assets/video/phone-banner.mp4'
            }}
            fallbackImage="/assets/other/video-fallback.jpg"
            mobileHeight="h-[60vh]"    // Mobile pe 60% height
            desktopHeight="h-[90vh]"   // Desktop pe 90% height
          /> */}
          <AboutUsSection/>
          <ServicesSection/>
          <WhyChooseUs/>
          <FleetSection/>
    </>
  )
}

export default HomePage
