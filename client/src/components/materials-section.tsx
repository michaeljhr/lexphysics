import { Button } from "@/components/ui/button";
import { Book, Calculator, Video, FlaskConical, CheckCircle } from "lucide-react";

export default function MaterialsSection() {
  return (
    <section id="materials" className="py-24 bg-muted/30" data-testid="section-materials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-materials">
            Study Materials
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-materials-subtitle">
            Comprehensive resources designed to enhance learning and support student success
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-xl border border-border text-center hover:shadow-lg transition-shadow duration-300" data-testid="material-guides">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Book className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Study Guides</h3>
            <p className="text-muted-foreground text-sm mb-4">Comprehensive topic summaries and concept explanations</p>
            <span className="text-accent font-medium text-sm">50+ Guides Available</span>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border text-center hover:shadow-lg transition-shadow duration-300" data-testid="material-problems">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calculator className="h-8 w-8 text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Problem Sets</h3>
            <p className="text-muted-foreground text-sm mb-4">Carefully curated practice problems with detailed solutions</p>
            <span className="text-accent font-medium text-sm">1000+ Problems</span>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border text-center hover:shadow-lg transition-shadow duration-300" data-testid="material-videos">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Video Tutorials</h3>
            <p className="text-muted-foreground text-sm mb-4">Step-by-step explanations of complex concepts</p>
            <span className="text-accent font-medium text-sm">200+ Videos</span>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border text-center hover:shadow-lg transition-shadow duration-300" data-testid="material-experiments">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FlaskConical className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Lab Experiments</h3>
            <p className="text-muted-foreground text-sm mb-4">Virtual and physical experiment guides</p>
            <span className="text-accent font-medium text-sm">75+ Experiments</span>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl border border-border p-8" data-testid="platform-showcase">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-platform">
                Interactive Learning Platform
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="text-platform-description">
                Access our comprehensive online platform featuring interactive simulations, adaptive practice problems, and progress tracking tools designed to make physics engaging and accessible.
              </p>
              <div className="space-y-3">
                <div className="flex items-center" data-testid="feature-simulations">
                  <CheckCircle className="h-5 w-5 text-accent mr-3" />
                  <span className="text-muted-foreground">Interactive physics simulations</span>
                </div>
                <div className="flex items-center" data-testid="feature-adaptive">
                  <CheckCircle className="h-5 w-5 text-accent mr-3" />
                  <span className="text-muted-foreground">Adaptive learning algorithms</span>
                </div>
                <div className="flex items-center" data-testid="feature-tracking">
                  <CheckCircle className="h-5 w-5 text-accent mr-3" />
                  <span className="text-muted-foreground">Real-time progress tracking</span>
                </div>
                <div className="flex items-center" data-testid="feature-mobile">
                  <CheckCircle className="h-5 w-5 text-accent mr-3" />
                  <span className="text-muted-foreground">Mobile-friendly access</span>
                </div>
              </div>
              <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-explore-platform">
                Explore Platform
              </Button>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Students using tablets and computers for online learning" 
                className="rounded-xl shadow-lg w-full"
                data-testid="img-online-learning"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
