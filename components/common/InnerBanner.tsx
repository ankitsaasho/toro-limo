import React from 'react'
import Image from 'next/image'

const InnerBanner = ({ title } : { title: string}) => {
  return (
    <section className='relative overflow-hidden py-10 md:py-20'>
        <Image
          src="/assets/other/inner-banner.jpg"
          alt={`${title} page banner for Toronto limousine service`}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="container relative z-10">
            <h3 className='text-4xl md:text-6xl font-bold text-center text-white'>{title}</h3>
        </div>
    </section>
  )
}

export default InnerBanner
