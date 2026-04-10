"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface navigationType {
  name: string;
  href: string;
}

const navigation: navigationType[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Services", href: "/services" },
  { name: "Fleets", href: "/fleet" },
  { name: "Gallery", href: "/gallery" },
  { name: "FAQs", href: "/faqs" },
  { name: "Contact Us", href: "/contact-us" },
];

interface socialLinksType {
  name: string;
  imagePath: string;
  link: string;
}

const socialLinks: socialLinksType[] = [
  { name: "Facebook", imagePath: "/icons/facebook.png", link: "#" },
  { name: "Instagram", imagePath: "/icons/instagram.png", link: "#" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-black text-[#E0E0E0] border-b border-[#E0E0E0]/20 z-50 relative">
      {/* Top Bar */}
      <div className="bg-black text-[#E0E0E0] py-2 border-b border-[#E0E0E0]/20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-base sm:text-sm">
            <div className="flex items-center space-x-2 sm:space-x-6">
              <div className="flex items-center space-x-1 sm:space-x-2">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <a
                  href="tel:+19059669619"
                  className="whitespace-nowrap hover:text-[#c8a87c] transition"
                >
                  (905) 966-9619
                </a>
              </div>
              <span className="hidden sm:inline">•</span>
              <span className="hidden md:inline whitespace-nowrap">
                Luxury Transportation
              </span>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4">
              {socialLinks.map(({ name, imagePath, link }, index) => (
                <Link key={index} href={link} className="flex-shrink-0">
                  <Image
                    src={imagePath}
                    alt={name}
                    width={20}
                    height={20}
                    className="sm:w-7 sm:h-7"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-2">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link href={"/"}>
              <Image
                src={"/new-logo.png"}
                alt="Toronto Limousines Rental logo"
                width={180}
                height={100}
                priority
                className="w-[140px] md:w-[180px] -mb-5 sm:-mb-8 z-10"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[#E0E0E0] hover:text-white transition-colors font-medium text-sm xl:text-base whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
            <Button asChild>
              <Link
                href="/book-now"
                className="bg-[#E0E0E0] text-black hover:text-black hover:bg-white transition-colors font-semibold px-4 xl:px-6 cursor-pointer whitespace-nowrap"
              >
                Book Now
              </Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-[#E0E0E0] hover:bg-[#E0E0E0]/10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="lg:hidden bg-black border-t border-[#E0E0E0]/20 py-4 absolute top-full left-0 right-0 z-40">
          <div className="container mx-auto px-4 flex flex-col space-y-3">
            {navigation.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="block text-[#E0E0E0] hover:text-white transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href={"/book-now"}
              className="block text-[#E0E0E0] hover:text-white transition-colors font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
