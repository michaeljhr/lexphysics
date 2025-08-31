import { GraduationCap, Users, CheckCircle, BookOpen, Award } from "lucide-react";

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
        
        {/* Mission Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="heading-mission">
            Our Mission
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed mb-4" data-testid="text-mission-1">
            We aim to provide students of any background with a space to explore physics beyond the classroom, whether through exploring real life applications or solving Olympiad level problems. We offer tutoring for any level of students between K-12. Whether it is middle school physics, AP Physics, or even Physics Olympiad, we are able to provide structured, experienced guidance to reach students' goals.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-mission-2">
            Our peer-to-peer approach creates a comfortable learning environment where students feel understood. We specialize in middle school through high school physics, including AP Physics preparation and competition training.
          </p>
        </div>

        {/* Advantages Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-12">Our Advantages</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300" data-testid="card-peer-tutoring">
              <Users className="h-12 w-12 text-accent mb-4 mx-auto" />
              <h4 className="font-semibold text-foreground mb-2">Peer-to-Peer Learning</h4>
              <p className="text-muted-foreground text-sm">Students teaching students in a relatable environment</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300" data-testid="card-local-community">
              <GraduationCap className="h-12 w-12 text-accent mb-4 mx-auto" />
              <h4 className="font-semibold text-foreground mb-2">Community Focus</h4>
              <p className="text-muted-foreground text-sm">Dedicated to supporting local students' success</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300" data-testid="card-structured-lessons">
              <BookOpen className="h-12 w-12 text-accent mb-4 mx-auto" />
              <h4 className="font-semibold text-foreground mb-2">Structured Lessons</h4>
              <p className="text-muted-foreground text-sm">Organized curriculum designed for optimal learning</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300" data-testid="card-experienced-teaching">
              <Award className="h-12 w-12 text-accent mb-4 mx-auto" />
              <h4 className="font-semibold text-foreground mb-2">Experienced Teaching</h4>
              <p className="text-muted-foreground text-sm">High-achieving students with proven track records</p>
            </div>
          </div>
        </div>

        {/* Approach Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-sm" data-testid="card-approach">
            <h4 className="text-xl font-semibold text-foreground mb-6 text-center">Our Approach</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start" data-testid="approach-item-1">
                <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">Interactive problem-solving sessions</span>
              </div>
              <div className="flex items-start" data-testid="approach-item-2">
                <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">Real-world physics applications</span>
              </div>
              <div className="flex items-start" data-testid="approach-item-3">
                <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">Comprehensive exam preparation</span>
              </div>
              <div className="flex items-start" data-testid="approach-item-4">
                <CheckCircle className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">Continuous progress tracking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
