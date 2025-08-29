import { GraduationCap, Users, CheckCircle } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-about">
            About LexPhysics
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-subtitle">
            Dedicated to making physics accessible and engaging for students at every level
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground" data-testid="heading-mission">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-mission-1">
              LexPhysics was founded by passionate high school students who excel in physics and want to share their knowledge with our local community. We understand the challenges students face because we've been there ourselves.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-mission-2">
              Our peer-to-peer approach creates a comfortable learning environment where students feel understood. We specialize in middle school through high school physics, including AP Physics preparation and competition training.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300" data-testid="card-peer-tutoring">
                <Users className="h-12 w-12 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold text-foreground mb-2">Peer-to-Peer Learning</h4>
                <p className="text-muted-foreground">Students teaching students</p>
              </div>
              <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300" data-testid="card-local-community">
                <GraduationCap className="h-12 w-12 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold text-foreground mb-2">Community Focus</h4>
                <p className="text-muted-foreground">Dedicated to local students</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500" 
              alt="Physics classroom with equations on whiteboard" 
              className="rounded-xl shadow-lg w-full"
              data-testid="img-classroom"
            />
            
            <div className="bg-white p-6 rounded-xl border border-border" data-testid="card-approach">
              <h4 className="text-xl font-semibold text-foreground mb-4">Our Approach</h4>
              <ul className="space-y-3">
                <li className="flex items-start" data-testid="approach-item-1">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Interactive problem-solving sessions</span>
                </li>
                <li className="flex items-start" data-testid="approach-item-2">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Real-world physics applications</span>
                </li>
                <li className="flex items-start" data-testid="approach-item-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Comprehensive exam preparation</span>
                </li>
                <li className="flex items-start" data-testid="approach-item-4">
                  <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Continuous progress tracking</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
