import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {

  return (
    <section id="home" className="pt-16" data-testid="section-hero">
      <div className="gradient-bg text-white overflow-hidden rounded-b-[2.5rem] shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="space-y-10">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-sm" data-testid="heading-hero">
                  Excellence in{" "}
                  <span className="text-white/95 drop-shadow-md">Physics</span>
                </h1>
                <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto font-medium" data-testid="text-hero-description">
                  We aim to provide students of any background with a place to explore physics beyond the classroom, whether through exploring real life applications or solving Olympiad level problems.
                </p>
              </div>
              <div className="flex justify-center pt-4">
                <Link href="/tutoring">
                  <Button 
                    className="bg-white/95 text-gray-800 hover:bg-white hover:scale-105 px-12 py-6 rounded-2xl font-semibold text-xl transition-all duration-300 shadow-xl hover:shadow-2xl border border-white/20 backdrop-blur-sm"
                    data-testid="button-learn-more"
                  >
                    Learn More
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
