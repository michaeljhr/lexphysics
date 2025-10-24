import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[80vh] flex items-center justify-center bg-white" data-testid="section-hero">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-10">
          {/* Headline */}
          <div className="space-y-5">
            <h1 className="text-3xl md:text-4xl font-light leading-relaxed text-gray-800 tracking-tight" data-testid="heading-hero">
              Physics Tutoring, Reimagined
            </h1>
            
            <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-xl mx-auto font-light" data-testid="text-hero-description">
              Peer-to-peer physics tutoring for K-12 students
            </p>
          </div>
          
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
            <Link href="/contact">
              <Button 
                className="bg-gray-900 text-white hover:bg-gray-800 px-6 py-2.5 rounded-full text-sm font-light transition-all duration-300"
                data-testid="button-book-trial"
              >
                Book a Free Trial Session
              </Button>
            </Link>
            <Link href="/about">
              <Button 
                variant="ghost"
                className="text-gray-600 hover:text-gray-900 px-6 py-2.5 rounded-full text-sm font-light transition-colors duration-300"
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
