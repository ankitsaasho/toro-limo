import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Main Pages
      {
        source: "/about-us.php",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/services.php",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/fleet.php",
        destination: "/fleet",
        permanent: true,
      },
      {
        source: "/gallery.php",
        destination: "/gallery",
        permanent: true,
      },
      {
        source: "/faqs.php",
        destination: "/faqs",
        permanent: true,
      },
      {
        source: "/contact-us.php",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/book-now.php",
        destination: "/book-now",
        permanent: true,
      },

      // Fleet Pages
      {
        source: "/cadillac-escalade-suv.php",
        destination: "/fleet/cadillac-escalade-suv",
        permanent: true,
      },
      {
        source: "/lincoln-stretched-towncar.php",
        destination: "/fleet/lincoln-stretched-towncar",
        permanent: true,
      },
      {
        source: "/14-passenger-lincoln-navigator-limo.php",
        destination: "/fleet/14-passenger-lincoln-navigator-limo",
        permanent: true,
      },
      {
        source: "/14-passenger-ford-excursion-limo.php",
        destination: "/fleet/14-passenger-ford-excursion-limo",
        permanent: true,
      },
      {
        source: "/20-passenger-hummer-limo.php",
        destination: "/fleet/20-passenger-hummer-limo",
        permanent: true,
      },
      {
        source: "/15-passenger-sprinter-van.php",
        destination: "/fleet/15-passenger-sprinter-van",
        permanent: true,
      },
      {
        source: "/15-passenger-mercedes-sprinter.php",
        destination: "/fleet/15-passenger-mercedes-sprinter",
        permanent: true,
      },
      {
        source: "/20-passenger-party-bus.php",
        destination: "/fleet/20-passenger-party-bus",
        permanent: true,
      },
      {
        source: "/30-passenger-party-bus.php",
        destination: "/fleet/30-passenger-party-bus",
        permanent: true,
      },
      {
        source: "/40-passenger-party-bus.php",
        destination: "/fleet/40-passenger-party-bus",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;