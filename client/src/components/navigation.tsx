import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50" data-testid="nav-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity" data-testid="logo-main">
                <img 
                  src="/logo.png" 
                  alt="LexPhysics Logo" 
                  className="h-8 w-auto"
                  loading="lazy"
                  decoding="async"
                />
                <span className="text-lg font-normal text-gray-900">
                  LexPhysics
                </span>
              </Link>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <Link 
                href="/about"
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 px-3 py-2 text-sm font-light"
                data-testid="link-about"
              >
                About
              </Link>
              <Link 
                href="/tutoring"
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 px-3 py-2 text-sm font-light"
                data-testid="link-services"
              >
                Tutoring
              </Link>
              <Link href="/contact">
                <Button 
                  className="bg-gray-900 text-white hover:bg-gray-800 px-4 py-1.5 rounded text-sm font-normal transition-colors duration-200"
                  data-testid="button-contact"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden" data-testid="nav-mobile">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <Link 
                href="/about"
                onClick={closeMobileMenu}
                className="block text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-light w-full text-left"
                data-testid="link-mobile-about"
              >
                About
              </Link>
              <Link 
                href="/tutoring"
                onClick={closeMobileMenu}
                className="block text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-light w-full text-left"
                data-testid="link-mobile-services"
              >
                Tutoring
              </Link>
              <Link href="/contact" onClick={closeMobileMenu}>
                <Button 
                  className="bg-gray-900 text-white hover:bg-gray-800 w-full mt-2 rounded text-sm font-normal transition-colors duration-200"
                  data-testid="button-mobile-contact"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
