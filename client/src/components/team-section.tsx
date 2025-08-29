import { GraduationCap, Award } from "lucide-react";

export default function TeamSection() {
  return (
    <section id="team" className="py-24" data-testid="section-team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-team">
            Our Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-team-subtitle">
            Passionate high school students dedicated to helping our community succeed in physics
          </p>
        </div>
        
        <div className="text-center mb-12">
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're a group of high school students who love physics and want to help others discover its beauty. 
            Our passion for the subject and fresh perspective make learning accessible and engaging.
          </p>
        </div>
        
        <div className="bg-white rounded-2xl border border-border p-8" data-testid="team-values">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="value-passion">
              <GraduationCap className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Student Perspective</h3>
              <p className="text-muted-foreground text-sm">
                We understand the challenges because we've faced them ourselves. Our recent experience helps us relate to current students.
              </p>
            </div>
            <div className="text-center" data-testid="value-dedication">
              <Award className="h-12 w-12 text-secondary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Proven Success</h3>
              <p className="text-muted-foreground text-sm">
                Our team excels in physics competitions and AP courses. We share the strategies that work.
              </p>
            </div>
            <div className="text-center" data-testid="value-community">
              <Award className="h-12 w-12 text-accent mb-4 mx-auto" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Community Focus</h3>
              <p className="text-muted-foreground text-sm">
                We're committed to supporting our local community and making physics education more accessible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
