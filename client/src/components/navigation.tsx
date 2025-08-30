import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/lexphysics_2_1756519143051.png";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-border z-50" data-testid="nav-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center hover:opacity-90 transition-opacity" data-testid="logo-main">
                <img 
                  src={logoImage} 
                  alt="LexPhysics Logo" 
                  className="h-20 w-auto rounded-xl"
                />
              </Link>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link 
                href="/about"
                className="text-muted-foreground hover:text-accent transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-about"
              >
                About
              </Link>
              <Link 
                href="/tutoring"
                className="text-muted-foreground hover:text-accent transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-services"
              >
                Tutoring
              </Link>
              <Link 
                href="/team"
                className="text-muted-foreground hover:text-accent transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-team"
              >
                Team
              </Link>
              <Link href="/contact">
                <Button 
                  className="bg-accent text-accent-foreground hover:bg-accent/90 transition-colors duration-200 rounded-full px-6 py-2"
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
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden" data-testid="nav-mobile">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-border">
              <Link 
                href="/about"
                onClick={closeMobileMenu}
                className="block text-muted-foreground hover:text-accent px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-about"
              >
                About
              </Link>
              <Link 
                href="/tutoring"
                onClick={closeMobileMenu}
                className="block text-muted-foreground hover:text-accent px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-services"
              >
                Tutoring
              </Link>
              <Link 
                href="/team"
                onClick={closeMobileMenu}
                className="block text-muted-foreground hover:text-accent px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-team"
              >
                Team
              </Link>
              <Link href="/contact" onClick={closeMobileMenu}>
                <Button 
                  className="bg-accent text-accent-foreground hover:bg-accent/90 w-full mt-2 rounded-full"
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
