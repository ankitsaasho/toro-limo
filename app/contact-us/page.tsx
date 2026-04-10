import InnerBanner from '@/components/common/InnerBanner'
import ContactForm from '@/components/form/ContactForm'
import { Card, CardContent } from '@/components/ui/card'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { createPageMetadata } from '@/lib/seo'
import Link from 'next/link'

export const metadata = createPageMetadata({
  title: 'Toronto Limousines Rental | Luxury Ride Services in Halton Hills',
  description:
    'Book luxury limousine services in Halton Hills for weddings, parties, corporate travel, and airport transfers.',
  keywords: [
    'luxury limo Halton Hills',
    'airport limo Halton Hills',
    'wedding limo Halton Hills',
  ],
  pathname: '/contact-us',
})

const ContactUs = () => {
  const contactDetails = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: "Georgetown, Ontario",
      link: "https://maps.app.goo.gl/YmLjbZ97t5vrjkos8",
      description: "Serving GTA area",
      isLink: true,
      external: true
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: "(905) 966-9619",
      link: "tel:+19059669619",
      description: "Call us anytime",
      isLink: true,
      external: false
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: "vistalimos@gmail.com",
      link: "mailto:vistalimos@gmail.com",
      description: "Send us an email",
      isLink: true,
      external: false
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Service Hours",
      details: "24/7 Available",
      link: null,
      description: "Round the clock service",
      isLink: false,
      external: false
    }
  ];

  return (
    <>
      <InnerBanner title="Contact Us" />
      
      {/* Main Content */}
      <div className="bg-black py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Information - Left Side */}
            <div>
              <h2 className="text-3xl font-bold text-chrome mb-8 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                Contact Information
              </h2>
              
              <div className="space-y-6 mb-8">
                {contactDetails.map((contact, index) => (
                  <Card key={index} className="bg-gray-900 border-gray-800 hover:border-chrome transition-all duration-300 py-0">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-white bg-gray-800 rounded-lg p-3">
                          {contact.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-chrome mb-2 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                            {contact.title}
                          </h3>
                          
                          {/* Conditional Rendering - Link or Plain Text */}
                          {contact.isLink && contact.link ? (
                            contact.external ? (
                              <a
                                href={contact.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-lg text-gray-300 mb-1 hover:text-chrome transition-colors duration-300 inline-block"
                              >
                                {contact.details}
                              </a>
                            ) : (
                              <Link
                                href={contact.link}
                                className="text-lg text-gray-300 mb-1 hover:text-chrome transition-colors duration-300 inline-block"
                              >
                                {contact.details}
                              </Link>
                            )
                          ) : (
                            <p className="text-lg text-gray-300 mb-1">{contact.details}</p>
                          )}
                          
                          <p className="text-gray-400">{contact.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form - Right Side */}
            <div>
              <Card className="bg-gray-900 border-gray-800 py-0">
                <CardContent className="md:p-8 py-3">
                  <h2 className="text-3xl font-bold text-chrome mb-6 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-300 mb-8">
                    Fill out the form below and we&apos;ll get back to you within 24 hours.
                  </p>
                  
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ContactUs