import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100/50 py-16" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1" data-testid="footer-brand">
            <h3 className="text-xl font-light mb-3 text-gray-800">LexPhysics</h3>
            <p className="text-sm text-gray-500 mb-6 max-w-md font-light leading-relaxed">
              Peer-to-peer physics tutoring for K-12 students.
            </p>
          </div>
          
          <div data-testid="footer-links">
            <h4 className="text-sm font-light mb-4 text-gray-800">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div data-testid="footer-contact">
            <h4 className="text-sm font-light mb-4 text-gray-800">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:lexphysics@gmail.com" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">
                  lexphysics@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:617-816-7321" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">
                  617-816-7321
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 mt-12 pt-8 text-center" data-testid="footer-bottom">
          <p className="text-xs text-gray-400 font-light">
            © 2025 LexPhysics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
