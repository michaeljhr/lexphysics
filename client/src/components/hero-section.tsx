import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {

  return (
    <section id="home" className="pt-16" data-testid="section-hero">
      <div className="gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight" data-testid="heading-hero">
                  Excellence in{" "}
                  <span className="text-secondary">Physics</span>
                </h1>
                <p className="text-xl text-secondary/90 leading-relaxed" data-testid="text-hero-description">
                  We aim to provide students of any background with a place to explore physics beyond the classroom, whether through exploring real life applications or solving Olympiad level problems.
                </p>
              </div>
              <div className="flex justify-center">
                <Link href="/tutoring">
                  <Button 
                    className="bg-secondary text-white hover:bg-secondary/90 px-12 py-6 rounded-xl font-medium text-xl transition-all duration-200 shadow-lg hover:shadow-xl"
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
