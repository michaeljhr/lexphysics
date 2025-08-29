import { GraduationCap, Award } from "lucide-react";

export default function TeamSection() {
  return (
    <section id="team" className="py-24" data-testid="section-team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-team">
            Meet Our Expert Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-team-subtitle">
            Our instructors bring advanced degrees, research experience, and a passion for teaching physics
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Instructor 1 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300" data-testid="instructor-sarah">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
              alt="Dr. Sarah Chen - Lead Physics Instructor" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-1">Dr. Sarah Chen</h3>
              <p className="text-secondary font-medium mb-3">Lead Physics Instructor</p>
              <p className="text-muted-foreground text-sm mb-4">
                PhD in Theoretical Physics from MIT. 15+ years teaching experience including AP Physics and competition preparation.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4 mr-2 text-primary" />
                  PhD Theoretical Physics, MIT
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Award className="h-4 w-4 mr-2 text-accent" />
                  15+ Years Teaching Experience
                </div>
              </div>
            </div>
          </div>

          {/* Instructor 2 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300" data-testid="instructor-michael">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
              alt="Dr. Michael Rodriguez - AP Physics Specialist" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-1">Dr. Michael Rodriguez</h3>
              <p className="text-secondary font-medium mb-3">AP Physics Specialist</p>
              <p className="text-muted-foreground text-sm mb-4">
                PhD in Experimental Physics from Caltech. Former AP Physics exam reader with expertise in mechanics and E&M.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4 mr-2 text-primary" />
                  PhD Experimental Physics, Caltech
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Award className="h-4 w-4 mr-2 text-accent" />
                  AP Exam Reader & Consultant
                </div>
              </div>
            </div>
          </div>

          {/* Instructor 3 */}
          <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300" data-testid="instructor-emma">
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b669ad11?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
              alt="Dr. Emma Thompson - Competition Coach" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-1">Dr. Emma Thompson</h3>
              <p className="text-secondary font-medium mb-3">Competition Coach</p>
              <p className="text-muted-foreground text-sm mb-4">
                PhD in Astrophysics from Harvard. International Physics Olympiad coach with multiple gold medal students.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4 mr-2 text-primary" />
                  PhD Astrophysics, Harvard
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Award className="h-4 w-4 mr-2 text-accent" />
                  Olympiad Coach & Mentor
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center" data-testid="team-stats">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-border" data-testid="stat-phd">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">PhD-Level Instructors</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-border" data-testid="stat-experience">
              <div className="text-3xl font-bold text-secondary mb-2">25+</div>
              <div className="text-muted-foreground">Years Combined Experience</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-border" data-testid="stat-papers">
              <div className="text-3xl font-bold text-accent mb-2">50+</div>
              <div className="text-muted-foreground">Published Research Papers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
