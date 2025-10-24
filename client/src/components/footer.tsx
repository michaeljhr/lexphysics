import { Facebook, Twitter, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100/50 py-16" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2" data-testid="footer-brand">
            <h3 className="text-xl font-light mb-3 text-gray-800">LexPhysics</h3>
            <p className="text-sm text-gray-500 mb-6 max-w-md font-light leading-relaxed">
              Empowering students to excel in physics through expert instruction, personalized tutoring, and comprehensive study materials.
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors duration-300" data-testid="link-facebook">
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors duration-300" data-testid="link-twitter">
                <Twitter className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors duration-300" data-testid="link-linkedin">
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors duration-300" data-testid="link-youtube">
                <Youtube className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
          
          <div data-testid="footer-services">
            <h4 className="text-sm font-light mb-4 text-gray-800">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Elementary Physics</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Middle School Physics</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">High School Physics</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">AP Physics</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Competition Prep</a></li>
            </ul>
          </div>
          
          <div data-testid="footer-resources">
            <h4 className="text-sm font-light mb-4 text-gray-800">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Study Guides</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Practice Problems</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Video Tutorials</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Lab Experiments</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light">Learning Platform</a></li>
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
