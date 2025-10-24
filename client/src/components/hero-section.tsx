import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-gray-50/30 to-white" data-testid="section-hero">
      {/* Subtle background decoration - minimalist */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-amber-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-yellow-50/30 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-12">
          {/* Logo */}
          <div className="flex justify-center mb-8" data-testid="logo-container">
            <img 
              src="/logo.png" 
              alt="LexPhysics Logo" 
              className="h-20 w-auto"
              loading="lazy"
              decoding="async"
              data-testid="img-logo"
            />
          </div>
          
          {/* Headline */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-gray-900 tracking-tight" data-testid="heading-hero">
              Physics Tutoring,{" "}
              <span className="bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">
                Reimagined
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto font-light" data-testid="text-hero-description">
              Peer-to-peer physics tutoring for K-12 students. Learn from high-achieving students who understand your journey.
            </p>
          </div>
          
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link href="/contact">
              <Button 
                className="bg-amber-500 text-white hover:bg-amber-600 px-10 py-6 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
                data-testid="button-book-trial"
              >
                Book a Free Trial Session
              </Button>
            </Link>
            <Link href="/about">
              <Button 
                variant="outline"
                className="border-2 border-gray-300 text-gray-700 hover:border-amber-500 hover:text-amber-600 px-10 py-6 rounded-lg font-semibold text-lg transition-all duration-200"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
