import { Phone, Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white" data-testid="section-contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-3" data-testid="heading-contact">
            Get In Touch
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto font-light leading-relaxed" data-testid="text-contact-subtitle">
            Reach out to us for physics tutoring inquiries.
          </p>
        </div>
        
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <Mail className="h-5 w-5 text-gray-600" strokeWidth={1.25} />
              </div>
              <div>
                <h3 className="text-sm font-light text-gray-800 mb-1">Email</h3>
                <a 
                  href="mailto:lexphysics@gmail.com" 
                  className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-300 font-light"
                  data-testid="link-email"
                >
                  lexphysics@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <Phone className="h-5 w-5 text-gray-600" strokeWidth={1.25} />
              </div>
              <div>
                <h3 className="text-sm font-light text-gray-800 mb-1">Phone</h3>
                <a 
                  href="tel:617-816-7321" 
                  className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-300 font-light"
                  data-testid="link-phone"
                >
                  617-816-7321
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
