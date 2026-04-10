import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  ArrowRight,
  Shield,
  CheckCircle,
  Clock,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Fleet", href: "/fleet" },
    { name: "Gallery", href: "/gallery" },
    { name: "FAQs", href: "/faqs" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  const services = [
    { name: "Wedding Limousine", href: "/services" },
    { name: "Corporate Events", href: "/services" },
    { name: "Airport Transfer", href: "/services" },
    { name: "Bachelor Parties", href: "/services" },
    { name: "Birthday Celebrations", href: "/services" },
    { name: "Concert Events", href: "/services" },
  ];

  const developmentLinks = [
    {
      name: "Website Development",
      href: "https://www.wxperts.co/website-development.php",
    },
    { name: "Hosting", href: "https://www.wxperts.co/" },
    {
      name: "SEO",
      href: "https://www.wxperts.co/search-engine-optimization.php",
    },
    {
      name: "Digital Marketing",
      href: "https://www.wxperts.co/digital-marketing.php",
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Instagram, href: "#", name: "Instagram" },
  ];

  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Top Border */}
      <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-gray-600 to-transparent" />

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 py-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent mb-4">
                Toronto Limousines
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Toronto&apos;s premier luxury transportation service. Experience
                unparalleled comfort and style with our premium fleet and
                professional chauffeurs.
              </p>

              {/* Trust Badges */}
              <div className="space-y-3">
                <div className="flex items-center text-gray-400 text-sm">
                  <Shield className="w-4 h-4 text-gray-500 mr-2" />
                  Fully Licensed & Insured
                </div>
                <div className="flex items-center text-gray-400 text-sm">
                  <CheckCircle className="w-4 h-4 text-gray-500 mr-2" />
                  500+ 5-Star Reviews
                </div>
                <div className="flex items-center text-gray-400 text-sm">
                  <Clock className="w-4 h-4 text-gray-500 mr-2" />
                  24/7 Customer Support
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold text-white mb-6 border-b border-gray-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold text-white mb-6 border-b border-gray-800 pb-2">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold text-white mb-6 border-b border-gray-800 pb-2">
              Contact Info
            </h4>

            {/* Contact Details */}
            <div className="space-y-4 mb-6">
              {/* Address */}
              <a
                href="https://maps.app.goo.gl/YmLjbZ97t5vrjkos8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start text-gray-400 text-sm hover:text-white transition"
              >
                <MapPin className="w-4 h-4 text-gray-500 mr-3 mt-0.5" />
                <span>Georgetown, Ontario</span>
              </a>

              {/* Phone */}
              <a
                href="tel:+19059669619"
                className="flex items-center text-gray-400 text-sm hover:text-white transition"
              >
                <Phone className="w-4 h-4 text-gray-500 mr-3" />
                <span>(905) 966-9619</span>
              </a>

              {/* Email */}
              <a
                href="mailto:viptorontolimousine@gmail.com"
                className="flex items-center text-gray-400 text-sm hover:text-white transition"
              >
                <Mail className="w-4 h-4 text-gray-500 mr-3" />
                <span>viptorontolimousine@gmail.com</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mb-6">
              <h5 className="text-gray-300 text-sm font-medium mb-3">
                Follow Us
              </h5>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-8 h-8 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 hover:border-gray-600 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Copyright Text */}
            <div className="text-center lg:text-left">
              <p className="text-gray-400 text-sm">
                Copyright © {currentYear} Toronto Limousines. All Rights
                Reserved.
              </p>
            </div>

            {/* Development Links */}
            <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
              <span className="text-gray-400">Powered by:</span>
              <div className="flex flex-wrap justify-center items-center gap-2">
                {developmentLinks.map((link, index) => (
                  <React.Fragment key={link.name}>
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-blue-400 transition-colors text-xs"
                    >
                      {link.name}
                    </Link>
                    {index < developmentLinks.length - 1 && (
                      <span className="text-gray-500">|</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Wxperts Logo */}
              <Link
                href="https://www.wxperts.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block ml-2"
              >
                <Image
                  width={70}
                  height={30}
                  alt="Wxperts website development partner logo"
                  src="/wxperts_powerdby.jpg"
                  className="hover:opacity-80 transition-opacity"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-4 left-10 w-1 h-1 bg-gray-600 rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-20 w-1.5 h-1.5 bg-gray-500 rounded-full animate-pulse delay-500" />
      <div className="absolute bottom-20 left-1/4 w-1 h-1 bg-gray-600 rounded-full animate-pulse delay-300" />
    </footer>
  );
};

export default Footer;
