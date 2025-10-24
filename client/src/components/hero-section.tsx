import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[75vh] flex items-center justify-center bg-white" data-testid="section-hero">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-6" data-testid="logo-container">
            <img 
              src="/logo.png" 
              alt="LexPhysics Logo" 
              className="h-12 w-auto opacity-90"
              loading="lazy"
              decoding="async"
              data-testid="img-logo"
            />
          </div>
          
          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-normal leading-tight text-gray-900" data-testid="heading-hero">
              Physics Tutoring, Reimagined
            </h1>
            
            <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto font-light" data-testid="text-hero-description">
              Peer-to-peer physics tutoring for K-12 students
            </p>
          </div>
          
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-6">
            <Link href="/contact">
              <Button 
                className="bg-gray-900 text-white hover:bg-gray-800 px-6 py-2 rounded text-sm font-normal transition-colors duration-200"
                data-testid="button-book-trial"
              >
                Book a Free Trial Session
              </Button>
            </Link>
            <Link href="/about">
              <Button 
                variant="outline"
                className="border border-gray-300 text-gray-700 hover:border-gray-400 px-6 py-2 rounded text-sm font-normal transition-colors duration-200"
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
