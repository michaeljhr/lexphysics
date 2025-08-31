import { Facebook, Twitter, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2" data-testid="footer-brand">
            <h3 className="text-2xl font-bold mb-4">LexPhysics</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Empowering students to excel in physics through expert instruction, personalized tutoring, and comprehensive study materials.
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200" data-testid="link-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200" data-testid="link-twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200" data-testid="link-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200" data-testid="link-youtube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div data-testid="footer-services">
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Elementary Physics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Middle School Physics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">High School Physics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">AP Physics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Competition Prep</a></li>
            </ul>
          </div>
          
          <div data-testid="footer-resources">
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Study Guides</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Practice Problems</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Video Tutorials</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Lab Experiments</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Learning Platform</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center" data-testid="footer-bottom">
          <p className="text-gray-300">
            © 2025 LexPhysics. All rights reserved. | 
            <a href="#" className="hover:text-white transition-colors duration-200 ml-1">Privacy Policy</a> | 
            <a href="#" className="hover:text-white transition-colors duration-200 ml-1">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
