import Image from 'next/image'
import React from 'react'

const HeroSection = () => {
  return (
    <section className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">

      {/* Background Image */}
      <Image
        src="/assets/limo-bg-dark.webp"
        alt="Background"
        fill
        priority
        className="object-cover scale-105 animate-slowZoom"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Floating Glow Elements */}
      <div className="absolute w-72 h-72 bg-yellow-500/20 blur-3xl rounded-full top-20 left-10 animate-float" />
      <div className="absolute w-60 h-60 bg-white/10 blur-2xl rounded-full bottom-20 right-10 animate-floatDelay" />

      {/* Logo (Floating) */}
      <div className="relative z-20 flex items-center justify-center animate-floatSoft">
        <Image
          src="/new-logo.png"
          alt="Logo"
          width={400}
          height={150}
          priority
        />
      </div>

    </section>
  )
}

export default HeroSection