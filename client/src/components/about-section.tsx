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
              At LexPhysics, we believe that every student can excel in physics with the right guidance and resources. Our organization was founded to bridge the gap between complex physics concepts and student understanding, providing personalized tutoring and comprehensive study materials.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-mission-2">
              We specialize in supporting students from elementary through high school levels, including Advanced Placement (AP) Physics courses and physics competition preparation. Our expert instructors bring years of teaching experience and advanced degrees in physics and related fields.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-6 bg-white rounded-lg border border-border" data-testid="card-expert-instructors">
                <GraduationCap className="h-8 w-8 text-primary mb-3 mx-auto" />
                <h4 className="font-semibold text-foreground">Expert Instructors</h4>
                <p className="text-sm text-muted-foreground">PhD-level physics educators</p>
              </div>
              <div className="text-center p-6 bg-white rounded-lg border border-border" data-testid="card-personalized-learning">
                <Users className="h-8 w-8 text-secondary mb-3 mx-auto" />
                <h4 className="font-semibold text-foreground">Personalized Learning</h4>
                <p className="text-sm text-muted-foreground">Tailored to each student's needs</p>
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
