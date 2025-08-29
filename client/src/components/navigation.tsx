import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-border z-50" data-testid="nav-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary" data-testid="logo-main">LexPhysics</h1>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-muted-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-muted-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('materials')}
                className="text-muted-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-materials"
              >
                Materials
              </button>
              <button 
                onClick={() => scrollToSection('team')}
                className="text-muted-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-team"
              >
                Team
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="text-muted-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium"
                data-testid="link-testimonials"
              >
                Success Stories
              </button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                data-testid="button-contact"
              >
                Contact Us
              </Button>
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
              <button 
                onClick={() => scrollToSection('home')}
                className="block text-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block text-muted-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block text-muted-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('materials')}
                className="block text-muted-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-materials"
              >
                Materials
              </button>
              <button 
                onClick={() => scrollToSection('team')}
                className="block text-muted-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-team"
              >
                Team
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="block text-muted-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                data-testid="link-mobile-testimonials"
              >
                Success Stories
              </button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full mt-2"
                data-testid="button-mobile-contact"
              >
                Contact Us
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
