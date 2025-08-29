import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="pt-16" data-testid="section-hero">
      <div className="gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight" data-testid="heading-hero">
                  Master Physics with{" "}
                  <span className="text-accent">Expert Guidance</span>
                </h1>
                <p className="text-xl text-blue-100 leading-relaxed" data-testid="text-hero-description">
                  From elementary concepts to AP Physics and competition prep, LexPhysics provides personalized tutoring and comprehensive study materials to help students excel in physics.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
                  data-testid="button-start-learning"
                >
                  Start Learning Today
                </Button>
                <Button 
                  onClick={() => scrollToSection('services')}
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
                  data-testid="button-explore-services"
                >
                  Explore Services
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center" data-testid="stat-students">
                  <div className="text-3xl font-bold text-accent">500+</div>
                  <div className="text-blue-100">Students Helped</div>
                </div>
                <div className="text-center" data-testid="stat-success">
                  <div className="text-3xl font-bold text-accent">95%</div>
                  <div className="text-blue-100">Success Rate</div>
                </div>
                <div className="text-center" data-testid="stat-experience">
                  <div className="text-3xl font-bold text-accent">10+</div>
                  <div className="text-blue-100">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="lg:flex justify-center">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Students studying physics with modern equipment" 
                className="rounded-2xl shadow-2xl w-full max-w-md"
                data-testid="img-hero"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
