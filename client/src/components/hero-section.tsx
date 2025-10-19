import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {

  return (
    <section id="home" className="pt-16 relative overflow-hidden" data-testid="section-hero">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-amber-200 to-amber-300 rounded-full opacity-20 blur-xl"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-yellow-200 to-amber-200 rounded-full opacity-30 blur-lg"></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-gradient-to-br from-amber-300 to-yellow-400 rounded-full opacity-25 blur-md"></div>
      
      <div className="bg-white relative z-10 rounded-b-[3rem] shadow-sm border border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="space-y-12">
              <div className="space-y-8">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900" data-testid="heading-hero">
                  Master{" "}
                  <span className="bg-gradient-to-r from-accent to-yellow-600 bg-clip-text text-transparent">Physics Together</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto font-medium" data-testid="text-hero-description">
                  We aim to provide students of any background with a place to explore physics beyond the classroom, whether through exploring real life applications or solving Olympiad level problems.
                </p>
              </div>
              <div className="flex justify-center pt-6">
                <Link href="/contact">
                  <Button 
                    className="bg-gradient-to-r from-accent to-yellow-600 text-white hover:from-amber-600 hover:to-yellow-700 hover:scale-105 px-12 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                    data-testid="button-learn-more"
                  >
                    Get Started Today
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
